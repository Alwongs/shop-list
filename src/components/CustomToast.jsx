import React from 'react';
import Toast, { BaseToast, ErrorToast } from 'react-native-toast-message';
import { StyleSheet, View, Text } from 'react-native';

const toastConfig = {
    success: (props) => (
        <BaseToast
            {...props}
            style={[styles.toast, styles.successToast]}
            contentContainerStyle={styles.contentContainer}
            text1Style={styles.text1}
            text2Style={styles.text2}
            text1NumberOfLines={2}
            text2NumberOfLines={3}
        />
    ),

    error: (props) => (
        <ErrorToast
            {...props}
            style={[styles.toast, styles.errorToast]}
            contentContainerStyle={styles.contentContainer}
            text1Style={styles.text1}
            text2Style={styles.text2}
            text1NumberOfLines={2}
            text2NumberOfLines={3}
        />
    ),

    info: (props) => (
        <View style={[styles.toast, styles.infoToast]}>
            <View style={styles.iconContainer}>
                <Text style={styles.icon}>ℹ️</Text>
            </View>
            <View style={styles.textContainer}>
                <Text style={[styles.text1, styles.infoText1]}>
                    {props.text1}
                </Text>
                {props.text2 && (
                    <Text style={[styles.text2, styles.infoText2]}>
                        {props.text2}
                    </Text>
                )}
            </View>
        </View>
    ),

    custom: ({ text1, text2, props }) => (
        <View style={[styles.toast, styles.customToast]}>
            <View style={styles.iconContainer}>
                <Text style={styles.customIcon}>{props.icon || '⭐'}</Text>
            </View>
            <View style={styles.textContainer}>
                <Text style={styles.customText1}>{text1}</Text>
                {text2 && (
                <Text style={styles.customText2}>{text2}</Text>
                )}
            </View>
        </View>
    )
};

const styles = StyleSheet.create({
    toast: {
        height: 'auto',
        width: '90%',
        borderRadius: 12,
        padding: 15,
        marginHorizontal: 20,
        marginVertical: 5,
        shadowColor: '#000',
        shadowOffset: {
            width: 0,
            height: 2,
        },
        shadowOpacity: 0.25,
        shadowRadius: 3.84,
        elevation: 5,
    },
    contentContainer: {
        paddingHorizontal: 15,
    },
    
    successToast: {
        borderLeftColor: '#4CAF50',
        backgroundColor: '#E8F5E9',
    },
    
    errorToast: {
        borderLeftColor: '#F44336',
        backgroundColor: '#FFEBEE',
    },
    
    infoToast: {
        backgroundColor: '#E3F2FD',
        borderLeftColor: '#2196F3',
        flexDirection: 'row',
        alignItems: 'center',
    },
    
    customToast: {
        backgroundColor: '#FFF3E0',
        borderLeftColor: '#FF9800',
        flexDirection: 'row',
        alignItems: 'center',
    },
    
    text1: {
        fontSize: 18,
        fontWeight: '600',
        color: '#2E7D32',
    },
    text2: {
        fontSize: 18,
        color: '#388E3C',
    },
    infoText1: {
        color: '#1565C0',
    },
    infoText2: {
        color: '#1976D2',
    },
    customText1: {
        fontSize: 16,
        fontWeight: '600',
        color: '#E65100',
    },
    customText2: {
        fontSize: 14,
        color: '#EF6C00',
    },
    
    iconContainer: {
        marginRight: 12,
    },
    textContainer: {
        flex: 1,
    },
    icon: {
        fontSize: 24,
    },
    customIcon: {
        fontSize: 24,
    },
});

export default function CustomToast() {
    return (
        <Toast 
            config={toastConfig} 
            position="top"
            topOffset={50}
            autoHide={true}
            visibilityTime={4000}
        />
    );
};
