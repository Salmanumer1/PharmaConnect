import React, { useState } from "react";
import { View, TouchableOpacity, StyleSheet } from "react-native";
import Ionicons from "react-native-vector-icons/Ionicons";
import { useNavigation } from "@react-navigation/native";

export default function BottomNav() {
  const navigation = useNavigation();
  const [active, setActive] = useState("Home"); // default active

  const handlePress = (screen) => {
    setActive(screen);
    navigation.navigate(screen);
  };

  return (
    <View style={styles.container}>
      <TouchableOpacity onPress={() => handlePress("Home")}>
        <Ionicons
          name="home"
          size={26}
          color={active === "Home" ? "#212121" : "#0d47a1"}
        />
      </TouchableOpacity>

      <TouchableOpacity onPress={() => handlePress("NearbyPharmacies")}>
        <Ionicons
          name="location"
          size={26}
          color={active === "NearbyPharmacies" ? "#212121" : "#0d47a1"}
        />
      </TouchableOpacity>

      <TouchableOpacity
        style={[styles.searchButton, active === "SearchMedicine" && { backgroundColor: "#212121" }]}
        onPress={() => handlePress("SearchMedicine")}
      >
        <Ionicons name="search" size={28} color="#fff" />
      </TouchableOpacity>

      <TouchableOpacity onPress={() => handlePress("Prescriptions")}>
        <Ionicons
          name="medkit"
          size={26}
          color={active === "Prescriptions" ? "#212121" : "#0d47a1"}
        />
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-around",
    paddingVertical: 12,
    borderTopWidth: 1,
    borderTopColor: "#0d47a1",
    backgroundColor: "#fff",
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
  },
  searchButton: {
    backgroundColor: "#ff8e29",
    borderRadius: 40,
    padding: 12,
    elevation: 5,
    shadowColor: "#000",
    shadowOpacity: 0.2,
    shadowRadius: 4,
    marginBottom: 10,
  },
});
