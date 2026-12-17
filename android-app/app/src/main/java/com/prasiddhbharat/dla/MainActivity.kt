package com.prasiddhbharat.dla

import android.Manifest
import android.content.Intent
import android.os.Build
import android.os.Bundle
import android.util.Log
import android.view.View
import android.webkit.WebView
import android.widget.FrameLayout
import android.widget.LinearLayout
import android.widget.ProgressBar
import android.widget.TextView
import androidx.activity.OnBackPressedCallback
import androidx.activity.result.contract.ActivityResultContracts
import androidx.appcompat.app.AppCompatActivity
import androidx.coordinatorlayout.widget.CoordinatorLayout
import androidx.core.content.ContextCompat
import androidx.core.splashscreen.SplashScreen.Companion.installSplashScreen
import androidx.core.view.ViewCompat
import androidx.core.view.WindowInsetsCompat
import androidx.core.view.WindowInsetsControllerCompat
import androidx.swiperefreshlayout.widget.SwipeRefreshLayout
import com.google.android.gms.ads.AdListener
import com.google.android.gms.ads.AdRequest
import com.google.android.gms.ads.LoadAdError
import com.google.android.gms.ads.AdSize
import com.google.android.gms.ads.AdView
import com.google.android.gms.ads.MobileAds
import com.google.android.material.bottomnavigation.BottomNavigationView
import com.google.android.material.button.MaterialButton
import com.google.android.material.snackbar.Snackbar

class MainActivity : AppCompatActivity(), WebViewClientManager.Callbacks {

    companion object {
        private const val DEMO_BANNER_AD_UNIT_ID = "ca-app-pub-3940256099942544/9214589741"
    }

    private lateinit var rootContainer: CoordinatorLayout
    private lateinit var mainContentContainer: FrameLayout
    private lateinit var swipeRefreshLayout: SwipeRefreshLayout
    private lateinit var webView: WebView
    private lateinit var topProgressBar: ProgressBar
    private lateinit var offlineOverlay: LinearLayout
    private lateinit var offlineTitle: TextView
    private lateinit var offlineMessage: TextView
    private lateinit var retryButton: MaterialButton
    private lateinit var nativeBottomNavigation: BottomNavigationView
    private lateinit var adViewContainer: FrameLayout
    private var bannerAdView: AdView? = null

    private lateinit var networkManager: NetworkManager
    private lateinit var downloadManager: DownloadManager
    private lateinit var webViewManager: WebViewManager
    private lateinit var updateManager: UpdateManager

    private var hasActiveError = false
    private var lastFailedUrl: String? = null
    private var currentStartUrl: String = AppConfig.BASE_URL

    private val notificationPermissionLauncher = registerForActivityResult(
        ActivityResultContracts.RequestPermission()
    ) {
        // Notification preference is respected silently without blocking learning access.
    }

    override fun onCreate(savedInstanceState: Bundle?) {
        installSplashScreen()
        super.onCreate(savedInstanceState)
        setContentView(R.layout.activity_main)

        bindViews()
        initializeDemoAdMob()
        configureSystemBarsAndInsets()
        initializeManagers()
        configurePullToRefresh()
        configureBackNavigation()

        NotificationService.initializeSafely(this)
        requestNotificationPermissionIfNeeded()

        currentStartUrl = resolveLaunchUrl(intent)
        if (networkManager.isOnline()) {
            hideErrorOverlay()
            webViewManager.loadUrl(currentStartUrl)
        } else {
            showErrorOverlay(isOffline = true, failingUrl = currentStartUrl)
        }

        updateManager.checkForUpdates(preferImmediate = false)
    }

    override fun onNewIntent(intent: Intent) {
        super.onNewIntent(intent)
        setIntent(intent)
        val deepLinkUrl = resolveLaunchUrl(intent)
        currentStartUrl = deepLinkUrl
        if (networkManager.isOnline()) {
            hideErrorOverlay()
            webViewManager.loadUrl(deepLinkUrl)
        } else {
            showErrorOverlay(isOffline = true, failingUrl = deepLinkUrl)
        }
    }

