import { useContext } from 'react';
import { ThemeContext } from '@contexts/ThemeContext'; 

const colors = {
    light: {
        common: { bgScreen: '#eee', text: '#000' },
        found: {
            background: '#eeeeee',
            itemBgColorActive: 'rgba(24, 102, 153, 0.9)',
            itemBgColor: 'rgba(24, 102, 153, 0.4)',
            text: '#000',
            primary: '#007AFF',
            border: '#ccc',
            foundBg: '#fff'
        },
        shop: {
            bgActive: 'rgba(24, 102, 153, 0.9)',
            bg: 'rgba(24, 102, 153, 0.4)',
            text: '#eee',
            iconActive: 'rgba(255, 0, 0, 0.9)',
            iconDisable: 'rgba(0, 152, 0, 0.69)',

            primary: '#007AFF',
            border: '#ccc',
            foundBg: '#fff'
        },
        products: {
            background: '#eeeeee',
            itemBgColorActive: 'rgba(24, 102, 153, 0.9)',
            itemBgColor: 'rgba(24, 102, 153, 0.4)',
            text: '#000',
            primary: '#007AFF',
            border: '#ccc',
            foundBg: '#fff'
        },
        settings: {
            
        }

    },
    dark: {
        common: { bgScreen: '#35515bff', text: '#000' },
        found: {
            background: '#eeeeee',
            itemBgColorActive: 'rgba(24, 102, 153, 0.9)',
            itemBgColor: 'rgba(24, 102, 153, 0.4)',
            text: '#000',
            primary: '#007AFF',
            border: '#ccc',
            foundBg: '#fff'
        },
        shop: {
            bgActive: 'rgba(65, 118, 183, 0.5)',
            bg: 'rgba(255, 255, 255, 0.1)',
            textActive: '#eee',
            text: '#777',
            bgIconColorActive: 'rgba(255, 255, 255, 0.8)',
            bgIconColorDisable: 'rgba(255, 255, 255, 0.2)',
            iconActive: 'rgba(255, 0, 0, 0.9)',
            iconDisable: 'rgba(0, 80, 0, 0.4)',

            primary: '#007AFF',
            border: '#ccc',
            foundBg: '#fff'
        },
        products: {
            background: '#eeeeee',
            itemBgColorActive: 'rgba(24, 102, 153, 0.9)',
            itemBgColor: 'rgba(24, 102, 153, 0.4)',
            text: '#000',
            primary: '#007AFF',
            border: '#ccc',
            foundBg: '#fff'
        },
        settings: {
            
        }
    },
};

export const useThemeColors = () => {
    const { isDark } = useContext(ThemeContext);
    return isDark ? colors.dark : colors.light;
};
