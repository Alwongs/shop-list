import 'dotenv/config';

export default {
    expo: {
        name: "ShopList",
        slug: "shop-list",
        version: "1.0.0",
        orientation: "portrait",
        icon: "./src/assets/icon.png",
        newArchEnabled: true,
        splash: {
            image: "./src/assets/splash-icon.png",
            resizeMode: "contain",
            backgroundColor: "#ffffff",
        },
        updates: {
            fallbackToCacheTimeout: 0,
        },
        assetBundlePatterns: [
            "**/*"
        ],
        ios: {
            supportsTablet: true,
            bundleIdentifier: "com.example.shoplist",
        },
        android: {
            permissions: [
                "INTERNET"
            ],            
            adaptiveIcon: {
                foregroundImage: "./src/assets/adaptive-icon.png",
                backgroundColor: "#FFFFFF",
            },
            package: "com.example.shoplist",
        },
        plugins: [
            [
                'expo-build-properties',
                {
                    android: {
                        usesCleartextTraffic: true,
                    },
                    ios: {
                        flipper: true,
                    },
                },
            ],
        ],    
        web: {
            favicon: "./src/assets/favicon.png",
        },
        extra: {
            // apiUrl: "http://alwong9h.beget.tech",
            // googleMapsApiKey: "YOUR_GOOGLE_MAPS_API_KEY",
            eas: {
                projectId: "730bcebb-1de0-4768-9e2d-abb075d7ad5f"
            }
        },
    },
};