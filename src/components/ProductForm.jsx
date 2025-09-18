import React, { useState, useEffect, useImperativeHandle, forwardRef } from 'react';
import { StyleSheet, View, Alert } from 'react-native';
import { useTranslation } from 'react-i18next';
import AsyncStorageService from '@services/AsyncStorageService';
import Magic from '@services/Magic';
import CreateButton from '@components/CreateButton';
import ModalProductForm from '@components/ModalProductForm';

const ProductForm = forwardRef(( props, ref ) => {
    const { products, onSaveSuccess } = props;
    useImperativeHandle(ref, () => ({
        callChildFunction: editProductHandle
    })); 
    const { t } = useTranslation();
    const [ isLoading, setIsLoading ] = useState(false)
    const [ modalVisible, setModalVisible ] = useState(false); 
    const [ action, setAction ] = useState('create'); 
    const [ formData, setFormData ] = useState({id: "", title: "", price: ""});
    const handleChange = (name, value) => {
        setFormData((prevData) => ({
            ...prevData,
            [name]: value,
        }));
    };   
    const saveProduct = async () => {
        if (!formData.title || !formData.price) {
            alert(t('Please fill in all fields'));
            return;
        }
        const isUniqueProduct = await Magic.chekIfUniqueProduct(formData.title);
        if (!isUniqueProduct) {
            Alert.alert(t('The product is already exist'));
            return;            
        }
        setIsLoading(true);
        let updatedProducts = [];
        if (action == 'create') {
            updatedProducts = [...products, {
                id: Date.now(),
                title: formData.title.trim(),
                price: formData.price.trim(),
            }];  
        } else {
            products.forEach(product => {
                product.id == formData.id ? updatedProducts.push(formData) : updatedProducts.push(product);
            });  
        }
        await AsyncStorageService.saveItem('products', updatedProducts);
        onSaveSuccess();
        setIsLoading(false);
        closeModalForm();
    };

    const closeModalForm = () => {
        setModalVisible(false);  
        setAction('create');
        setFormData({id: "", title: "", price: ""});  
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

    return (
        <>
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
                onSave={saveProduct}
                onUpdate={saveProduct}
                onSaveSuccess={onSaveSuccess} 
                onClose={closeModalForm}
                action={action}
                isLoading={isLoading}  
            />
        </>
    );
});

export default ProductForm;

const styles = StyleSheet.create({
    buttonContainer: {           
        // borderWidth: 3,
        // borderColor: '#00f',  
        width: '100%',
        height: 75,
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
    },  
});