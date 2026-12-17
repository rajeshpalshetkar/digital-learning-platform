# Security Training Academy — Native Android App

Native Kotlin + Android WebView application for **Security Training Academy by Prasiddh Bharat**. The Android project lives in `/android-app/` and loads the Security Training Academy PWA from GitHub Pages.

## App identity

- **App name:** Security Training Academy
- **Publisher:** By Prasiddh Bharat
- **Tagline:** Train to Protect. Lead with Confidence.
- **Application ID:** `com.prasiddhbharat.digitallearningacademy` — intentionally preserved for compatibility with existing installations.
- **Kotlin namespace:** `com.prasiddhbharat.dla` — intentionally preserved.
- **Min SDK / Target SDK / Compile SDK:** 24 / 35 / 35
- **Website:** `https://rajeshpalshetkar.github.io/digital-learning-platform/`
- **Gradle / AGP / Kotlin:** Gradle 8.9 / AGP 8.6.1 / Kotlin 2.0.21

## Project structure

Open the `android-app` directory directly in Android Studio. Use JDK 17 and Android SDK Platform 35.

Main native components:
- `MainActivity.kt` — app lifecycle, native bottom navigation, back navigation and update checks.
- `AppConfig.kt` — trusted website URL and WebView host allow-list.
- `WebViewManager.kt` and `WebViewClientManager.kt` — secure WebView, external links and JavaScript share bridge.
- `DownloadManager.kt` — downloadable training resources.
- `UpdateManager.kt` — Google Play in-app update support.
- `NotificationService.kt` — optional Firebase Cloud Messaging notifications.

## Website URL and trusted host

The current production URL is configured in `AppConfig.kt`:

```kotlin
const val BASE_URL = "https://rajeshpalshetkar.github.io/digital-learning-platform/"
```

The trusted host is `rajeshpalshetkar.github.io`. If the PWA moves to another verified HTTPS domain, update both `BASE_URL`, `TRUSTED_HOSTS`, and the HTTPS deep-link host in `AndroidManifest.xml`.

## Branding

The Android launcher label, notification copy, offline messages, download description, sharing subject and bottom navigation labels are maintained in:

`app/src/main/res/values/strings.xml`

The native theme uses the academy's navy-blue and gold palette. Keep the native bottom-navigation routes aligned with the PWA routes: `home`, `courses`, `my-learning`, `library`, and `profile`.

## Build

From the `android-app` directory:

- Debug APK: `./gradlew assembleDebug`
- Release APK: `./gradlew assembleRelease`
- Play Store bundle: `./gradlew bundleRelease`

GitHub Actions also has an Android debug APK workflow at `.github/workflows/android-build.yml`. A successful workflow run and downloadable artifact must be confirmed before treating a build as ready.

## Signing and update compatibility — important

The application ID and Kotlin namespace are deliberately unchanged. This helps preserve app identity, but an update can install over an existing app only when the signing certificate also matches (and the version code is acceptable).

The release build reads signing details from `keystore.properties` or the `DLA_KEYSTORE_PATH`, `DLA_KEYSTORE_PASSWORD`, `DLA_KEY_ALIAS`, and `DLA_KEY_PASSWORD` environment variables. Never commit keystore files or passwords.

Do not generate a production update or change the release signing configuration until the signing key used for the currently installed/released app has been verified. The current Gradle configuration has `versionCode = 1` and `versionName = "1.0.0"`; increase the version code only for a verified next release.

## Google Play in-app updates

`UpdateManager.kt` supports Flexible and Immediate Play updates. These flows work only for an app installed through Google Play testing or production tracks and with a newer version available. They do not replace the normal APK installation/update process for locally installed debug builds.

## Optional Firebase notifications

The project can compile without Firebase configuration. To enable push notifications, register the existing application ID `com.prasiddhbharat.digitallearningacademy` in Firebase and place the matching `google-services.json` in `android-app/app/`. Keep that file out of Git.

## Release checklist

1. Confirm the existing installed app's package ID and signing certificate.
2. Confirm the PWA URL and all five native navigation routes.
3. Test login/local progress, refresh, offline retry, downloads, external links, back navigation and notifications.
4. Build and install a debug APK for functional testing.
5. Build a signed release only with the verified existing release keystore.
6. Increase `versionCode` for the next release and test through Google Play Internal Testing before production.
7. Use accurate store listing and data-safety disclosures. Do not claim government or PSARA accreditation unless formally obtained.
