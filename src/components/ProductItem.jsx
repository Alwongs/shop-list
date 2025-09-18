import React, { useState } from 'react';
import { View, Text, Button, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTranslation } from 'react-i18next';

export default function ProductItem({ product, onEdit, onDelete }) {
    const { t } = useTranslation();  

    return (
        <View style={styles.listItem}>
            <TouchableOpacity
                style={styles.listItemTitleBlock}
                onPress={() => onEdit(product)}
            >           
                <Text
                    style={styles.listItemTitle}
                    numberOfLines={1}
                >
                    {product.title}
                </Text>
            </TouchableOpacity>     

            <Text style={styles.itemPrice}>{product.price}{t('currencySymbol')}</Text>

            <Ionicons
                style={styles.delBtn}
                name="trash-outline"
                onPress={() => onDelete(product)}
            />
        </View>         
    )
}

const styles = StyleSheet.create({

    listItem: {
        borderBottomWidth: 1,
        borderColor: 'rgba(91, 112, 170, 1)',
        backgroundColor: 'rgba(255, 255, 255, 0.8)',   
        flexDirection: 'row',
        alignItems: 'center',
        // justifyContent: 'space-between',
        paddingLeft: 20,
        paddingRight: 20,
        marginBottom: 4,
        borderRadius: 2,
        // elevation: 4,
        height: 44,
        fontSize: 20,
        fontWeight: 'bold',
        width: '100%',
        gap: 20
    },
    listItemTitleBlock: {
        // borderWidth: 3,
        // borderColor: 'brown',        
        flex: 1,
    },    
    listItemTitle: {
        fontSize: 22,
        fontWeight: 400,
        color: 'rgba(91, 112, 170, 1)'
    },
    itemPrice: {
        // borderWidth: 3,
        // borderColor: 'brown',            
        color: 'rgba(91, 112, 170, 1)',
        fontSize: 18
    },
    action: {
        // borderWidth: 1,
        // borderColor: 'red',
        color: 'red',
        fontWeight: 600
    },
    delBtn: {
        // borderWidth: 3,
        // borderColor: 'brown',            
        color: '#f00',
        fontSize: 30,
        fontWeight: 900
    }
});