import React, { useState, useCallback } from 'react';
import { StyleSheet, ScrollView, RefreshControl, View, Text, Alert } from 'react-native';
import { useTranslation } from 'react-i18next';
import ProductItem from '@components/ProductItem';
import { useFocusEffect } from '@react-navigation/native';
import CreateButton from '@components/CreateButton';
import ModalProductForm from '@components/ModalProductForm';
import Storage from '@services/Storage';
import Magic from '@services/Magic';
import { useThemeColors } from '@hooks/useThemeColors';
import { SafeAreaView } from 'react-native-safe-area-context';
import ScreenHeader from '../../components/ScreenHeader';

export default function ProductsScreen() {
    const currentColors = useThemeColors();
    const { t } = useTranslation();
    const [ _products, setProducts ] = useState([]);
    const [ refreshing, setRefreshing ] = useState(false);
    const loadProducts = useCallback(async () => {
        setRefreshing(true);
        try {
            const products = await Storage.getProducts();
            setProducts(products || []);
        } catch (error) {
            Alert.alert(t('error'), t('failedToLoadProducts') + ": " + error.message);
        } finally {
            setRefreshing(false);
        }
    }, [t]);
    useFocusEffect(
        useCallback(() => {
            loadProducts();
        }, [loadProducts])
    );    
    const onRefresh = useCallback(() => {
        loadProducts();
    }, [loadProducts]);
 
    const [ isLoading, setIsLoading ] = useState(false)
    const [ modalVisible, setModalVisible ] = useState(false); 
    const [ action, setAction ] = useState('create'); 
    const [ formData, setFormData ] = useState({ id: "", title: "", price: "", isActive: true });
    const handleChange = useCallback((name, value) => {
        setFormData((prevData) => ({
            ...prevData,
            [name]: value,
        }));
    }, []);  
    const postOperationHandle = () => {
        loadProducts();
        closeModalForm();
    }    
    const closeModalForm = () => {
        setModalVisible(false);  
        setAction('create');
        setFormData({ id: "", title: "", price: "", isActive: true });  
    }     
    const validateForm = () => {
        if (!formData.title || !formData.price) {
            alert(t('Please fill in all fields'));
            return false;
        }
        return true;
    }

    const createProductHandle = () => {
        setAction('create'); 
        setModalVisible(true);       
    }
    const editProductHandle = (product) => {
        setAction('update');
        setFormData(product);
        setModalVisible(true); 
    } 
    const saveProductHandle = async () => {
        if (!validateForm()) return;  
        try {
            const id = await Magic.checkIfProductExist(formData.title);
            if (id) {
                await updateProduct({ ...formData, id });
            } else {
                await saveProduct(formData);
            }
            postOperationHandle();
        } catch (error) {
            Alert.alert(t('error'), t('operationFailed') + ": " + error.message);
        }
    }
    const updateProductHandle = async () => {
        if (!validateForm()) return;
        try {
            await updateProduct(formData);
            postOperationHandle();
        } catch (error) {
            Alert.alert(t('error'), t('operationFailed') + ": " + error.message);
        }       
    }
    const deleteProductHandle = (product) => {
        Alert.alert(
            `Удалить  ${product.title} ?`,``,
            [
                {
                    text: t('cancel'),
                    onPress: () => console.log("removing canceled"),
                    style: "cancel"
                },
                {
                    text: t('toDelete'),
                    onPress: async () => {
                        const updatedProducts = _products.filter(item => item.id != product.id); 
                        await Storage.saveProducts(updatedProducts);
                        loadProducts();
                    },
                    style: "destructive"
                }
            ],
            { cancelable: false }
        );
    }
    const saveProduct = async (product) => {
        setIsLoading(true);
        const updatedProducts = [
            ..._products,
            {
                ...formData,
                id: Date.now(),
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
    }
    const updateProduct = async (product) => {
        setIsLoading(true);      
        const updatedProduct = {
            ...product,
            id: product.id,
            title: product.title.trim(),
            price: product.price.trim()
        }  
        const updatedProducts = _products.map(item =>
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

    return (
        <SafeAreaView style={[styles.container, { backgroundColor: currentColors.common.bgScreen }]}>
            <ScreenHeader title="Products" />
            <View style={styles.buttonContainer}>
                <CreateButton
                    title={t('addProduct')}
                    onClick={createProductHandle}
                />
            </View>              
            <ModalProductForm
                isVisible={modalVisible}
                formData={formData}
                onChange={handleChange}
                onSave={saveProductHandle}
                onUpdate={updateProductHandle}
                onClose={closeModalForm}
                action={action}
                isLoading={isLoading}  
            />            
            <ScrollView
                style={styles.scrollView}
                refreshControl={
                    <RefreshControl
                        refreshing={refreshing}
                        onRefresh={onRefresh}
                    />
                }
            >
                {_products?.length === 0 ? (
                    <Text style={styles.emptyText}>
                        {t('emptyList')}
                    </Text>
                ) : (                
                    _products?.map((product, index) => (
                        <ProductItem
                            key={product.id}
                            product={product}
                            onEdit={editProductHandle}
                            onDelete={deleteProductHandle}
                        />
                    ))
                )}
            </ScrollView>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        // borderWidth: 3,
        // borderColor: '#af3b3bff', 
        justifyContent: 'center',
        alignItems: 'center',
        flex: 1,
        // backgroundColor: '#f5f5f5',
    },
    buttonContainer: {           
        // borderWidth: 3,
        // borderColor: '#00f',  
        width: '100%',
        height: 75,
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
    },      
    scrollView: {    
        // borderWidth: 2,
        // borderColor: '#00f', 
        paddingHorizontal: 10,    
        width: '100%',
        marginBottom: 50
    }, 
    emptyText: {
        textAlign: 'center',
        marginTop: 20,
        fontSize: 16,
        color: '#666',
    },      
});