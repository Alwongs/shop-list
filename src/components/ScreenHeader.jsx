import React, { useState } from 'react';
import { View, Text, Button, TouchableOpacity, StyleSheet } from 'react-native';
import { useTranslation } from 'react-i18next';
import { commonColors } from '../styles/common';


export default function ScreenHeader({ title }) {

    return (
        <View style={[styles.header, { backgroundColor: commonColors.topPanel }]}>
            <Text style={styles.headerTitle}>{title}</Text>
        </View>
    )
}

const styles = StyleSheet.create({
    header: {
        backgroundColor: 'rgba(19, 174, 66, 1)',
        height: 44,
        width: '100%',
        flexDirection: 'row',
        alignItems: 'center',
        // justifyContent: 'center',
        paddingHorizontal: 20,
        marginBottom: 10,
        elevation: 4, 
    },
    headerTitle: {
        color: '#fff',
        fontSize: 18,
    }
});