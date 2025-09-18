import React, { useState, useCallback, useEffect } from 'react';
import { StyleSheet, ScrollView, RefreshControl, View, TextInput, Alert, TouchableWithoutFeedback, Keyboard, findNodeHandle } from 'react-native';
import { useTranslation } from 'react-i18next';
import { useFocusEffect } from '@react-navigation/native';
import Storage from '@services/Storage';
import Magic from '@services/Magic';
import ShopListItem from './ShopListItem';
import FoundProductItem from './FoundProductItem';
import ModalProductForm from '@components/ModalProductForm';
import ClearShopListBtn from './ClearShopListBtn';
import CreateProductBtn from './CreateProductBtn';
import { showToast } from '../../utils/toast';
import { SafeAreaView } from 'react-native-safe-area-context';
import ScreenHeader from '../../components/ScreenHeader';

export default function HomeScreen() {
    const { t } = useTranslation();
    const [ inputValue, setInputValue ] = useState("");   
    const [ foundProducts, setFoundProducts ] = useState([]); 
    const [ shopList, setShopList ] = useState([]); 
    const [ inactiveProducts, setInactiveProducts ] = useState([]);
    const [ refreshing, setRefreshing ] = useState(false);
    const [ isLoading, setIsLoading ] = useState(false)
    const [ modalVisible, setModalVisible ] = useState(false); 
    const [ action, setAction ] = useState('create'); 
    const [ formData, setFormData ] = useState({ id: "", title: "", price: "", isActive: true });
    const handleChange = (name, value) => {
        setFormData((prevData) => ({
            ...prevData,
            [name]: value,
        }));
    };      

    useEffect(() => {
        loadShopList();
    }, [])
    
    const onRefresh = () => {
        loadShopList();
    }
    const loadShopList = async () => {
        setRefreshing(true);
        try {
            const products = await Storage.getShopList();
            setShopList(sortProducts(products));
        } catch (error) {
            console.error('Ошибка загрузки списка:', error);
            showToast.error('Error', 'Ошибка загрузки списка');
        } finally {
            setRefreshing(false);
        }
    }
    const sortProducts = (products) => {
        const active = products.filter(item => item.isActive);
        const inactive = products.filter(item => !item.isActive);
        setInactiveProducts(inactive);
        return [...active, ...inactive];
    };    
    const changeInputHandle = (value) => {
        setInputValue(value);
        searchProducts(value);
    }
    const postOperationHandle = () => {
        loadShopList();
        closeModalForm();
    }  
    const validateForm = () => {
        if (!formData.title || !formData.price) {
            alert(t('Please fill in all fields'));
            return false;
        }
        return true;
    }    
    const closeModalForm = () => {
        setModalVisible(false);  
        setAction('create');
        setFormData({id: "", title: "", price: ""});  
        setIsLoading(false);
    }
    const searchProducts = async (frase) => {
        const products = await Storage.getProducts();
        const updatedFoundProducts = [];
        products.forEach(product => {
            const containsPhrase = product.title.toLowerCase().includes(frase.trim().toLowerCase());
            if (containsPhrase && frase !== '') {
                updatedFoundProducts.push(product);
            }
        });
        setFoundProducts(updatedFoundProducts);
    } 
    const addToShopList = async (product) => {
        let isExist = false;
        shopList.forEach(item => {
            if (item.id == product.id) {
                isExist = true;
            }
        });
        if (!isExist) {
            const newShopList = [...shopList, product];
            setShopList(newShopList);
            await Storage.saveShopList(newShopList);
        } else {
            showToast.info('info!', 'Продукт уже есть в списке');
        }
        setInputValue('');
        setFoundProducts([]);
    }
    const createProduct = () => {
        setFormData({ id: "", title: inputValue, price: "", isActive: true });
        setModalVisible(true);
    }
    const saveProductHandle = async () => {
        if (!validateForm()) return;  
        try {
            let id = await Magic.checkIfProductExist(formData.title);
            if (id) {
                await updateProduct({ ...formData, id });
            } else {
                id = await saveProduct(formData);
            }
            await addToShopList({ ...formData, id });
            postOperationHandle();
        } catch (error) {
            Alert.alert(t('error'), t('operationFailed') + ": " + error.message);
        }
    } 
    const saveProduct = async (product) => {
        setIsLoading(true);
        const products = await Storage.getProducts();
        const id = Date.now();
        const updatedProducts = [
            ...products,
            {
                ...formData,
                id,
                title: product.title.trim(),
                price: product.price.trim(),
            }
        ];
        try {
            await Storage.saveProducts(updatedProducts);
            Alert.alert(t('success'), t('dataUpdated'));
        } catch (error) {
            Alert.alert(t('error'), t('failedUpdateData') + ": " + error);
        } finally {
            setIsLoading(false); 
        }
        return id;
    }
    const editProductHandle = (product) => {
        setAction('update');
        setFormData(product);
        setModalVisible(true); 
    }
    const updateProductHandle = async () => {
        if (!validateForm()) return;
        try {
            await updateProduct(formData);
            await updateShopList(formData);
            postOperationHandle();
        } catch (error) {
            Alert.alert(t('error'), t('operationFailed') + ": " + error.message);
        }          
    }
    const updateProduct = async (product) => {
        setIsLoading(true);   
        const products = await Storage.getProducts();           
        const updatedProduct = {
            ...product,
            title: product.title.trim(),
            price: product.price.trim()
        }  
        const updatedProducts = products.map(item =>
            item.id === product.id ? updatedProduct : item
        ); 
        try {
            await Storage.saveProducts(updatedProducts);
            Alert.alert(t('success'), t('dataUpdated'));
        } catch (error) {
            Alert.alert(t('error'), t('failedUpdateData') + ": " + error);
        } finally {
            setIsLoading(false); 
        } 
    }  
    const updateShopList = async (product) => {
        setIsLoading(true);   
        const shopList = await Storage.getShopList();           
        const updatedProduct = {
            ...product,
            title: product.title.trim(),
            price: product.price.trim()
        }  
        const updatedShopList = shopList.map(item =>
            item.id === product.id ? updatedProduct : item
        ); 
        try {
            await Storage.saveShopList(updatedShopList);
            Alert.alert(t('success'), t('dataUpdated'));
        } catch (error) {
            Alert.alert(t('error'), t('failedUpdateData') + ": " + error);
        } finally {
            setIsLoading(false); 
        } 
    }  
    const removeProductFromShopList = async (product) => {
        const isActiveValue = product.isActive ? false : true;
        const updatedShopList = shopList.map(item =>
            item.id == product.id ? { ...item, isActive: isActiveValue } : { ...item }
        );
        await Storage.saveShopList(updatedShopList); 
        setShopList(sortProducts(updatedShopList));
    }
    const clearShopList = async () => {

        const activeProducts = shopList.filter(item => item.isActive);
        if (activeProducts.length == shopList.length) return; 
        try {
            await Storage.saveShopList(activeProducts);
            Alert.alert(t('success'), t('dataHasBeenCleared'));
        } catch (error) {
            Alert.alert(t('error'), t('failedCleardata') + ": " + error);
        }
        loadShopList();
    }

    return (
        <TouchableWithoutFeedback
            onPress={() => {
                setFoundProducts([]);
                Keyboard.dismiss();
            }}
            accessible={false}
        >
            <SafeAreaView style={styles.container}>
                <ScreenHeader title={t('home')} />
                <View style={styles.inputContainer}>
                    <TextInput
                        style={styles.textInput}
                        placeholder={t('productName')}
                        placeholderTextColor="#999"
                        value={inputValue}
                        onChangeText={(value) => changeInputHandle(value)}         
                    />
                    <CreateProductBtn onPress={createProduct} />
                </View>
            
                {foundProducts.length > 0 && (
                    <View
                        style={styles.foundProductsContainer}
                        onStartShouldSetResponder={() => true} // probably we do not need it
                    >
                        <ScrollView 
                            style={styles.foundProductsScroll}
                            contentContainerStyle={styles.foundProductsContent}
                            keyboardShouldPersistTaps="handled"
                        >
                            {foundProducts.map(product => (
                                <FoundProductItem
                                    key={product.id}
                                    product={product}
                                    onPress={addToShopList}
                                />
                            ))}
                        </ScrollView>
                    </View>
                )}

                <ScrollView 
                    style={styles.shopListScroll}
                    contentContainerStyle={styles.shopListContent}
                    refreshControl={
                        <RefreshControl
                            refreshing={refreshing}
                            onRefresh={onRefresh}
                        />
                    }
                >
                    {shopList?.map(product => (
                        <ShopListItem
                            key={product.id}
                            product={product}
                            onEdit={editProductHandle}
                            onDelete={removeProductFromShopList}                    
                        />
                    ))}
                </ScrollView>

                <ClearShopListBtn
                    onPress={clearShopList}
                    hide={!inactiveProducts?.length}
                />

                <ModalProductForm
                    isVisible={modalVisible}
                    formData={formData}
                    onChange={handleChange}
                    onSave={saveProductHandle}
                    onUpdate={updateProductHandle}
                    onSaveSuccess={loadShopList} 
                    onClose={closeModalForm}
                    action={action}
                    isLoading={isLoading}  
                /> 
            </SafeAreaView>
        </TouchableWithoutFeedback>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#1d414eff',
        // paddingHorizontal: 10,
        // paddingVertical: 10
    },
    inputContainer: {
        // borderWidth: 3,
        // borderColor: 'brown',   
        paddingHorizontal: 10,       
        flexDirection: 'row',
        gap: 10,
        alignItems: 'center'
    },
    textInput: {
        borderBottomWidth: 1,
        borderBottomColor: 'rgba(0, 47, 117, 1)',
        height: 54,
        flex: 1, 
        fontSize: 20,
        paddingHorizontal: 10,
    },    

    foundProductsContainer: {
        position: 'absolute',
        top: 110, // Под текстовым полем
        left: 40,
        right: 10,
        backgroundColor: '#fff',
        borderWidth: 1,
        borderColor: '#ccc',
        borderRadius: 4,
        maxHeight: 200, // Ограничиваем высоту
        zIndex: 1000, // Высокий zIndex для поверх всего
        elevation: 10, // Для Android
        shadowColor: '#000', // Тень для iOS
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.25,
        shadowRadius: 3.84,
    }, 
    foundProductsScroll: {
        maxHeight: 200,
    },
    foundProductsContent: {
        // borderWidth: 1,
        // borderColor: 'red',
    },

    shopListScroll: {
        marginTop: 20,
        marginBottom: 60,
        padding: 10
    },
    shopListContent: {
        
    },     
});

