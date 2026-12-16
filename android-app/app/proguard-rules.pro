# Digital Learning Academy - R8 / ProGuard Rules

# Preserve @Keep annotated classes and methods
-keep class androidx.annotation.Keep
-keep @androidx.annotation.Keep class * { *; }
-keepclasseswithmembers class * {
    @androidx.annotation.Keep <methods>;
}

# Preserve WebView JavaScript bridge methods
-keepclassmembers class * {
    @android.webkit.JavascriptInterface <methods>;
}
-keepattributes JavascriptInterface
-keepattributes *Annotation*

# Preserve WebViewManager share bridge class if minified
-keepclassmembers class com.prasiddhbharat.dla.WebViewManager$AndroidShareBridge {
    public *;
}

# Google Play In-App Updates
-keep class com.google.android.play.core.** { *; }
-dontwarn com.google.android.play.core.**

# Firebase Cloud Messaging
-keep class com.prasiddhbharat.dla.NotificationService { *; }
-dontwarn com.google.firebase.messaging.**
