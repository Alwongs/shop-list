import Storage from '@services/Storage';

const Magic = {
    async checkIfProductExist(title) {
        const products = await Storage.getProducts();
        let id = null;
        products.forEach(item => {
            if (item.title == title) {
                id = item.id;
            }
        });
        return id;
    },

    async updateProduct(products, formData) {
        setIsLoading(true);        
        const updatedProducts = products.map(product =>
            product.id == formData.id ? formData : product
        ); 
        try {
            await Storage.saveProducts(updatedProducts);
            Alert.alert(t('success'), t('dataUpdated'));
        } catch (error) {
            Alert.alert(t('error'), t('failedUpdateData') + ": " + error);
        } finally {
            setIsLoading(false); 
        }                      
        return;  
    }   
}

export default Magic;