    override fun onStart() {
        super.onStart()
        networkManager.startMonitoring { isOnline ->
            if (isOnline && hasActiveError) {
                retryLastFailedOrCurrentPage()
            } else if (!isOnline && !hasActiveError && webView.url.isNullOrBlank()) {
                showErrorOverlay(isOffline = true, failingUrl = currentStartUrl)
            }
        }
    }

    override fun onResume() {
        super.onResume()
        webViewManager.onResume()
        bannerAdView?.resume()
        updateManager.onResume()
    }

    override fun onPause() {
        bannerAdView?.pause()
        webViewManager.onPause()
        super.onPause()
    }

    override fun onStop() {
        networkManager.stopMonitoring()
        super.onStop()
    }

    override fun onDestroy() {
        downloadManager.unregister(this)
        updateManager.cleanup()
        bannerAdView?.destroy()
        bannerAdView = null
        webViewManager.destroy()
        super.onDestroy()
    }

    override fun onPageStartedLoading(url: String?) {
        hasActiveError = false
        topProgressBar.visibility = View.VISIBLE
        topProgressBar.progress = 12
    }

    override fun onPageFinishedLoading(url: String?, title: String?) {
        swipeRefreshLayout.isRefreshing = false
        topProgressBar.visibility = View.GONE
        if (!hasActiveError) {
            hideErrorOverlay()
        }
        hideWebBottomNavigation()
        syncNativeBottomNavigation()
    }

    override fun onPageLoadError(failingUrl: String?, isNetworkOffline: Boolean) {
        swipeRefreshLayout.isRefreshing = false
        topProgressBar.visibility = View.GONE
        showErrorOverlay(isOffline = isNetworkOffline, failingUrl = failingUrl)
    }

    fun shareCurrentPage() {
        ShareManager.share(
            context = this,
            title = webViewManager.currentTitle(),
            url = webViewManager.currentUrl()
        )
    }

    private fun bindViews() {
        rootContainer = findViewById(R.id.rootContainer)
        mainContentContainer = findViewById(R.id.mainContentContainer)
        swipeRefreshLayout = findViewById(R.id.swipeRefreshLayout)
        webView = findViewById(R.id.webView)
        topProgressBar = findViewById(R.id.topProgressBar)
        offlineOverlay = findViewById(R.id.offlineOverlay)
        offlineTitle = findViewById(R.id.offlineTitle)
        offlineMessage = findViewById(R.id.offlineMessage)
        retryButton = findViewById(R.id.retryButton)
        nativeBottomNavigation = findViewById(R.id.nativeBottomNavigation)
        adViewContainer = findViewById(R.id.adViewContainer)
        nativeBottomNavigation.setOnItemSelectedListener { item ->
            val route = when (item.itemId) {
                R.id.nav_home -> "home"
                R.id.nav_courses -> "courses"
                R.id.nav_learning -> "my-learning"
                R.id.nav_library -> "library"
                R.id.nav_profile -> "profile"
                else -> return@setOnItemSelectedListener false
            }
            if (networkManager.isOnline()) {
                hideErrorOverlay()
                webViewManager.loadUrl(AppConfig.BASE_URL + "#" + route)
            } else {
                showErrorOverlay(isOffline = true, failingUrl = webView.url ?: currentStartUrl)
            }
            true
        }

        retryButton.setOnClickListener {
            retryLastFailedOrCurrentPage()
        }
    }

