import { Ionicons } from "@expo/vector-icons";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import HomeScreen from "../screens/HomeScreen";
import SearchScreen from "../screens/SearchScreen";
import FavoriteScreen from "../screens/FavoriteScreen";


const Tab = createBottomTabNavigator();

export default function TabNavigation() {
  return (
    <Tab.Navigator 
    screenOptions={({
      tabBarActiveTintColor:"#4A5D23",
      tabBarInactiveTintColor: "#999",
    })}
    >

      <Tab.Screen 
      name="Home"
      component={HomeScreen}
      options={{
        tabBarIcon: ({ color, size }) => (
          <Ionicons
          name="home-outline"
          size={size}
          color={color}/>
        )
      }}
      />
         <Tab.Screen
         name="Pesquisa"
         component={SearchScreen}
         options={{
          tabBarIcon: ({ color, size }) => (
            <Ionicons
            name="search-outline"
            size={size}
            color={color}/>
          ),
         }}
           />

        <Tab.Screen name="Favoritos" component={FavoriteScreen} 
                 options={{
          tabBarIcon: ({ color, size }) => (
            <Ionicons
            name="heart-outline"
            size={size}
            color={color}/>
          ),
         }}
        
        />

         <Tab.Screen
         name="Perfil"
         component={SearchScreen}
         options={{
          tabBarIcon: ({ color, size }) => (
            <Ionicons
            name="person-outline"
            size={size}
            color={color}/>
          ),
         }}
           />
    </Tab.Navigator>
  );
}