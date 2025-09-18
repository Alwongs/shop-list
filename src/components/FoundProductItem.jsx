import React, { useEffect, useRef } from 'react';
import { Animated, TouchableOpacity, Text, View, StyleSheet } from 'react-native';

export default function FoundProductItem({ product, onPress }) {

    return (
        <TouchableOpacity
            key={product.id}
            style={styles.product}
            onPress={() => onPress(product)}
        >
            <Text style={styles.productTitle}>{product.title}</Text>         
        </TouchableOpacity>
    );
}

const styles = StyleSheet.create({

    product: {
        padding: 10,
        borderBottomWidth: 1,
        borderBottomColor: '#eee',
    },
    productTitle: {
        fontSize: 20,
        fontWeight: 600,
        color: 'rgba(0, 175, 47, 1)'
    },    
});

