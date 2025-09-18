import React, { useState } from 'react';
import { View, Text, Button, TouchableOpacity, StyleSheet } from 'react-native';
import { useTranslation } from 'react-i18next';


export default function CreateButton({ title, onClick }) {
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
                {title}
            </Text>
        </TouchableOpacity>     
    )
}

const styles = StyleSheet.create({
    btn: {
        // backgroundColor: 'rgba(125, 162, 255, 1)',
        // borderWidth: 1,
        width: 'fit-content',
    },
    btnText: {
        color: 'rgba(122, 189, 255, 1)',
        fontSize: 20,
        fontWeight: '400'
    }
});