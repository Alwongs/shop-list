import { createStackNavigator } from '@react-navigation/stack';
import { useTranslation } from 'react-i18next';
import HomeScreen from '@screens/Home/HomeScreen';
import { StyleSheet, View, Text } from 'react-native';
import { commonColors } from '../styles/common';

export default function HomeStack() {
    const Stack = createStackNavigator();
    const { t } = useTranslation();
    return (
        <Stack.Navigator>
            <Stack.Screen 
                name={t('home')}
                component={HomeScreen} 
                options={{
                    headerShown: false,
                    // headerRight: () => (
                    //     <Text style={styles.info}>inf</Text>
                    // ),
                    // headerStyle: {
                    //     backgroundColor: commonColors.topPanel,
                    //     height: 44,
                    //     elevation: 4,                       
                    // },     
                    // headerTintColor: '#bbb',   
                    // headerTitleStyle: {
                    //     fontWeight: '400',
                    //     fontSize: 19,
                    //     fontFamily: 'System',
                    // },                                   
                }}               
            />
        </Stack.Navigator>
    );
}

const styles = StyleSheet.create({
    info: {
        paddingRight: 10,
        color: '#777'
    }
});