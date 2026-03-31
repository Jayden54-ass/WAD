import {
  createDrawerNavigator,
  DrawerContentScrollView,
  DrawerItemList,
} from '@react-navigation/drawer';
import {NavigationContainer} from '@react-navigation/native';
import {
  ImageBackground,
  Text,
  View,
  Image,
  TouchableNativeFeedback,
  ToastAndroid,
  Alert,
} from 'react-native';
import WelcomeScreen from './WelcomeScreen';
import ProfileScreen from './ProfileScreen';
import Entypo from 'react-native-vector-icons/Entypo';
import AntDesign from 'react-native-vector-icons/AntDesign';
import FontAwesome5 from 'react-native-vector-icons/FontAwesome5';

export type RootDrawerParams = {
  Welcome: undefined;
  Profile: undefined;
};

const CustomDrawerComponent = (props:any) => {
  return (
    <View style={{backgroundColor: 'white', flex: 1}}>
      <View
        style={{
          height: '20%',
          backgroundColor: '#ef9d38',
          justifyContent: 'center',
          alignItems: 'center',
        }}>
        <Image
          style={{marginTop: 50, height: 100, width: 100, borderRadius: 20}}
          source={require('./profilePic.jpg')}
        />
        <Text>My Profile Picture</Text>
      </View>
      <DrawerContentScrollView>
        <DrawerItemList {...props} />
      </DrawerContentScrollView>
      <View style={{margin: 10}}>
        <TouchableNativeFeedback
          onPress={() => {
            ToastAndroid.show('Edited', ToastAndroid.SHORT);
          }}>
          <View
            style={{
              borderTopColor: 'black',
              height: 50,
              borderTopWidth: 1,
              flexDirection: 'row',
              alignItems: 'center',
            }}>
            <FontAwesome5 style={{margin: 5}} name="edit" />
            <Text style={{margin: 5}}>Edit</Text>
          </View>
        </TouchableNativeFeedback>
        <TouchableNativeFeedback
          onPress={() => {
            Alert.alert('Confirm Logout?', 'Lai Yen Lung', [
              {
                text: 'Yes',
                onPress: () => {
                    props.navigation.closeDrawer()
                    props.navigation.navigate('Welcome')
                  ToastAndroid.show('Logout Successful', ToastAndroid.LONG);
                },
              },
              {text: 'No', onPress: () => {}},
            ]);
          }}>
          <View
            style={{
              borderTopColor: 'black',
              height: 50,
              borderTopWidth: 0,
              flexDirection: 'row',
              alignItems: 'center',
            }}>
            <FontAwesome5 style={{margin: 5}} name="door-open" />
            <Text style={{margin: 5}}>LogOut</Text>
          </View>
        </TouchableNativeFeedback>
      </View>
    </View>
  );
};

const Drawer = createDrawerNavigator<RootDrawerParams>();
const App = () => {
  return (
    <NavigationContainer>
      <Drawer.Navigator
        drawerContent={props => <CustomDrawerComponent {...props} />}>
        <Drawer.Screen
          name="Welcome"
          component={WelcomeScreen}
          options={{
            drawerActiveBackgroundColor: 'pink',
            drawerIcon: ({focused}) => (
              <Entypo
                name={'home'}
                size={focused ? 20 : 10}
                color={focused ? '#8c188e' : '#000000'}
              />
            ),
            headerTitle: 'Welcome Home',
            headerTitleAlign: 'center',
            headerStyle: {backgroundColor: '#eb6464'},
            headerTitleStyle: {fontFamily: 'Anta-Regular'},
          }}
        />
        <Drawer.Screen
          name="Profile"
          component={ProfileScreen}
          options={{
            drawerActiveBackgroundColor: 'pink',
            drawerIcon: ({focused}) => (
              <AntDesign
                name={'profile'}
                size={focused ? 20 : 10}
                color={focused ? '#8c188e' : '#000000'}
              />
            ),
            headerTitle: 'My Profile',
            headerTitleAlign: 'center',
            headerStyle: {backgroundColor: '#eb6464'},
            headerTitleStyle: {fontFamily: 'Anta-Regular'},
          }}
        />
      </Drawer.Navigator>
    </NavigationContainer>
  );
};

export default App;
