import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTranslation } from 'react-i18next';


export default function ShopListItem({ product, onEdit, onDelete }) {
    const { t } = useTranslation();  

    return (
        <View style={{ ...styles.listItem, opacity: product.isActive ? 1 : 0.4 }}>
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

            <TouchableOpacity
                style={styles.delBtn}
                onPress={() => onDelete(product)}
            >           
                <Ionicons
                    style={styles.delBtnIconActive}
                    name="checkmark-circle-outline"
                    size="38"
                />
            </TouchableOpacity> 
        </View>         
    )
}

const styles = StyleSheet.create({

    listItem: {
        // borderWidth: 3,
        // borderColor: 'brown',
        backgroundColor: 'rgba(91, 112, 170, 0.4)',        
        flexDirection: 'row',
        alignItems: 'center',
        // justifyContent: 'space-between',
        paddingLeft: 20,
        paddingRight: 20,
        marginBottom: 14,
        borderRadius: 22,
        // elevation: 4,
        height: 64,
        fontSize: 20,
        fontWeight: '600',
        width: '100%',
        gap: 30
    },
    listItemTitleBlock: {
        // borderWidth: 3,
        // borderColor: 'brown',        
        flex: 1,
    },    
    listItemTitle: {
        fontSize: 22,
        fontWeight: '400',
        color: '#ccc',
    },
    itemPrice: {
        // borderWidth: 3,
        // borderColor: 'brown',            
        color: '#ccc',
        fontSize: 18,
    },
    action: {
        // borderWidth: 1,
        // borderColor: 'red',
        color: 'red',
        fontWeight: '600'
    },
    delBtn: {
        // borderWidth: 2,
        // borderColor: 'brown', 
        backgroundColor: '#ccc', 
        borderRadius: 19,
        padding: 0,    
    },
    delBtnIconActive: {
        // borderWidth: 3,
        // borderColor: 'brown', 
        color: '#f00',
        fontSize: 38,
        fontWeight: '400'
    },
    delBtnIconDisable: {
        // borderWidth: 3,
        // borderColor: 'brown',            
        color: 'rgba(0, 90, 25, 1)',
        fontSize: 38,
        fontWeight: '900'
    },
});