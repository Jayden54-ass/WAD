import {
    createStackNavigator,
    StackNavigationProp,
} from '@react-navigation/stack';
import {NavigationContainer} from '@react-navigation/native';
import HomeScreen from './screens/HomeScreen';
import CreateScreen from './screens/CreateScreen';

const Stack = createStackNavigator();

const HeaderstyleOption = {
    headerShown: true,
};

const App = () => {
    return (
        <NavigationContainer>
            <Stack.Navigator>
                <Stack.Screen name="Home" component={HomeScreen} options={HeaderstyleOption}/>
                <Stack.Screen name="Create" component={CreateScreen} options={HeaderstyleOption}/>
            </Stack.Navigator>
        </NavigationContainer>
    );
};

export default App;