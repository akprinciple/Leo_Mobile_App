import { Ionicons } from '@expo/vector-icons';
import { Tabs } from "expo-router";
 const TabLayout = () => {
   return (
     <Tabs
     screenOptions={{ headerTitleAlign: "center", 
        headerStyle: { backgroundColor: "#f4511e" }, headerTintColor: "#fff", headerTitleStyle: { fontWeight: "bold" }, 
        tabBarActiveTintColor: "#f4511e",
        tabBarInactiveTintColor: "#000",
        }}>

        <Tabs.Screen name="index" options={{ headerShown: false, title: "Home", 
            tabBarIcon: ({ color, size }) => <Ionicons name="home" size={size} color={color} /> }} />
        <Tabs.Screen name="about" options={{ title: "About", 
            tabBarIcon: ({ color, size }) => <Ionicons name="information-circle" size={size} color={color} /> }} />
        <Tabs.Screen name="users" options={{ title: "Users", 
            tabBarIcon: ({ color, size }) => <Ionicons name="people" size={size} color={color} /> }} />
        <Tabs.Screen name="analysis" options={{ title: "Analysis", 
            tabBarIcon: ({ color, size }) => <Ionicons name="bar-chart" size={size} color={color} /> }} />
     </Tabs>
   )
 }
 
 export default TabLayout