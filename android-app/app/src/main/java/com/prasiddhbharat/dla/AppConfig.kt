package com.prasiddhbharat.dla

import android.net.Uri
import java.util.Locale

object AppConfig {

    /**
     * Primary production URL for Digital Learning Academy.
     *
     * Note: Update this constant (and AndroidManifest.xml deep-link host if changed)
     * before release if deploying to a different verified HTTPS domain or GitHub Pages path.
     */
    const val BASE_URL = "https://academy.prasiddhbharat.com/"

    /**
     * Hosts permitted to render inside the in-app WebView.
     * Any other HTTPS host opens in the user's external browser.
     */
    val TRUSTED_HOSTS: Set<String> = setOf(
        "academy.prasiddhbharat.com",
        "www.academy.prasiddhbharat.com"
    )

    const val EXTRA_TARGET_URL = "com.prasiddhbharat.dla.EXTRA_TARGET_URL"
    const val JS_BRIDGE_NAME = "AndroidNative"

    fun isTrustedHttpsUrl(url: String?): Boolean {
        if (url.isNullOrBlank()) return false
        val uri = runCatching { Uri.parse(url.trim()) }.getOrNull() ?: return false
        val scheme = uri.scheme?.lowercase(Locale.US) ?: return false
        val host = uri.host?.lowercase(Locale.US) ?: return false
        return scheme == "https" && TRUSTED_HOSTS.contains(host)
    }

    fun isHttpsUrl(url: String?): Boolean {
        if (url.isNullOrBlank()) return false
        val uri = runCatching { Uri.parse(url.trim()) }.getOrNull() ?: return false
        return uri.scheme?.equals("https", ignoreCase = true) == true &&
            !uri.host.isNullOrBlank()
    }

    fun resolveSafeStartUrl(candidate: String?): String {
        return if (isTrustedHttpsUrl(candidate)) candidate!!.trim() else BASE_URL
    }

    fun sanitizeShareUrl(candidate: String?): String {
        return when {
            isTrustedHttpsUrl(candidate) -> candidate!!.trim()
            isHttpsUrl(candidate) -> candidate!!.trim()
            else -> BASE_URL
        }
    }

    fun isSupportedExternalScheme(scheme: String?): Boolean {
        if (scheme.isNullOrBlank()) return false
        return when (scheme.lowercase(Locale.US)) {
            "mailto", "tel", "sms", "geo" -> true
            else -> false
        }
    }
}
