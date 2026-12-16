package com.prasiddhbharat.dla

import androidx.activity.ComponentActivity
import androidx.activity.result.IntentSenderRequest
import androidx.activity.result.contract.ActivityResultContracts
import com.google.android.play.core.appupdate.AppUpdateInfo
import com.google.android.play.core.appupdate.AppUpdateManager
import com.google.android.play.core.appupdate.AppUpdateManagerFactory
import com.google.android.play.core.appupdate.AppUpdateOptions
import com.google.android.play.core.install.InstallStateUpdatedListener
import com.google.android.play.core.install.model.AppUpdateType
import com.google.android.play.core.install.model.InstallStatus
import com.google.android.play.core.install.model.UpdateAvailability

class UpdateManager(
    activity: ComponentActivity,
    private val onFlexibleUpdateDownloaded: () -> Unit
) {

    private val appUpdateManager: AppUpdateManager = AppUpdateManagerFactory.create(activity)
    private var listenerRegistered = false

    private val updateFlowLauncher = activity.registerForActivityResult(
        ActivityResultContracts.StartIntentSenderForResult()
    ) {
        // User either accepted or dismissed the Play Store update sheet; continue normal app usage.
    }

    private val installStateListener = InstallStateUpdatedListener { state ->
        if (state.installStatus() == InstallStatus.DOWNLOADED) {
            onFlexibleUpdateDownloaded()
        }
    }

    fun checkForUpdates(preferImmediate: Boolean = false) {
        runCatching {
            appUpdateManager.appUpdateInfo.addOnSuccessListener { info ->
                handleAppUpdateInfo(info, preferImmediate)
            }
        }
    }

    fun onResume() {
        runCatching {
            appUpdateManager.appUpdateInfo.addOnSuccessListener { info ->
                if (info.installStatus() == InstallStatus.DOWNLOADED) {
                    onFlexibleUpdateDownloaded()
                    return@addOnSuccessListener
                }

                if (info.updateAvailability() == UpdateAvailability.DEVELOPER_TRIGGERED_UPDATE_IN_PROGRESS &&
                    info.isUpdateTypeAllowed(AppUpdateType.IMMEDIATE)
                ) {
                    startUpdateFlow(info, AppUpdateType.IMMEDIATE)
                }
            }
        }
    }

    fun completeFlexibleUpdate() {
        runCatching {
            appUpdateManager.completeUpdate()
        }
    }

    fun cleanup() {
        if (listenerRegistered) {
            listenerRegistered = false
            runCatching {
                appUpdateManager.unregisterListener(installStateListener)
            }
        }
    }

    private fun handleAppUpdateInfo(info: AppUpdateInfo, preferImmediate: Boolean) {
        if (info.updateAvailability() != UpdateAvailability.UPDATE_AVAILABLE) {
            return
        }

        if (preferImmediate && info.isUpdateTypeAllowed(AppUpdateType.IMMEDIATE)) {
            startUpdateFlow(info, AppUpdateType.IMMEDIATE)
        } else if (info.isUpdateTypeAllowed(AppUpdateType.FLEXIBLE)) {
            registerInstallListener()
            startUpdateFlow(info, AppUpdateType.FLEXIBLE)
        } else if (info.isUpdateTypeAllowed(AppUpdateType.IMMEDIATE)) {
            startUpdateFlow(info, AppUpdateType.IMMEDIATE)
        }
    }

    private fun registerInstallListener() {
        if (listenerRegistered) return
        listenerRegistered = true
        runCatching {
            appUpdateManager.registerListener(installStateListener)
        }
    }

    private fun startUpdateFlow(info: AppUpdateInfo, updateType: Int) {
        runCatching {
            appUpdateManager.startUpdateFlowForResult(
                info,
                updateFlowLauncher,
                AppUpdateOptions.newBuilder(updateType).build()
            )
        }
    }
}
