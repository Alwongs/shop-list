import React, { useState } from 'react';
import { View, Text, Button, TouchableOpacity, StyleSheet } from 'react-native';
import { useTranslation } from 'react-i18next';


export default function ClearAsyncStorageButton({ title, onClick }) {
    const { t } = useTranslation();

    return (
        <TouchableOpacity
            style={styles.btn}
            onPress={onClick}
        >           
            <Text
                style={styles.btnText}
                numberOfLines={1}
            >
                {t(title)}
            </Text>
        </TouchableOpacity>     
    )
}

const styles = StyleSheet.create({
    btn: {
        backgroundColor: 'rgba(169, 69, 69, 1)',
        height: 50,
        paddingHorizontal: 30,
        borderRadius: 24,
        alignItems: 'center',
        justifyContent: 'center',
    },
    btnText: {
        color: '#fff',
        fontSize: 16,
    }
});