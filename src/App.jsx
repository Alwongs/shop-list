import { StyleSheet,  TouchableOpacity, View, StatusBar } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { useTranslation } from 'react-i18next';
import { Ionicons } from '@expo/vector-icons';
import HomeStack from '@stacks/HomeStack';
import SettingsStack from '@stacks/SettingsStack';
import ProductsStack from '@stacks/ProductsStack';
import CustomToast from '@components/CustomToast';
import { ThemeProvider } from '@contexts/ThemeContext';
// import { StatusBar } from 'expo-status-bar';
import TestScreen from '@screens/TestScreen';
import { commonColors } from './styles/common';

export default function App() {
    const { t } = useTranslation();
    const Tab = createBottomTabNavigator();     

    return (
        <ThemeProvider>
            <NavigationContainer>
                            <StatusBar style="dark" />
                <Tab.Navigator
                    initialRouteName={"HomeTab"}
                    screenOptions={{
                        tabBarStyle: { backgroundColor: commonColors.tabPanel },
                        tabBarActiveTintColor: 'rgba(43, 198, 0, 1)',
                        tabBarInactiveTintColor: '#999',
                        // headerStyle: {
                        //     backgroundColor: 'yellow',
                        //     height: 44,
                        //     borderBottomColor: 'rgb(133, 133, 133)',
                        //     borderBottomWidth: 1,
                        //     elevation: 0,
                        // },
                    }}                
                >                   
                    <Tab.Screen
                        name="HomeTab"
                        component={HomeStack}
                        options={{
                            title: t('home'),
                            headerShown: false,
                            tabBarIcon: ({ color, size }) => (
                                <Ionicons name="home" size={size} color={color} />
                            ),                        
                        }}
                    />
                    <Tab.Screen
                        name="ProductsTab"
                        component={ProductsStack}
                        options={{
                            title: t('products'),
                            headerShown: false,
                            tabBarIcon: ({ color, size }) => (
                                <Ionicons name="fast-food" size={size} color={color} />
                            ),                        
                        }}
                    />                               
                    <Tab.Screen
                        name="SettingsTab"
                        component={SettingsStack}
                        options={{
                            title: t('settings'),
                            headerShown: false,
                            tabBarIcon: ({ color, size }) => (
                                <Ionicons name="settings" size={size} color={color} />
                            ),
                        }} 
                    />
                </Tab.Navigator>
                

            </NavigationContainer>
            
            <CustomToast />

        </ThemeProvider>   
    );
}

const styles = StyleSheet.create({
    successContainer: {
        backgroundColor: '#22c55e',
        padding: 12,
        borderRadius: 8,
        marginHorizontal: 12,
        shadowColor: '#000',
        shadowOpacity: 0.15,
        shadowRadius: 8,
        elevation: 6
    },
    customContainer: {
        backgroundColor: '#111827',
        padding: 14,
        borderRadius: 10,
        flexDirection: 'row',
        alignItems: 'center'
    },
    title: { color: '#fff', fontWeight: '700' },
    message: { color: '#f3f4f6', marginTop: 4 }
});
