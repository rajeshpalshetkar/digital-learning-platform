# Digital Learning Academy — Native Android Studio App

Native Kotlin + Android WebView container for **Digital Learning Academy** by **Prasiddh Bharat**.  
This Android module lives independently inside `/android-app/` and does not modify the existing PWA/website codebase.

---

## Key Project Details

- **App Name:** Digital Learning Academy
- **Publisher:** Prasiddh Bharat
- **Application ID (Play Store Package Name):** `com.prasiddhbharat.digitallearningacademy`
- **Kotlin Source Namespace:** `com.prasiddhbharat.dla`
- **Min SDK / Target SDK / Compile SDK:** `24` (Android 7.0) / `35` (Android 15) / `35`
- **Primary Target URL (Configurable):** `https://academy.prasiddhbharat.com/` (defined in `AppConfig.kt`)
- **Gradle / AGP / Kotlin:** Gradle `8.9` · AGP `8.6.1` · Kotlin `2.0.21`

---

## 1. Open the Project in Android Studio

1. Install **Android Studio** (Ladybug or newer) with **JDK 17** and **Android SDK Platform 35**.
2. Choose **File -> Open** and select the `android-app` directory directly (not the parent repository root).
3. Allow Android Studio to complete **Gradle Sync**.
   - Note: `gradle/wrapper/gradle-wrapper.properties` configures Gradle `8.9`. If your Android Studio wrapper requires generating `gradle-wrapper.jar`, open **Tools -> Android -> Sync Project with Gradle Files** or run `gradle wrapper` once in the `android-app` directory.

---

## 2. Configure the Website Domain & Deep Links

Before building a production release, verify where the live web platform is hosted:

1. Open `app/src/main/java/com/prasiddhbharat/dla/AppConfig.kt`:
   - Update `BASE_URL` (currently proposed custom domain `"https://academy.prasiddhbharat.com/"`).
   - Update `TRUSTED_HOSTS` to match the exact production host(s) that should stay inside the WebView.
   - Example if hosting on GitHub Pages temporarily: set `BASE_URL = "https://rajeshpalshetkar.github.io/digital-learning-platform/"` and add `"rajeshpalshetkar.github.io"` to `TRUSTED_HOSTS`.
2. Open `app/src/main/AndroidManifest.xml`:
   - Update `<data android:host="academy.prasiddhbharat.com" android:scheme="https" />` inside `MainActivity`'s `VIEW` intent filter to match your production host.
3. Ensure your production domain serves valid **HTTPS/TLS** (plaintext HTTP is disabled by `usesCleartextTraffic="false"` and `res/xml/network_security_config.xml`).

---

## 3. Optional Firebase Cloud Messaging (Push Notifications)

The project compiles and runs cleanly **without** Firebase configured. Push notifications activate automatically once you add your Firebase Android configuration:

1. Open the [Firebase Console](https://console.firebase.google.com/) and select or create a Firebase project.
2. Register an Android app with package name **`com.prasiddhbharat.digitallearningacademy`**.
3. Download **`google-services.json`** and place it at:
   `android-app/app/google-services.json` (git-ignored by `.gitignore`).
4. `app/build.gradle.kts` automatically detects `app/google-services.json` and applies `com.google.gms.google-services`.
5. Sync Gradle and rebuild. `NotificationService.kt` handles incoming notifications, creates the `dla_updates_channel` notification channel, respects Android 13+ `POST_NOTIFICATIONS`, and opens deep-linked trusted HTTPS URLs inside `MainActivity`.

---

## 4. Test on Emulator or Physical Android Device

1. Connect a physical device with **USB Debugging** enabled or start an Android Emulator (recommended API 26–35).
2. Select the `app` run configuration (`debug` variant uses `.debug` suffix so it can coexist with release installs).
3. Click **Run** (`Shift+F10`) and verify:
   - Splash screen transitions smoothly into the web platform.
   - Back button navigates WebView history before exiting the app.
   - Pull-to-refresh triggers only when scrolled to the top (`scrollY == 0`).
   - Turning off Wi-Fi/Mobile Data shows the native offline screen with **Retry**, and restores automatically when online returns.
   - PDF/e-book download links enqueue via Android `DownloadManager` and offer an **Open** action when complete.
   - External links open in the system browser rather than inside the app WebView.

---

## 5. Build Debug & Release Signing Keystore

Never commit keystores or passwords to Git (`*.jks`, `*.keystore`, and `keystore.properties` are ignored in `.gitignore`).

1. Generate a private release upload keystore (one-time step):
   ```bash
   keytool -genkey -v -keystore keystore/dla-release.jks -keyalg RSA -keysize 2048 -validity 10000 -alias dla-release-key
   ```
2. Copy `keystore.properties.example` to `keystore.properties` in `android-app/`:
   ```properties
   storeFile=keystore/dla-release.jks
   storePassword=YOUR_STORE_PASSWORD
   keyAlias=dla-release-key
   keyPassword=YOUR_KEY_PASSWORD
   ```
   Alternatively, export environment variables `DLA_KEYSTORE_PATH`, `DLA_KEYSTORE_PASSWORD`, `DLA_KEY_ALIAS`, and `DLA_KEY_PASSWORD` in CI/CD.

---

## 6. Build APK and Play Store AAB

Run from inside `android-app/` (or use **Build -> Generate Signed Bundle / APK** in Android Studio):

- **Debug APK (testing):**
  ```bash
  ./gradlew assembleDebug
  ```
  Output: `app/build/outputs/apk/debug/app-debug.apk`

- **Signed Release AAB (required for Google Play Console):**
  ```bash
  ./gradlew bundleRelease
  ```
  Output: `app/build/outputs/bundle/release/app-release.aab`

- **Signed Release APK (direct sideload verification):**
  ```bash
  ./gradlew assembleRelease
  ```
  Output: `app/build/outputs/apk/release/app-release.apk`

---

## 7. Google Play Console Submission Checklist

1. Create an app in **Google Play Console** (`Digital Learning Academy`, default language English).
2. Upload `app-release.aab` to **Internal testing** first to validate Play App Signing and device compatibility.
3. Prepare Play Store assets & disclosures:
   - App icon (512x512 PNG), feature graphic (1024x500 PNG), and mobile/tablet screenshots.
   - Privacy Policy URL hosted on your verified domain.
   - Accurate **Data Safety** form (note whether FCM push notifications / Crash reporting are enabled).
4. Ensure your domain DNS & SSL certificate are live before submitting for **Production** review.

---

## 8. Google Play In-App Updates (`UpdateManager.kt`)

- `UpdateManager.kt` integrates `com.google.android.play:app-update-ktx:2.1.0`.
- By default, `MainActivity` checks for **Flexible** updates (`preferImmediate = false`), displaying a Snackbar with a **Restart** prompt once an update finishes downloading.
- Play In-App Updates work only when installed from Google Play (e.g., Internal App Sharing or Internal/Production tracks with a higher `versionCode`).

---

## 9. Releasing Future Versions (`versionCode` & `versionName`)

For every subsequent Play Store release, open `android-app/app/build.gradle.kts` and increment:
- `versionCode` (strictly increasing integer, e.g., `1` -> `2` -> `3`)
- `versionName` (semantic version shown to users, e.g., `"1.0.0"` -> `"1.0.1"`)
Then rebuild `./gradlew bundleRelease`.
