import AsyncStorage from '@react-native-async-storage/async-storage';

const AsyncStorageService = {
    async saveItem(key, value) {
        try {
            const jsonValue = JSON.stringify(value);
            await AsyncStorage.setItem(key, jsonValue);
        } catch (e) {
            console.error("Error saving data", e);
        }
    },

    async getItem(key) {
        try {
            const jsonValue = await AsyncStorage.getItem(key);
            return jsonValue != null ? JSON.parse(jsonValue) : [];
        } catch (e) {
            console.error("Error retrieving data", e);
        }
    },

    async removeItem(key) {
        try {
            await AsyncStorage.removeItem(key);
        } catch (e) {
            console.error("Error removing data", e);
        }
    },

    async clear() {
        try {
            await AsyncStorage.clear();
        } catch (e) {
            console.error("Error clearing storage", e);
        }
    }
};

export default AsyncStorageService;
