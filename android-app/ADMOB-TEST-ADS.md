# Google AdMob Demo Ads (Android)

The Android WebView shell includes a native Google Mobile Ads SDK anchored adaptive banner above the native bottom navigation.

## Test-only Google sample IDs

- Sample App ID: `ca-app-pub-3940256099942544~3347511713`
- Anchored adaptive banner test unit: `ca-app-pub-3940256099942544/9214589741`
- SDK: `com.google.android.gms:play-services-ads:25.6.0`

These are Google's public demo IDs. They are not connected to the Prasiddh Bharat AdMob account and do not generate revenue. The displayed creatives are test ads.

## Before production

1. Register the Android app in the AdMob account.
2. Replace the sample App ID in `app/src/main/AndroidManifest.xml`.
3. Replace `DEMO_BANNER_AD_UNIT_ID` in `MainActivity.kt` with the app's own banner ad unit.
4. Integrate Google's User Messaging Platform (UMP) consent flow and configure privacy messaging as required for the app's audience and regions.
5. Test with Google's test ads or registered test devices. Never click production ads during development.

The native banner is shown above the Android native bottom navigation. It is part of the Android shell; the browser/PWA does not load the native AdMob SDK.
