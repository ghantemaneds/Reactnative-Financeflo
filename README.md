This is a new [**React Native**](https://reactnative.dev) project, bootstrapped using [`@react-native-community/cli`](https://github.com/react-native-community/cli).

# Getting Started

> **Note**: Make sure you have completed the [Set Up Your Environment](https://reactnative.dev/docs/set-up-your-environment) guide before proceeding.

## Step 1: Start Metro

First, you will need to run **Metro**, the JavaScript build tool for React Native.

To start the Metro dev server, run the following command from the root of your React Native project:

```sh
# Using npm
npm start

# OR using Yarn
yarn start
```

## Step 2: Build and run your app

With Metro running, open a new terminal window/pane from the root of your React Native project, and use one of the following commands to build and run your Android or iOS app:

### Android

```sh
# Using npm
npm run android

# OR using Yarn
yarn android
```

### iOS

For iOS, remember to install CocoaPods dependencies (this only needs to be run on first clone or after updating native deps).

The first time you create a new project, run the Ruby bundler to install CocoaPods itself:

```sh
bundle install
```

Then, and every time you update your native dependencies, run:

```sh
bundle exec pod install
```

For more information, please visit [CocoaPods Getting Started guide](https://guides.cocoapods.org/using/getting-started.html).

```sh
# Using npm
npm run ios

# OR using Yarn
yarn ios
```

If everything is set up correctly, you should see your new app running in the Android Emulator, iOS Simulator, or your connected device.

This is one way to run your app — you can also build it directly from Android Studio or Xcode.

## Step 3: Modify your app

Now that you have successfully run the app, let's make changes!

Open `App.tsx` in your text editor of choice and make some changes. When you save, your app will automatically update and reflect these changes — this is powered by [Fast Refresh](https://reactnative.dev/docs/fast-refresh).

When you want to forcefully reload, for example to reset the state of your app, you can perform a full reload:

- **Android**: Press the <kbd>R</kbd> key twice or select **"Reload"** from the **Dev Menu**, accessed via <kbd>Ctrl</kbd> + <kbd>M</kbd> (Windows/Linux) or <kbd>Cmd ⌘</kbd> + <kbd>M</kbd> (macOS).
- **iOS**: Press <kbd>R</kbd> in iOS Simulator.

## Congratulations! :tada:

You've successfully run and modified your React Native App. :partying_face:

### Now what?

- If you want to add this new React Native code to an existing application, check out the [Integration guide](https://reactnative.dev/docs/integration-with-existing-apps).
- If you're curious to learn more about React Native, check out the [docs](https://reactnative.dev/docs/getting-started).

# Troubleshooting

If you're having issues getting the above steps to work, see the [Troubleshooting](https://reactnative.dev/docs/troubleshooting) page.

# Learn More

To learn more about React Native, take a look at the following resources:

- [React Native Website](https://reactnative.dev) - learn more about React Native.
- [Getting Started](https://reactnative.dev/docs/environment-setup) - an **overview** of React Native and how setup your environment.
- [Learn the Basics](https://reactnative.dev/docs/getting-started) - a **guided tour** of the React Native **basics**.
- [Blog](https://reactnative.dev/blog) - read the latest official React Native **Blog** posts.
- [`@facebook/react-native`](https://github.com/facebook/react-native) - the Open Source; GitHub **repository** for React Native.









1.npx react-native init YourProjectName                           
2.cd YourProjectName                
3. sdkmanager --list
4. node.js
5.npm install:-  npm install -g react-native-cli


6.> sdkmanager "platform-tools" "platforms;android-34" "build-tools;34.0.0" "emulator" "system-images;android-34;google_apis;x86_64


IMP:
--------------------------------------------------------------------------------------------
>npx @react-native-community/cli init eSANCHALAK
---------------------------------------------------------------------------------------------
npm install react-native-webview
---------------------------------------------------------------------------------------------
> npm install react-native-safe-area-context
------------------------------------------------------------------------------------------------
npm install react-native-inappbrowser-reborn
---------------------------------------------------------------------------------------------
Install React-Native-PDF:        1.  npm install react-native-blob-util
			2. npm install react-native-pdf
----------------------------------------------------------------------------------------------
Install AsyncStorage:    npm install @react-native-async-storage/async-storage
--------------------------------------------------------------------------------------------------
 Install Toast Message:     npm install react-native-toast-message
---------------------------------------------------------------------------------------------------

Install required libraries(Divice ID get & store) :   npm install react-native-device-info @react-native-async-storage/async-storage
-------------------------------------------------------------------------------------------------------------







> adb devices
> npx react-native run-android
> Build and Install a Stable APK:   cd android
                                                ./gradlew assembleRelease


**run the keytool command directly with the full path:
>  & "C:\Program Files\Java\jdk-24\bin\keytool" -genkeypair -v -storetype PKCS12 -keystore my-upload-key.keystore -alias my-key-alias -keyalg RSA -keysize 2048 -validity 10000

>Enter keystore password: MyStrongPass123

> after all details add



=======================================================================
website:https://reactnative.dev/docs/signed-apk-android
Youtub : https://www.youtube.com/watch?v=yfYTOQBCnsc


1.**Generating an upload key:
For Windows:
i).On Windows keytool must be run from C:\Program Files\Java\jdkx.x.x_x\bin, as administrator.*

>>>  keytool -genkeypair -v -storetype PKCS12 -keystore my-upload-key.keystore -alias my-key-alias -keyalg RSA -keysize 2048 -validity 10000


2. Setting up Gradle variables:
i).Place the my-upload-key.keystore file under the android/app directory in your project folder.
ii)Edit the file ~/.gradle/gradle.properties or android/gradle.properties, and add the following (replace ***** with the correct keystore password, alias and key password),

MYAPP_UPLOAD_STORE_FILE=my-upload-key.keystore
MYAPP_UPLOAD_KEY_ALIAS=my-key-alias
MYAPP_UPLOAD_STORE_PASSWORD=*****
MYAPP_UPLOAD_KEY_PASSWORD=*****


3.Adding signing config to your app's Gradle config:
i).The last configuration step that needs to be done is to setup release builds to be signed using upload key. Edit the file android/app/build.gradle in your project folder, and add the signing config,


...
android {
    ...
    defaultConfig { ... }

//-------------only this copy -------------------------------
    signingConfigs {
        release {
            if (project.hasProperty('MYAPP_UPLOAD_STORE_FILE')) {
                storeFile file(MYAPP_UPLOAD_STORE_FILE)
                storePassword MYAPP_UPLOAD_STORE_PASSWORD
                keyAlias MYAPP_UPLOAD_KEY_ALIAS
                keyPassword MYAPP_UPLOAD_KEY_PASSWORD
            }
        }
    }
//---------------------------------------------------
    buildTypes {
        release {


               //----------copy  below line-------------------------
            signingConfig signingConfigs.release
	//------------------------------------------------
        }
    }
}

 > cd android
  > ./gradlew bundleRelease

4.Generating the release AAB :
i).Run the following command in a terminal:

npx react-native build-android --mode=release
 


./gradlew assembleDebug
=========================================================================
adb uninstall com.esanchalak


adb uninstall com.financeflo
adb install -r app\build\outputs\apk\release\app-release.apk

app/build/outputs/bundle/release/app-release.aab



npx react-native run-android
 
.// source={{ uri: 'https://apps.financeflo.com/login' }}

=========================================
IOS:
npx react-native run-ios --configuration Release



===============================
app.finance