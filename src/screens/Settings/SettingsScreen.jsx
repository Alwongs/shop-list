import React, { useState, useContext } from 'react';
import { StyleSheet, View, Text, Alert, TouchableOpacity,  } from 'react-native';
import { useTranslation } from 'react-i18next';
import Storage from '@services/Storage';
import DropDownPicker from 'react-native-dropdown-picker';
import ClearAsyncStorageButton from '@components/ClearAsyncStorageButton';
import { ThemeContext } from '@contexts/ThemeContext';
import { useThemeColors } from '@hooks/useThemeColors';
import { Ionicons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';
import ScreenHeader from '../../components/ScreenHeader';

export default function SettingsScreen() {
    // const { isDark, toggleTheme, isThemeLoaded } = useContext(ThemeContext);
    const { isDark, toggleTheme } = useContext(ThemeContext);

    const currentColors = useThemeColors(); 

    const { t, i18n } = useTranslation();
    const [open, setOpen] = useState(false);
    const [value, setValue] = useState(i18n.language);
    const [items, setItems] = useState([
        { label: 'English', value: 'en' },
        { label: 'Русский', value: 'ru' },
    ]);

    const changeLanguage = (lng) => {
        i18n.changeLanguage(lng);
        setValue(lng);
    };

    const clearProductsFromStorage = async () => {
        try {
            await AsyncStorage.removeItem('products');
            Alert.alert('Успех', 'Данные очищены');
        } catch (error) {
            console.error('Ошибка:', error);
            Alert.alert('Ошибка', 'Не удалось очистить данные');
        }
    }    
 
    
    const clearStorage = async () => {
        Alert.alert(
            `Удалить все данные ?`,`Восстановление будет невозможно`,
            [
                {
                    text: t('cancel'),
                    onPress: () => console.log("removing canceled"),
                    style: "cancel"
                },
                {
                    text: t('toDelete'),
                    onPress: async () => {
                        try {
                            await Storage.clearStorage();
                            Alert.alert('Успех', 'Данные очищены');
                        } catch (error) {
                            console.error('Ошибка:', error);
                            Alert.alert('Ошибка', 'Не удалось очистить данные');
                        }
                    },
                    style: "destructive"
                }
            ],
            { cancelable: false }
        );
    }   

    // if (!isThemeLoaded) {
    //     return (
    //         <View style={[styles.container, { justifyContent: 'center', alignItems: 'center' }]}>
    //             <Text>Загрузка настроек...</Text>
    //         </View>
    //     );
    // }        

    return (
        <SafeAreaView style={[styles.container, { backgroundColor: currentColors.common.bgScreen }]}>
            <ScreenHeader title="Products" />
            <Text style={[styles.themeText, { color: currentColors.text }]}>
                Текущая тема: {isDark ? 'Тёмная' : 'Светлая'}
            </Text>         

            <TouchableOpacity onPress={toggleTheme} style={styles.toggle}>
                <Ionicons name={isDark ? 'moon' : 'sunny'} size={44} color={currentColors.primary} />
            </TouchableOpacity>               

            <View style={styles.buttonBlock}>
                <ClearAsyncStorageButton
                    title={t('clearStorage')}
                    onClick={clearStorage}
                />
            </View>           

            <View style={styles.settingsItem}>
                <Text style={styles.itemLabelText}>{t('language')}: </Text>
                <View style={styles.divide}></View>
                <DropDownPicker
                    open={open}
                    value={value}
                    items={items}
                    setOpen={setOpen}
                    setValue={setValue}
                    setItems={setItems}
                    onChangeValue={changeLanguage} // Изменено на onChangeItem
                    style={styles.dropdown}
                    dropDownContainerStyle={styles.dropdownContainer}
                    labelStyle={styles.label}
                    placeholderStyle={styles.placeholder}
                    selectedItemLabelStyle={styles.selectedItem}
                    arrowIconStyle={styles.arrowIcon}
                />
            </View>
           
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    container: {
        // justifyContent: 'center',
        // alignItems: 'center',
        flex: 1,
    },
    buttonBlock: {
        // borderColor: 'rgba(190, 190, 190, 1)',
        // borderWidth: 1,
        paddingVertical: 20,
        flexDirection: 'row',
        justifyContent: 'center',
    },
    settingsItem: {
        borderColor: 'rgba(190, 190, 190, 1)',
        borderBottomWidth: 1,
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 20,
        padding: 10,
    },
    itemLabelText: {
        width: '40%',
        fontSize: 18,
        marginRight: 10,
    },
    label: {
        color: '#333',
        fontSize: 16,
    },

    dropdown: {
        height: 50,
        width: '56%',
        borderColor: '#ccc',
        borderWidth: 1,
        borderRadius: 8,
        backgroundColor: '#fff',
    },
    dropdownContainer: {
        borderColor: '#ccc',
        borderWidth: 1,
        borderRadius: 8,
        backgroundColor: '#fff',
    },
    placeholder: {
        color: '#aaa',
        fontSize: 16,
    },
    selectedItem: {
        color: '#007BFF',
        fontWeight: 'bold',
    },
    arrowIcon: {
        width: 20,
        height: 20,
    },
});