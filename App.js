// App.js
import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createStackNavigator } from "@react-navigation/stack";

// ✅ Import Screens
import HomeScreen from "./HomeScreen";
import SearchMedicine from "./SearchMedicine"; // ✅ fixed naming
import NearbyPharmacies from "./NearbyPharmacies";
import Prescriptions from "./Prescriptions";
import Profile from "./Profile";

// ✅ Import BottomNav
import BottomNav from "./BottomNav";

const Stack = createStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        {/* Main Screens */}
        <Stack.Screen name="Home" component={HomeScreen} />
        <Stack.Screen name="SearchMedicine" component={SearchMedicine} /> 
        <Stack.Screen name="NearbyPharmacies" component={NearbyPharmacies} />
        <Stack.Screen name="Prescriptions" component={Prescriptions} />
        <Stack.Screen name="Profile" component={Profile} />
      </Stack.Navigator>

      {/* ✅ Global Bottom Navigation */}
      <BottomNav />
    </NavigationContainer>
  );
}