    /**
     * Loads Google's official anchored adaptive banner test ad.
     * The sample IDs are safe for development and must be replaced before production.
     */
    private fun initializeDemoAdMob() {
        adViewContainer.visibility = View.GONE

        MobileAds.initialize(this) {
            runOnUiThread {
                if (isFinishing || isDestroyed || bannerAdView != null) return@runOnUiThread

                val density = resources.displayMetrics.density
                val adWidthDp = (resources.displayMetrics.widthPixels / density).toInt()
                val adaptiveAdSize =
                    AdSize.getCurrentOrientationAnchoredAdaptiveBannerAdSize(this, adWidthDp)

                val adView = AdView(this).apply {
                    adUnitId = DEMO_BANNER_AD_UNIT_ID
                    setAdSize(adaptiveAdSize)
                    adListener = object : AdListener() {
                        override fun onAdLoaded() {
                            Log.d("DLA-AdMob", "Demo banner loaded: ${adaptiveAdSize}")
                            adViewContainer.visibility = View.VISIBLE
                        }

                        override fun onAdFailedToLoad(error: LoadAdError) {
                            val diagnostic =
                                "AdMob test ad unavailable • code=${error.code} • ${error.message}"
                            Log.e(
                                "DLA-AdMob",
                                "Demo banner failed: code=${error.code}, domain=${error.domain}, message=${error.message}"
                            )
                            adViewContainer.removeAllViews()
                            if (BuildConfig.DEBUG) {
                                val statusView = TextView(this@MainActivity).apply {
                                    text = diagnostic
                                    textSize = 11f
                                    gravity = android.view.Gravity.CENTER
                                    setTextColor(ContextCompat.getColor(this@MainActivity, R.color.dla_text_secondary))
                                    setPadding(12, 8, 12, 8)
                                }
                                adViewContainer.addView(
                                    statusView,
                                    FrameLayout.LayoutParams(
                                        FrameLayout.LayoutParams.MATCH_PARENT,
                                        FrameLayout.LayoutParams.MATCH_PARENT
                                    )
                                )
                                adViewContainer.visibility = View.VISIBLE
                            } else {
                                adViewContainer.visibility = View.GONE
                            }
                        }
                    }
                }

                bannerAdView = adView
                adViewContainer.removeAllViews()
                adViewContainer.layoutParams = adViewContainer.layoutParams.apply {
                    height = adaptiveAdSize.getHeightInPixels(this@MainActivity)
                }
                adViewContainer.addView(
                    adView,
                    FrameLayout.LayoutParams(
                        FrameLayout.LayoutParams.MATCH_PARENT,
                        adaptiveAdSize.getHeightInPixels(this)
                    )
                )
                adView.loadAd(AdRequest.Builder().build())
            }
        }
    }

    private fun configureSystemBarsAndInsets() {
        val insetsController = WindowInsetsControllerCompat(window, window.decorView)
        insetsController.isAppearanceLightStatusBars = false
        insetsController.isAppearanceLightNavigationBars = false

        ViewCompat.setOnApplyWindowInsetsListener(rootContainer) { _, windowInsets ->
            val systemAndImeInsets = windowInsets.getInsets(
                WindowInsetsCompat.Type.systemBars() or WindowInsetsCompat.Type.ime()
            )
            rootContainer.setPadding(
                systemAndImeInsets.left,
                systemAndImeInsets.top,
                systemAndImeInsets.right,
                systemAndImeInsets.bottom
            )
            windowInsets
        }
    }

    private fun initializeManagers() {
        networkManager = NetworkManager(this)
        downloadManager = DownloadManager { downloadId, fileName ->
            runOnUiThread {
                showDownloadCompleteSnackbar(downloadId, fileName)
            }
        }
        downloadManager.register(this)

        val clientManager = WebViewClientManager(
            context = this,
            networkManager = networkManager,
            callbacks = this
        )

        webViewManager = WebViewManager(
            activity = this,
            webView = webView,
            webViewClientManager = clientManager,
            downloadManager = downloadManager,
            onProgressChanged = { progress ->
                if (progress >= 100) {
                    topProgressBar.visibility = View.GONE
                } else {
                    if (topProgressBar.visibility != View.VISIBLE) {
                        topProgressBar.visibility = View.VISIBLE
                    }
                    topProgressBar.progress = progress.coerceIn(5, 99)
                }
            },
            onTitleReceived = { /* Title preserved inside WebView */ }
        )
        webViewManager.configure()

        updateManager = UpdateManager(this) {
            showFlexibleUpdateSnackbar()
        }
    }

