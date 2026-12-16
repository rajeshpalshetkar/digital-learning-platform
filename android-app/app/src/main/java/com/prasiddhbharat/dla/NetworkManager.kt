package com.prasiddhbharat.dla

import android.content.Context
import android.net.ConnectivityManager
import android.net.Network
import android.net.NetworkCapabilities
import android.os.Handler
import android.os.Looper

class NetworkManager(context: Context) {

    private val connectivityManager =
        context.applicationContext.getSystemService(Context.CONNECTIVITY_SERVICE) as ConnectivityManager
    private val mainHandler = Handler(Looper.getMainLooper())
    private var networkCallback: ConnectivityManager.NetworkCallback? = null

    fun isOnline(): Boolean {
        val activeNetwork = connectivityManager.activeNetwork ?: return false
        val capabilities = connectivityManager.getNetworkCapabilities(activeNetwork) ?: return false
        return capabilities.hasCapability(NetworkCapabilities.NET_CAPABILITY_INTERNET) &&
            capabilities.hasCapability(NetworkCapabilities.NET_CAPABILITY_VALIDATED)
    }

    fun startMonitoring(onConnectivityChanged: (Boolean) -> Unit) {
        if (networkCallback != null) return

        val callback = object : ConnectivityManager.NetworkCallback() {
            override fun onAvailable(network: Network) {
                notifyOnMainThread(onConnectivityChanged, true)
            }

            override fun onCapabilitiesChanged(
                network: Network,
                networkCapabilities: NetworkCapabilities
            ) {
                val validated = networkCapabilities.hasCapability(NetworkCapabilities.NET_CAPABILITY_INTERNET) &&
                    networkCapabilities.hasCapability(NetworkCapabilities.NET_CAPABILITY_VALIDATED)
                notifyOnMainThread(onConnectivityChanged, validated)
            }

            override fun onLost(network: Network) {
                notifyOnMainThread(onConnectivityChanged, isOnline())
            }

            override fun onUnavailable() {
                notifyOnMainThread(onConnectivityChanged, false)
            }
        }

        networkCallback = callback
        runCatching {
            connectivityManager.registerDefaultNetworkCallback(callback)
        }.onFailure {
            networkCallback = null
        }
    }

    fun stopMonitoring() {
        val callback = networkCallback ?: return
        networkCallback = null
        runCatching {
            connectivityManager.unregisterNetworkCallback(callback)
        }
    }

    private fun notifyOnMainThread(listener: (Boolean) -> Unit, online: Boolean) {
        mainHandler.post { listener(online) }
    }
}
