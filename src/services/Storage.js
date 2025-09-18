import AsyncStorageService from './AsyncStorageService';

const Storage = {
    async saveProducts(products) {
        await AsyncStorageService.saveItem('products', products)
    },
    async getProducts() {
        const products = await AsyncStorageService.getItem('products');
        return products;       
    },
    async clearProducts() {
        await AsyncStorageService.removeItem('products');
    },
    async saveShopList(shopList) {
        await AsyncStorageService.saveItem('shopList', shopList)
    },
    async getShopList() {
        const shopList = await AsyncStorageService.getItem('shopList');
        return shopList;       
    },
    async clearShopList() {
        await AsyncStorageService.removeItem('shopList');
    },   
    async clearStorage() {
        await AsyncStorageService.clear();
    }
}

export default Storage;
