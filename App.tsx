
import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';
import CategoryScreen from './screens/CategoryScreen';
import MealsOverviewScreen from './screens/MealsOverviewScreen';
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { NavigationContainer } from "@react-navigation/native";
import MealDetailScreen from './screens/MealDetailScreen';
import { createDrawerNavigator } from "@react-navigation/drawer";
import FavoritesScreen from './screens/FavoritesScreen';
const Stack = createNativeStackNavigator();
//const Drawer = createDrawerNavigator();
//function DrawerNavigation() {
//  return(
//    <Drawer.Navigator>
//      <Drawer.Screen name="Categories" component={CategoryScreen} />
//      <Drawer.Screen name="Favorites" component={FavoritesScreen} />
//    </Drawer.Navigator>
//  )
//}






function Navigation() {

  return(
    
    <NavigationContainer>
      <Stack.Navigator>
        <Stack.Screen name="Categories" component={CategoryScreen} options={{ headerShown: false }} />
        <Stack.Screen name="MealsOverview" component={MealsOverviewScreen} />
        <Stack.Screen name="MealDetail" component={MealDetailScreen} />
      </Stack.Navigator>
    </NavigationContainer>
    
  )
}


export default function App() {
  return (
    <>
      <StatusBar style="auto" />
      <Navigation />
    </>
  );
}

const styles = StyleSheet.create({

});