    private fun configurePullToRefresh() {
        swipeRefreshLayout.setColorSchemeColors(
            ContextCompat.getColor(this, R.color.dla_navy),
            ContextCompat.getColor(this, R.color.dla_gold_dark)
        )
        swipeRefreshLayout.setOnChildScrollUpCallback { _, _ ->
            !webViewManager.isScrolledToTop()
        }
        swipeRefreshLayout.setOnRefreshListener {
            if (networkManager.isOnline()) {
                if (hasActiveError) {
                    retryLastFailedOrCurrentPage()
                } else {
                    webViewManager.reload()
                }
            } else {
                swipeRefreshLayout.isRefreshing = false
                showErrorOverlay(isOffline = true, failingUrl = webView.url ?: currentStartUrl)
            }
        }
    }

    private fun configureBackNavigation() {
        onBackPressedDispatcher.addCallback(
            this,
            object : OnBackPressedCallback(true) {
                override fun handleOnBackPressed() {
                    if (webViewManager.canGoBack()) {
                        webViewManager.goBack()
                    } else {
                        finish()
                    }
                }
            }
        )
    }

    private fun retryLastFailedOrCurrentPage() {
        if (!networkManager.isOnline()) {
            showErrorOverlay(isOffline = true, failingUrl = lastFailedUrl ?: currentStartUrl)
            return
        }

        hideErrorOverlay()
        val targetUrl = lastFailedUrl ?: webView.url ?: currentStartUrl
        if (webView.url.isNullOrBlank()) {
            webViewManager.loadUrl(targetUrl)
        } else {
            webViewManager.reload()
        }
    }

    private fun showErrorOverlay(isOffline: Boolean, failingUrl: String?) {
        hasActiveError = true
        lastFailedUrl = AppConfig.resolveSafeStartUrl(failingUrl ?: webView.url ?: currentStartUrl)
        offlineTitle.setText(
            if (isOffline) R.string.offline_title else R.string.page_load_error_title
        )
        offlineMessage.setText(
            if (isOffline) R.string.offline_message else R.string.page_load_error_message
        )
        offlineOverlay.visibility = View.VISIBLE
    }

    private fun hideErrorOverlay() {
        hasActiveError = false
        lastFailedUrl = null
        offlineOverlay.visibility = View.GONE
    }

    private fun hideWebBottomNavigation() {
        webView.evaluateJavascript(
            "(function(){var n=document.getElementById('bottom-nav');if(n)n.style.display='none';var d=document.querySelector('.desktop-nav');if(d)d.style.display='none';document.body.style.paddingBottom='0';return true;})()",
            null
        )
    }

    private fun syncNativeBottomNavigation() {
        val route = webView.url?.substringAfter('#', "home")?.substringBefore('/') ?: "home"
        val selectedId = when (route) {
            "courses", "course", "lesson", "appendix" -> R.id.nav_courses
            "my-learning" -> R.id.nav_learning
            "library" -> R.id.nav_library
            "profile" -> R.id.nav_profile
            else -> R.id.nav_home
        }
        nativeBottomNavigation.menu.findItem(selectedId)?.isChecked = true
    }

    private fun resolveLaunchUrl(launchIntent: Intent?): String {
        val extraUrl = launchIntent?.getStringExtra(AppConfig.EXTRA_TARGET_URL)
        if (AppConfig.isTrustedHttpsUrl(extraUrl)) {
            return extraUrl!!.trim()
        }
        val dataUrl = launchIntent?.dataString
        return AppConfig.resolveSafeStartUrl(dataUrl)
    }

    private fun requestNotificationPermissionIfNeeded() {
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.TIRAMISU &&
            !NotificationService.hasNotificationPermission(this)
        ) {
            notificationPermissionLauncher.launch(Manifest.permission.POST_NOTIFICATIONS)
        }
    }

    private fun showDownloadCompleteSnackbar(downloadId: Long, fileName: String) {
        Snackbar.make(
            rootContainer,
            getString(R.string.download_complete, fileName),
            Snackbar.LENGTH_LONG
        ).setAction(R.string.download_open_action) {
            downloadManager.openDownloadedFile(this, downloadId)
        }.show()
    }

    private fun showFlexibleUpdateSnackbar() {
        Snackbar.make(
            rootContainer,
            R.string.update_downloaded_message,
            Snackbar.LENGTH_INDEFINITE
        ).setAction(R.string.update_restart_action) {
            updateManager.completeFlexibleUpdate()
        }.show()
    }
}
