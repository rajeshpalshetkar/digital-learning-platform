package com.prasiddhbharat.dla

import android.content.ActivityNotFoundException
import android.content.Context
import android.content.Intent
import android.widget.Toast

object ShareManager {

    fun share(
        context: Context,
        title: String?,
        url: String?,
        description: String? = null
    ) {
        val safeTitle = title?.trim()?.takeIf { it.isNotEmpty() }
            ?: context.getString(R.string.app_name)
        val safeUrl = AppConfig.sanitizeShareUrl(url)
        val body = buildString {
            append(safeTitle)
            val cleanDescription = description?.trim()?.takeIf { it.isNotEmpty() }
            if (cleanDescription != null) {
                append("\n")
                append(cleanDescription)
            }
            append("\n\n")
            append(safeUrl)
        }

        val shareIntent = Intent(Intent.ACTION_SEND).apply {
            type = "text/plain"
            putExtra(Intent.EXTRA_SUBJECT, safeTitle)
            putExtra(Intent.EXTRA_TEXT, body)
        }

        val chooser = Intent.createChooser(
            shareIntent,
            context.getString(R.string.share_chooser_title)
        )

        try {
            context.startActivity(chooser)
        } catch (_: ActivityNotFoundException) {
            Toast.makeText(
                context,
                context.getString(R.string.external_link_error),
                Toast.LENGTH_SHORT
            ).show()
        }
    }
}
