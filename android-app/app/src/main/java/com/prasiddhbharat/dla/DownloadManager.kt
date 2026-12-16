package com.prasiddhbharat.dla

import android.app.Activity
import android.app.DownloadManager as AndroidDownloadManager
import android.content.ActivityNotFoundException
import android.content.BroadcastReceiver
import android.content.Context
import android.content.Intent
import android.content.IntentFilter
import android.net.Uri
import android.os.Build
import android.os.Environment
import android.webkit.CookieManager
import android.webkit.MimeTypeMap
import android.webkit.URLUtil
import android.widget.Toast
import androidx.core.content.ContextCompat
import androidx.core.content.FileProvider
import java.io.File
import java.util.Locale
import java.util.concurrent.ConcurrentHashMap

class DownloadManager(
    private val onDownloadCompleted: (downloadId: Long, fileName: String) -> Unit
) {

    private data class TrackedDownload(
        val fileName: String,
        val mimeType: String
    )

    private val activeDownloads = ConcurrentHashMap<Long, TrackedDownload>()
    private var receiverRegistered = false

    private val completionReceiver = object : BroadcastReceiver() {
        override fun onReceive(context: Context?, intent: Intent?) {
            if (context == null || intent?.action != AndroidDownloadManager.ACTION_DOWNLOAD_COMPLETE) {
                return
            }
            val downloadId = intent.getLongExtra(AndroidDownloadManager.EXTRA_DOWNLOAD_ID, -1L)
            if (downloadId <= 0L) return

            val tracked = activeDownloads.remove(downloadId) ?: return
            if (isDownloadSuccessful(context, downloadId)) {
                onDownloadCompleted(downloadId, tracked.fileName)
            }
        }
    }

    fun register(context: Context) {
        if (receiverRegistered) return
        val filter = IntentFilter(AndroidDownloadManager.ACTION_DOWNLOAD_COMPLETE)
        ContextCompat.registerReceiver(
            context.applicationContext,
            completionReceiver,
            filter,
            ContextCompat.RECEIVER_EXPORTED
        )
        receiverRegistered = true
    }

    fun unregister(context: Context) {
        if (!receiverRegistered) return
        receiverRegistered = false
        runCatching {
            context.applicationContext.unregisterReceiver(completionReceiver)
        }
    }

    fun startDownload(
        activity: Activity,
        url: String,
        userAgent: String,
        contentDisposition: String?,
        mimeType: String?
    ) {
        if (!AppConfig.isHttpsUrl(url)) {
            Toast.makeText(
                activity,
                activity.getString(R.string.download_failed),
                Toast.LENGTH_SHORT
            ).show()
            return
        }

        val resolvedMimeType = resolveMimeType(url, mimeType)
        val rawFileName = URLUtil.guessFileName(url, contentDisposition, resolvedMimeType)
        val safeFileName = sanitizeFileName(rawFileName)

        try {
            val systemDownloadManager =
                activity.getSystemService(Context.DOWNLOAD_SERVICE) as AndroidDownloadManager
            val request = AndroidDownloadManager.Request(Uri.parse(url)).apply {
                setMimeType(resolvedMimeType)
                setTitle(safeFileName)
                setDescription(activity.getString(R.string.download_description))
                setNotificationVisibility(
                    AndroidDownloadManager.Request.VISIBILITY_VISIBLE_NOTIFY_COMPLETED
                )
                addRequestHeader("User-Agent", userAgent)

                val cookies = CookieManager.getInstance().getCookie(url)
                if (!cookies.isNullOrBlank()) {
                    addRequestHeader("Cookie", cookies)
                }

                if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.Q) {
                    setDestinationInExternalPublicDir(
                        Environment.DIRECTORY_DOWNLOADS,
                        safeFileName
                    )
                } else {
                    setDestinationInExternalFilesDir(
                        activity,
                        Environment.DIRECTORY_DOWNLOADS,
                        safeFileName
                    )
                }
            }

            val downloadId = systemDownloadManager.enqueue(request)
            activeDownloads[downloadId] = TrackedDownload(safeFileName, resolvedMimeType)
            Toast.makeText(
                activity,
                activity.getString(R.string.download_started, safeFileName),
                Toast.LENGTH_SHORT
            ).show()
        } catch (_: Exception) {
            Toast.makeText(
                activity,
                activity.getString(R.string.download_failed),
                Toast.LENGTH_SHORT
            ).show()
        }
    }

    fun openDownloadedFile(context: Context, downloadId: Long) {
        val systemDownloadManager =
            context.getSystemService(Context.DOWNLOAD_SERVICE) as AndroidDownloadManager

        val query = AndroidDownloadManager.Query().setFilterById(downloadId)
        val (localUriString, queriedMimeType) = systemDownloadManager.query(query)?.use { cursor ->
            if (!cursor.moveToFirst()) return@use null to null
            val uriCol = cursor.getColumnIndex(AndroidDownloadManager.COLUMN_LOCAL_URI)
            val mimeCol = cursor.getColumnIndex(AndroidDownloadManager.COLUMN_MEDIA_TYPE)
            val uriStr = if (uriCol >= 0) cursor.getString(uriCol) else null
            val mimeStr = if (mimeCol >= 0) cursor.getString(mimeCol) else null
            uriStr to mimeStr
        } ?: (null to null)

        val contentUri: Uri? = runCatching {
            val dmUri = systemDownloadManager.getUriForDownloadedFile(downloadId)
            if (dmUri != null) {
                dmUri
            } else if (!localUriString.isNullOrBlank()) {
                val parsed = Uri.parse(localUriString)
                if (parsed.scheme == "file" && !parsed.path.isNullOrBlank()) {
                    FileProvider.getUriForFile(
                        context,
                        "${context.packageName}.fileprovider",
                        File(parsed.path!!)
                    )
                } else {
                    parsed
                }
            } else {
                null
            }
        }.getOrNull()

        if (contentUri == null) {
            Toast.makeText(
                context,
                context.getString(R.string.download_open_error),
                Toast.LENGTH_SHORT
            ).show()
            return
        }

        val viewIntent = Intent(Intent.ACTION_VIEW).apply {
            setDataAndType(contentUri, queriedMimeType ?: "application/pdf")
            addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION or Intent.FLAG_ACTIVITY_NEW_TASK)
        }

        try {
            context.startActivity(viewIntent)
        } catch (_: ActivityNotFoundException) {
            Toast.makeText(
                context,
                context.getString(R.string.download_open_error),
                Toast.LENGTH_SHORT
            ).show()
        }
    }

    private fun isDownloadSuccessful(context: Context, downloadId: Long): Boolean {
        val systemDownloadManager =
            context.getSystemService(Context.DOWNLOAD_SERVICE) as AndroidDownloadManager
        val query = AndroidDownloadManager.Query().setFilterById(downloadId)
        return systemDownloadManager.query(query)?.use { cursor ->
            if (!cursor.moveToFirst()) return@use false
            val statusCol = cursor.getColumnIndex(AndroidDownloadManager.COLUMN_STATUS)
            statusCol >= 0 && cursor.getInt(statusCol) == AndroidDownloadManager.STATUS_SUCCESSFUL
        } ?: false
    }

    private fun resolveMimeType(url: String, providedMimeType: String?): String {
        val cleanProvided = providedMimeType?.trim()?.takeIf {
            it.isNotEmpty() && !it.equals("application/octet-stream", ignoreCase = true)
        }
        if (cleanProvided != null) return cleanProvided

        val extension = MimeTypeMap.getFileExtensionFromUrl(url)
            ?.lowercase(Locale.US)
            ?.takeIf { it.isNotEmpty() }
        if (extension == "pdf") return "application/pdf"
        if (extension != null) {
            val fromMap = MimeTypeMap.getSingleton().getMimeTypeFromExtension(extension)
            if (!fromMap.isNullOrBlank()) return fromMap
        }
        return "application/pdf"
    }

    private fun sanitizeFileName(rawName: String): String {
        val cleaned = rawName.replace(Regex("[\\\\/:*?\"<>|]"), "_").trim()
        return cleaned.ifEmpty { "digital-learning-academy-resource.pdf" }
    }
}
