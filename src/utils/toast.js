import Toast from 'react-native-toast-message';

export const showToast = {
    // Успешное уведомление
    success: (message, description = '') => {
        Toast.show({
            type: 'success',
            text1: message,
            text2: description,
            visibilityTime: 10000,
            position: 'top',
        });
    },

    // Ошибка
    error: (message, description = '') => {
        Toast.show({
            type: 'error',
            text1: message,
            text2: description,
            position: 'top',
        });
    },

    // Информационное
    info: (message, description = '') => {
        Toast.show({
            type: 'info',
            text1: message,
            text2: description,
            position: 'top',
        });
    },

    // Кастомное
    custom: (message, description = '', icon = '⭐') => {
        Toast.show({
            type: 'custom',
            text1: message,
            text2: description,
            position: 'top',
            props: { icon }
        });
    }
};