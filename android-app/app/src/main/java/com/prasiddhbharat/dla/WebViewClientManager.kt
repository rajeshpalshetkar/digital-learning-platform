package com.prasiddhbharat.dla

import android.content.ActivityNotFoundException
import android.content.Context
import android.content.Intent
import android.graphics.Bitmap
import android.net.Uri
import android.net.http.SslError
import android.webkit.SslErrorHandler
import android.webkit.WebResourceError
import android.webkit.WebResourceRequest
import android.webkit.WebResourceResponse
import android.webkit.WebView
import android.webkit.WebViewClient
import android.widget.Toast

class WebViewClientManager(
    private val context: Context,
    private val networkManager: NetworkManager,
    private val callbacks: Callbacks
) : WebViewClient() {

    interface Callbacks {
        fun onPageStartedLoading(url: String?)
        fun onPageFinishedLoading(url: String?, title: String?)
        fun onPageLoadError(failingUrl: String?, isNetworkOffline: Boolean)
    }

    override fun onPageStarted(view: WebView?, url: String?, favicon: Bitmap?) {
        super.onPageStarted(view, url, favicon)
        callbacks.onPageStartedLoading(url)
    }

    override fun onPageFinished(view: WebView?, url: String?) {
        super.onPageFinished(view, url)
        callbacks.onPageFinishedLoading(url, view?.title)
    }

    override fun shouldOverrideUrlLoading(
        view: WebView?,
        request: WebResourceRequest?
    ): Boolean {
        val uri = request?.url ?: return false
        val urlString = uri.toString()
        val scheme = uri.scheme

        if (AppConfig.isSupportedExternalScheme(scheme)) {
            openExternally(uri)
            return true
        }

        if (scheme.equals("https", ignoreCase = true)) {
            if (AppConfig.isTrustedHttpsUrl(urlString)) {
                return false
            }
            openExternally(uri)
            return true
        }

        // Block plaintext HTTP, file://, and javascript:// redirects cleanly.
        return true
    }

    override fun onReceivedError(
        view: WebView?,
        request: WebResourceRequest?,
        error: WebResourceError?
    ) {
        super.onReceivedError(view, request, error)
        if (request?.isForMainFrame == true) {
            val failingUrl = request.url?.toString()
            callbacks.onPageLoadError(failingUrl, !networkManager.isOnline())
        }
    }

    override fun onReceivedHttpError(
        view: WebView?,
        request: WebResourceRequest?,
        errorResponse: WebResourceResponse?
    ) {
        super.onReceivedHttpError(view, request, errorResponse)
        if (request?.isForMainFrame == true) {
            val statusCode = errorResponse?.statusCode ?: return
            if (statusCode >= 500) {
                callbacks.onPageLoadError(request.url?.toString(), !networkManager.isOnline())
            }
        }
    }

    override fun onReceivedSslError(
        view: WebView?,
        handler: SslErrorHandler?,
        error: SslError?
    ) {
        // Strictly reject invalid SSL/TLS certificates.
        handler?.cancel()
        callbacks.onPageLoadError(error?.url, !networkManager.isOnline())
    }

    private fun openExternally(uri: Uri) {
        val intent = Intent(Intent.ACTION_VIEW, uri).apply {
            addFlags(Intent.FLAG_ACTIVITY_NEW_TASK)
        }
        try {
            context.startActivity(intent)
        } catch (_: ActivityNotFoundException) {
            Toast.makeText(
                context,
                context.getString(R.string.external_link_error),
                Toast.LENGTH_SHORT
            ).show()
        }
    }
}
