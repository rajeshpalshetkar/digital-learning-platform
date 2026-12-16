package com.prasiddhbharat.dla

import android.annotation.SuppressLint
import android.app.Activity
import android.os.Handler
import android.os.Looper
import android.view.View
import android.webkit.CookieManager
import android.webkit.JavascriptInterface
import android.webkit.WebChromeClient
import android.webkit.WebSettings
import android.webkit.WebView

class WebViewManager(
    private val activity: Activity,
    private val webView: WebView,
    private val webViewClientManager: WebViewClientManager,
    private val downloadManager: DownloadManager,
    private val onProgressChanged: (Int) -> Unit,
    private val onTitleReceived: (String?) -> Unit
) {

    private val mainHandler = Handler(Looper.getMainLooper())

    @SuppressLint("SetJavaScriptEnabled")
    fun configure() {
        val settings = webView.settings
        settings.javaScriptEnabled = true
        settings.domStorageEnabled = true
        settings.databaseEnabled = true
        settings.useWideViewPort = true
        settings.loadWithOverviewMode = true
        settings.setSupportZoom(false)
        settings.builtInZoomControls = false
        settings.displayZoomControls = false
        settings.allowFileAccess = false
        settings.allowContentAccess = false
        settings.mixedContentMode = WebSettings.MIXED_CONTENT_NEVER_ALLOW
        settings.cacheMode = WebSettings.LOAD_DEFAULT
        settings.mediaPlaybackRequiresUserGesture = false
        settings.javaScriptCanOpenWindowsAutomatically = false
        settings.setSupportMultipleWindows(false)

        val cookieManager = CookieManager.getInstance()
        cookieManager.setAcceptCookie(true)
        cookieManager.setAcceptThirdPartyCookies(webView, false)

        webView.isVerticalScrollBarEnabled = true
        webView.isHorizontalScrollBarEnabled = false
        webView.overScrollMode = View.OVER_SCROLL_NEVER

        webView.webViewClient = webViewClientManager
        webView.webChromeClient = object : WebChromeClient() {
            override fun onProgressChanged(view: WebView?, newProgress: Int) {
                super.onProgressChanged(view, newProgress)
                onProgressChanged(newProgress)
            }

            override fun onReceivedTitle(view: WebView?, title: String?) {
                super.onReceivedTitle(view, title)
                onTitleReceived(title)
            }
        }

        webView.setDownloadListener { url, userAgent, contentDisposition, mimeType, _ ->
            downloadManager.startDownload(
                activity = activity,
                url = url,
                userAgent = userAgent,
                contentDisposition = contentDisposition,
                mimeType = mimeType
            )
        }

        webView.addJavascriptInterface(AndroidShareBridge(), AppConfig.JS_BRIDGE_NAME)
    }

    fun loadUrl(url: String) {
        val safeUrl = AppConfig.resolveSafeStartUrl(url)
        webView.loadUrl(safeUrl)
    }

    fun reload() {
        webView.reload()
    }

    fun canGoBack(): Boolean = webView.canGoBack()

    fun goBack() {
        webView.goBack()
    }

    fun isScrolledToTop(): Boolean = webView.scrollY <= 0

    fun currentUrl(): String = AppConfig.sanitizeShareUrl(webView.url)

    fun currentTitle(): String? = webView.title

    fun onResume() {
        webView.onResume()
    }

    fun onPause() {
        CookieManager.getInstance().flush()
        webView.onPause()
    }

    fun destroy() {
        // Do not wipe cache or LocalStorage so user progress and bookmarks stay intact.
        webView.removeJavascriptInterface(AppConfig.JS_BRIDGE_NAME)
        webView.stopLoading()
        webView.webChromeClient = null
        webView.destroy()
    }

    inner class AndroidShareBridge {
        @JavascriptInterface
        fun share(title: String?, url: String?) {
            mainHandler.post {
                val activeUrl = webView.url
                if (!AppConfig.isTrustedHttpsUrl(activeUrl)) {
                    return@post
                }
                val targetUrl = if (AppConfig.isTrustedHttpsUrl(url)) url else activeUrl
                ShareManager.share(
                    context = activity,
                    title = title ?: webView.title,
                    url = targetUrl
                )
            }
        }
    }
}
