# test-react

Expo-based React Native starter with TypeScript.

## Prerequisites

- Node.js 20 LTS
- npm 10 or newer
- For iOS development: Xcode on macOS
- For Android development: Android Studio with an emulator
- Expo Go on a physical device if you want to test without a simulator

## Node version with nvm

This project pins Node.js `20` in [.nvmrc](/Users/nuttapongkeawchot/Playground/test-react/.nvmrc).

If `nvm` is already installed:

```bash
nvm install
nvm use
```

Verify:

```bash
node -v
```

## Install

```bash
npm install
```

## Run the project

Start the Expo development server:

```bash
npm run start
```

Then choose one of these options from the Expo terminal UI:

- Press `i` to open the iOS simulator
- Press `a` to open the Android emulator
- Press `w` to open the web build
- Scan the QR code with Expo Go on a real device

You can also run platform-specific commands directly:

```bash
npm run ios
npm run android
npm run web
```

## Run on iOS simulator

1. Install Xcode from the App Store.
2. Open Xcode once so it can finish installing required components.
3. Start a simulator from `Xcode > Open Developer Tool > Simulator`.
4. In the project root, run:

```bash
nvm use
npm install
npm run ios
```

If the simulator is already open, Expo will use it. You can also start the Metro server with `npm run start` and then press `i`.

## Run on Android emulator

1. Install Android Studio.
2. In Android Studio, install an SDK and create an emulator in Device Manager.
3. Start the emulator before running the app.
4. In the project root, run:

```bash
nvm use
npm install
npm run android
```

If you prefer starting Metro first, use `npm run start` and then press `a` once the emulator is open.

## Build and deploy

This project is set up for Expo Application Services with [eas.json](/Users/nuttapongkeawchot/Playground/test-react/eas.json).

### 1. Install EAS CLI

You can use `npx` without a global install:

```bash
npx eas-cli --version
```

Or install it globally:

```bash
npm install -g eas-cli
```

### 2. Log in to Expo

```bash
npx eas-cli login
```

### 3. Configure the app once

If this is the first build for the project:

```bash
npx eas-cli build:configure
```

Expo may ask to create or link a project on your Expo account.

### 4. Build Android

For a production Android build:

```bash
npm run build:android
```

For an internal testing build:

```bash
npx eas-cli build --platform android --profile preview
```

Notes:

- Use `preview` for tester installs
- Use the default `production` profile for Play Store release builds
- Google Play usually expects an `.aab` for store submission

### 5. Build iOS

For a production iOS build:

```bash
npm run build:ios
```

For an internal testing build:

```bash
npx eas-cli build --platform ios --profile preview
```

Notes:

- You need an Apple Developer account to distribute beyond the simulator
- EAS can manage credentials for you during the build flow

### 6. Submit to stores

Submit Android:

```bash
npm run submit:android
```

Submit iOS:

```bash
npm run submit:ios
```

You can also submit manually in Google Play Console or App Store Connect after downloading the build artifact from Expo.

### 7. Build for the web

Run the web version locally:

```bash
npm run web
```

If you want a static web export for deployment, add Expo web export later. This project is currently focused on native mobile delivery.

### Local native builds

If you want to build with local native toolchains instead of EAS:

```bash
npx expo prebuild
npx expo run:android
npx expo run:ios
```

Use that route only if you need direct native project access or native modules outside the managed workflow.

## iOS troubleshooting

### `No such module 'Expo'` or missing `*.modulemap` files

If Xcode shows errors like:

- `No such module 'Expo'`
- `EXConstants.modulemap not found`
- `ExpoModulesCore.modulemap not found`

use this recovery flow:

1. Open the workspace, not the project:
   `ios/testreact.xcworkspace`
2. Make sure Node is active in your shell:

```bash
nvm use
```

3. Reinstall JS dependencies if needed:

```bash
yarn install
```

4. Reinstall iOS pods:

```bash
npx pod-install ios
```

5. Clear Xcode derived data for this app:

```bash
rm -rf ~/Library/Developer/Xcode/DerivedData/testreact-*
```

6. In Xcode, run `Product > Clean Build Folder`
7. Build again from the workspace or run:

```bash
npx expo run:ios
```

Notes:

- Do not open `ios/testreact.xcodeproj`; use the workspace so CocoaPods targets are included.
- The file `ios/.xcode.env.local` stores the absolute Node path used by Xcode build scripts. If you change Node versions with `nvm`, refresh it before building again.
- If `npx pod-install ios` fails because CocoaPods is missing, install CocoaPods first:

