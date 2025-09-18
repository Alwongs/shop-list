import React, { useState, useEffect } from 'react';
import { View, Text, TextInput, Modal, StyleSheet } from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { useTranslation } from 'react-i18next';
import SaveButton from '@components/SaveButton';

export default function ModalProductForm({ isVisible, formData, onChange, onSave, onUpdate, onClose, action, isLoading }) {
    const { t } = useTranslation();    

    return (
        <Modal
            animationType="fade"
            transparent={true}
            visible={isVisible}
            onRequestClose={onClose}
        >
            <View style={styles.modalContainer}>
                <View style={styles.modal}>
                    <Ionicons
                        style={styles.closeBtn}
                        name="close"
                        onPress={onClose}
                    />    

                    <Text style={styles.modalTitle}>
                        {action == 'create' ? t('newProduct') : t('editAction') }
                    </Text>

                    <View style={styles.inputSection}>

                        <View><Text>{isLoading ? "Loading..." : ""}</Text></View>

                        <TextInput
                            style={styles.textInput}
                            placeholder={t('productName')}
                            value={formData.title}
                            onChangeText={(value) => onChange('title', value)}         
                        />

                        <TextInput
                            style={styles.textInput}
                            placeholder={t('price')}
                            value={formData.price.toString()}
                            onChangeText={(value) => onChange('price', value)}
                            keyboardType="numeric" 
                        />
                    </View>

                    <View style={styles.buttonContainer}>
                        <SaveButton
                            title={action == 'create' ? t('save') : t('update')}
                            onClick={action == 'create' ? onSave : onUpdate}
                            disabled={false}
                        />
                    </View>
                </View>
            </View>
        </Modal>         
    )
}

const styles = StyleSheet.create({
    modalContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: 'rgba(0, 0, 0, 0.8)',
    },
    modal: {
        // borderWidth: 5,
        // borderColor: '#18a',
        backgroundColor: '#fff',
        width: '85%',
        alignItems: 'center',
        padding: 20,
    },
    closeBtn: {
        fontSize: 25,
        position: 'absolute',
        top: 10,
        right: 10,
        color: '#000'
    },
    modalTitle: {
        // borderWidth: 3,
        // borderColor: 'red',
        fontSize: 20,
        lineHeight: 20,
        fontWeight: 400,
        marginBottom: 20,
        maxWidth: '80%',
        padding: 10,
        color: '#000',
        textAlign: 'center'
    },
    inputSection: {
        // borderWidth: 3,
        // borderColor: 'red',
        width: '100%',
        marginBottom: 20,
    },
    textInput: {
        borderBottomWidth: 1,
        borderBottomColor: 'rgba(0, 47, 117, 1)',
        height: '50',
        width: '100%',
        marginBottom: 10,   
        fontSize: 20
    },    
    buttonContainer: {
        // borderWidth: 5,
        // borderColor: '#18a',
        width: '100%',
        justifyContent: 'center',
        alignItems: 'center',
        gap: 20
    }
});