import React, { createContext, useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

export const ThemeContext = createContext();

// export const ThemeProvider = ({ children }) => {
//     const [isDark, setIsDark] = useState(false);
//     const [isThemeLoaded, setIsThemeLoaded] = useState(false); // Добавляем флаг загрузки

//     useEffect(() => {
//         let isMounted = true;

//         (async () => {
//             try {
//                 const saved = await AsyncStorage.getItem('isDark');
//                 if (saved !== null) {
//                     const parsed = JSON.parse(saved);
//                     if (isMounted && typeof parsed === 'boolean') {
//                         setIsDark(parsed);
//                     }
//                 }
//             } catch (e) {
//                 console.error('Failed to load theme:', e);
//             } finally {
//                 if (isMounted) {
//                     setIsThemeLoaded(true); // Устанавливаем флаг, что загрузка завершена
//                 }
//             }
//         })();

//         return () => { isMounted = false; };
//     }, []);

//     const toggleTheme = async () => {
//         try {
//             const newTheme = !isDark;
//             await AsyncStorage.setItem('isDark', JSON.stringify(newTheme));
//             setIsDark(newTheme);
//         } catch (e) {
//             console.error('Failed to save theme:', e);
//         }
//     };

//     return (
//         <ThemeContext.Provider value={{ isDark, toggleTheme, isThemeLoaded }}>
//             {children}
//         </ThemeContext.Provider>
//     );
// };

export const ThemeProvider = ({ children }) => {
    const [isDark, setIsDark] = useState(false);

    useEffect(() => {
        (async () => {
            try {
                const saved = await AsyncStorage.getItem('isDark');
                if (saved !== null) setIsDark(JSON.parse(saved));
            } catch (e) {
                console.log(e);
            }
        })();
    }, []);

    const toggleTheme = async () => {
        try {
            await AsyncStorage.setItem('isDark', JSON.stringify(!isDark));
            setIsDark(!isDark);
        } catch (e) {
            console.log(e);
        }
    };

    return (
        <ThemeContext.Provider value={{ isDark, toggleTheme }}>
            {children}
        </ThemeContext.Provider>
    );
};
