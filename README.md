# Dictionary App

A React Native mobile application for dictionary functionality with Firebase integration.

## 📱 Features

- Cross-platform (iOS & Android)
- Firebase Authentication
- Cloud Firestore database
- Vector icons support

## 🚀 Prerequisites

Before you begin, ensure you have the following installed:

- [Node.js](https://nodejs.org/) (v14 or higher)
- [npm](https://www.npmjs.com/) or [yarn](https://yarnpkg.com/)
- [React Native CLI](https://reactnative.dev/docs/environment-setup)
- [Android Studio](https://developer.android.com/studio) (for Android development)
- [Xcode](https://developer.apple.com/xcode/) (for iOS development - Mac only)
- JDK 11 or higher

## 📦 Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/DictionaryApp.git
   cd DictionaryApp
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   yarn install
   ```

3. **Install iOS dependencies (Mac only)**
   ```bash
   cd ios && pod install && cd ..
   ```

4. **Firebase Setup**
   - Create a Firebase project at [Firebase Console](https://console.firebase.google.com/)
   - Download `google-services.json` (Android) and place it in `android/app/`
   - Download `GoogleService-Info.plist` (iOS) and place it in `ios/DictionaryApp/`
   - Enable Authentication and Firestore in your Firebase project

## 🏃 Running the App

### Android
```bash
npx react-native run-android
```

### iOS (Mac only)
```bash
npx react-native run-ios
```

## 🛠️ Troubleshooting

### Common Issues

**Duplicate font resources error:**
```bash
cd android
./gradlew clean
cd ..
npx react-native run-android
```

**Metro bundler issues:**
```bash
npx react-native start --reset-cache
```

**Build failures:**
```bash
# Clear watchman
watchman watch-del-all

# Delete node_modules and reinstall
rm -rf node_modules
npm install

# Clean Android build
cd android && ./gradlew clean && cd ..
```

## 📁 Project Structure

```
DictionaryApp/
├── android/                # Android native code
├── ios/                    # iOS native code
├── src/                    # Application source code
│   ├── components/        # Reusable components
│   ├── screens/           # Screen components
│   ├── navigation/        # Navigation configuration
│   └── config/            # App configuration
├── App.js                 # Main application component
├── package.json           # Dependencies and scripts
└── README.md             # This file
```

## 🔧 Technologies Used

- React Native
- Firebase (Auth & Firestore)
- React Native Vector Icons
- React Navigation (if applicable)

## 📝 Scripts

- `npm start` - Start Metro bundler
- `npm run android` - Run on Android
- `npm run ios` - Run on iOS
- `npm test` - Run tests

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 👤 Author

Your Name - [@yourhandle](https://twitter.com/yourhandle)

## 🙏 Acknowledgments

- React Native community
- Firebase documentation
- Contributors and testers