import java.util.Properties

plugins {
    id("com.android.application")
    // The Flutter Gradle Plugin must be applied after the Android and Kotlin Gradle plugins.
    id("dev.flutter.flutter-gradle-plugin")
}

// The key of the owner. It is never made here: losing it would end the updates of every phone.
val key = Properties().apply {
    rootProject.file("key.properties").takeIf { it.exists() }?.inputStream()?.use { load(it) }
}
val signed = key.containsKey("storeFile")

android {
    namespace = "app.farmbook"
    // The reminders ask for 37.
    compileSdk = maxOf(37, flutter.compileSdkVersion)
    ndkVersion = flutter.ndkVersion

    compileOptions {
        sourceCompatibility = JavaVersion.VERSION_17
        targetCompatibility = JavaVersion.VERSION_17
        // Reminders use the dates of newer Java on old phones.
        isCoreLibraryDesugaringEnabled = true
    }

    defaultConfig {
        applicationId = "app.farmbook"
        minSdk = flutter.minSdkVersion
        targetSdk = flutter.targetSdkVersion
        versionCode = flutter.versionCode
        versionName = flutter.versionName
        // Only a test against a server on this computer may go without https: flutter build apk -P farm.local=true
        manifestPlaceholders["cleartext"] = (findProperty("farm.local") == "true").toString()
        manifestPlaceholders["label"] = "@string/app_name"
    }

    signingConfigs {
        if (signed) {
            create("owner") {
                storeFile = rootProject.file(key.getProperty("storeFile"))
                storePassword = key.getProperty("storePassword")
                keyAlias = key.getProperty("keyAlias")
                keyPassword = key.getProperty("keyPassword")
            }
        }
    }

    buildTypes {
        release {
            if (signed) {
                signingConfig = signingConfigs.getByName("owner")
            } else {
                // An app of its own beside the real one, which could not be updated from it.
                signingConfig = signingConfigs.getByName("debug")
                applicationIdSuffix = ".test"
                versionNameSuffix = "-test"
                manifestPlaceholders["label"] = "Farm TEST"
            }
        }
    }
}

dependencies {
    coreLibraryDesugaring("com.android.tools:desugar_jdk_libs:2.1.4")
}

kotlin {
    compilerOptions {
        jvmTarget = org.jetbrains.kotlin.gradle.dsl.JvmTarget.JVM_17
    }
}

flutter {
    source = "../.."
}
