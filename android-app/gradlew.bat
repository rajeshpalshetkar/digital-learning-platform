@rem Gradle wrapper batch script for Digital Learning Academy Android app.
@echo off
setlocal

set DIRNAME=%~dp0
set CLASSPATH=%DIRNAME%gradle\wrapper\gradle-wrapper.jar

if not exist "%CLASSPATH%" (
  echo gradle-wrapper.jar not found. Open android-app\ in Android Studio or run:
  echo   gradle wrapper --gradle-version 8.9
  exit /b 1
)

java -Xmx64m -Xms64m -Dorg.gradle.appname=gradlew -classpath "%CLASSPATH%" org.gradle.wrapper.GradleWrapperMain %*
endlocal
