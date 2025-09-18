import React, { useState } from 'react';
import { View, Text, Button, TouchableOpacity, StyleSheet } from 'react-native';
import { useTranslation } from 'react-i18next';


export default function SaveButton({ title, onClick, disabled }) {
    const { t } = useTranslation();

    if (disabled) {
        return (
            <View style={styles.disabledBtn}>           
                <Text style={styles.btnText}>{t(title)}</Text>
            </View>     
        )
    }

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
        backgroundColor: 'rgba(14, 132, 50, 1)',
        height: 50,
        borderRadius: 28,
        alignItems: 'center',
        justifyContent: 'center',
        paddingHorizontal: 34,
    },
    disabledBtn: {
        backgroundColor: 'rgba(192, 199, 193, 1)',
        // width: 90,
        height: 50,
        borderRadius: 24,
        alignItems: 'center',
        justifyContent: 'center',
        paddingHorizontal: 20,
        // alignSelf: 'flex-end'
    },
    btnText: {
        color: '#fff',
        fontSize: 18,
    }
});