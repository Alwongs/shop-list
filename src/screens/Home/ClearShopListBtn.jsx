import { StyleSheet, TouchableOpacity, Text, Alert } from 'react-native';
import { useTranslation } from 'react-i18next';

export default function ClearShopListBtn({ onPress, hide }) {
    const { t } = useTranslation();

    return (
        <TouchableOpacity
            style={[styles.clearButton, { opacity: hide ? 0 : 1  }]}
            onPress={!hide && onPress}
        >
            <Text style={styles.clearButtonText}>{t('clearShopList')}</Text>
        </TouchableOpacity> 
    );
}

const styles = StyleSheet.create({
    clearButton: {
        backgroundColor: 'rgba(208, 67, 67, 1)', 
        width: 200, 
        height: 50, 
        justifyContent: 'center', 
        alignItems: 'center', 
        alignSelf: 'center',
        borderRadius: 5,
        marginTop: 20,
    },
    clearButtonText: { 
        color: 'white',
        fontSize: 16,
    } ,     
});