```bash
sudo gem install cocoapods
```

or with Homebrew:

```bash
brew install cocoapods
```

## Step-by-step iOS and Android environment setup

This section assumes a clean machine on macOS.

### 1. Install `nvm`

Install `nvm` if it is not already available:

```bash
curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.40.3/install.sh | bash
```

Restart your terminal, then verify:

```bash
command -v nvm
```

### 2. Install the project Node version

This project uses [.nvmrc](/Users/nuttapongkeawchot/Playground/test-react/.nvmrc) and defaults to Node 20.

From the project root:

```bash
nvm install
nvm use
```

Verify:

```bash
node -v
npm -v
```

### 3. Install JavaScript dependencies

Install project packages before opening native tooling:

```bash
yarn install
```

If you prefer npm:

```bash
npm install
```

### 4. Install Java JDK for Android builds

Gradle needs a full JDK, not just a JRE.

Install JDK 17 with Homebrew:

```bash
brew install openjdk@17
```

Add it to `~/.zshrc`:

```bash
export JAVA_HOME=$(/usr/libexec/java_home -v 17)
export PATH=$JAVA_HOME/bin:$PATH
```

Reload your shell:

```bash
source ~/.zshrc
```

Verify:

```bash
java -version
javac -version
echo $JAVA_HOME
```

### 5. Set up iOS tools

1. Install Xcode from the Mac App Store.
2. Open Xcode once and let it finish installing extra components.
3. Accept the Xcode license if prompted:

```bash
sudo xcodebuild -license accept
```

4. Install Xcode Command Line Tools:

```bash
xcode-select --install
```

5. Check that Xcode is selected correctly:

```bash
xcode-select -p
```

Expected path is usually:

```bash
/Applications/Xcode.app/Contents/Developer
```

6. Install CocoaPods if it is missing:

With Homebrew:

```bash
brew install cocoapods
```

Or with RubyGems:

```bash
sudo gem install cocoapods
```

7. Verify CocoaPods:

```bash
pod --version
```

8. Install iOS pods for this project:

```bash
npx pod-install ios
```

### 6. Run the iOS simulator

1. Start a simulator from `Xcode > Open Developer Tool > Simulator`.
2. In the project root, make sure the correct Node version is active:

```bash
nvm use
```

3. Run the app:

```bash
npx expo run:ios
```

You can also use:

```bash
npm run ios
```

Or start Metro first and press `i`:

```bash
npm run start
```

### 7. Set up Android Studio

1. Install Android Studio from the official Android developer site.
2. Open Android Studio.
3. Go to `Settings > Languages & Frameworks > Android SDK` or open `SDK Manager`.
4. Install:
   - Android SDK Platform
   - Android SDK Build-Tools
   - Android Emulator
   - Android SDK Platform-Tools
   - Command-line tools
5. Open `Device Manager`.
6. Create at least one virtual device such as a Pixel emulator.
7. Start the emulator once to confirm it boots.

### 8. Set Android environment variables

Add this to `~/.zshrc`:

```bash
export JAVA_HOME=$(/usr/libexec/java_home -v 17)
export ANDROID_HOME=$HOME/Library/Android/sdk
export PATH=$JAVA_HOME/bin:$PATH
export PATH=$PATH:$ANDROID_HOME/emulator
export PATH=$PATH:$ANDROID_HOME/platform-tools
export PATH=$PATH:$ANDROID_HOME/cmdline-tools/latest/bin
```

Reload your shell:

```bash
source ~/.zshrc
```

Verify:

```bash
java -version
javac -version
echo $ANDROID_HOME
adb --version
emulator -version
```

### 9. Run the Android emulator

1. Open Android Studio.
2. Start your emulator from Device Manager.
3. In the project root, activate the project Node version:

```bash
nvm use
```

4. Run the app:

```bash
npx expo run:android
```

You can also use:

```bash
npm run android
```

Or start Metro first and press `a`:

```bash
npm run start
```

### 10. Verify both platforms

For iOS:

```bash
npx expo run:ios
```

For Android:

```bash
npx expo run:android
```

If either platform fails after dependency changes, rerun:

```bash
npx pod-install ios
```

## Project structure

```text
.
├── App.tsx
├── app.json
├── babel.config.js
├── package.json
└── tsconfig.json
```

## Notes

- This project uses Expo, which is the quickest way to start React Native development.
- If `npm run ios` or `npm run android` fails, start with `npm run start` and test in Expo Go first.
- If you want native modules later, this Expo setup can be extended with prebuild or EAS workflows.
