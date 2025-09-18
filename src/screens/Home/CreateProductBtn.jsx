import { StyleSheet, TouchableOpacity, Alert } from 'react-native';
import { useTranslation } from 'react-i18next';
import { Ionicons } from '@expo/vector-icons';

export default function CreateProductBtn({ onPress }) {
    const { t } = useTranslation();

    return (
        <TouchableOpacity
            style={styles.addProductBtn}
            onPress={onPress}
        >
            <Ionicons
                style={styles.addProductBtnText}
                name="add"
            />        
        </TouchableOpacity> 
    );
}

const styles = StyleSheet.create({
    addProductBtn: {
        backgroundColor: '#179a13ff',
        width: 44,
        height: 44,
        borderRadius: '50%',
        justifyContent: 'center',
        alignItems: 'center',
    },
    addProductBtnText: {
        color: 'white',
        fontSize: 26,
    },    
});

