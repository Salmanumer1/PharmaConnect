import React from "react";
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  Image,
  TouchableOpacity,
  ScrollView,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import BottomNav from "./BottomNav"; // ✅ bottom navigation

export default function HomeScreen({ navigation }) {
  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        {/* Header with Logo and Menu */}
        <View style={styles.header}>
          <Ionicons name="menu" size={28} color="#000" />
          <Image
            source={require("./assets/logo.png")} // ✅ PharmaConnect logo
            style={styles.logo}
            resizeMode="contain"
          />
          <Ionicons name="notifications-outline" size={28} color="#000" />
        </View>

        {/* Search Bar */}
        <View style={styles.searchBar}>
          <Ionicons name="search" size={20} color="#777" />
          <TextInput placeholder="Search medicine" style={styles.searchInput} />
        </View>

        {/* Banner */}
        <View style={styles.banner}>
          <View style={{ flex: 1 }}>
            <Text style={styles.bannerText}>
              We Cure you
            </Text>
            <TouchableOpacity style={styles.bannerBtn}>
              <Text style={styles.bannerBtnText}>Trust PharmaConnect+</Text>
            </TouchableOpacity>
          </View>
          <Image
            source={require("./assets/logo.png")} // ✅ replace with your image
            style={styles.bannerImg}
          />
        </View>

        {/* Top Company Section */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Top Companies</Text>
          <Text style={styles.seeAll}>See All</Text>
        </View>
        <View style={styles.row}>
          <View style={styles.card}>
            <Ionicons name="medkit-outline" size={32} color={colors.primary} />
            <Text>Wendy</Text>
          </View>
          <View style={styles.card}>
            <Ionicons name="bandage-outline" size={32} color={colors.primary} />
            <Text>Camelia</Text>
          </View>
          <View style={styles.card}>
            <Ionicons name="fitness-outline" size={32} color={colors.primary} />
            <Text>Jordan</Text>
          </View>
        </View>
        {/* Top Products Section */}
       
{/* Top Products Section */}
<View style={styles.sectionHeader}>
  <Text style={styles.sectionTitle}>Top Products</Text>
  <Text style={styles.seeAll}>See All</Text>
</View>

<View style={styles.row}>
  {/* Card 1 */}
  <View style={styles.card}>
    <Image
      source={require("./assets/pan.png")}
      style={styles.productImage}
    />
    <Text style={styles.productName}>Panadol</Text>
    <Text style={styles.price}>₨ 50</Text>
  </View>

  {/* Card 2 */}
  <View style={styles.card}>
    <Image
      source={require("./assets/dis.webp")}
      style={styles.productImage}
    />
    <Text style={styles.productName}>Disprin</Text>
    <Text style={styles.price}>₨ 30</Text>
  </View>

  {/* Card 3 */}
  <View style={styles.card}>
    <Image
      source={require("./assets/ors.png")}
      style={styles.productImage}
    />
    <Text style={styles.productName}>ORS</Text>
    <Text style={styles.price}>₨ 80</Text>
  </View>
</View>

        

        {/* Top Pharmacies Section */}
<View style={styles.sectionHeader}>
  <Text style={styles.sectionTitle}>Top Pharmacies</Text>
  <Text style={styles.seeAll}>See All</Text>
</View>

<ScrollView
  horizontal={false}   // vertical scroll
  showsVerticalScrollIndicator={false}
  style={{ marginHorizontal: 16 }}
>
  {/* Pharmacy 1 */}
  <View style={styles.pharmacyCardFull}>
    <Image source={require("./assets/DWATSON.png")} style={styles.pharmacyImageFull} />
    <Text style={styles.pharmacyName}>D.Watson</Text>
    <Text style={styles.pharmacyLocation}>Blue Area, Islamabad</Text>
    <Text style={styles.pharmacyDistance}>Phone Number: +92 335 5129451</Text>
  </View>

  {/* Pharmacy 2 */}
  <View style={styles.pharmacyCardFull}>
    <Image source={require("./assets/green.png")} style={styles.pharmacyImageFull} />
    <Text style={styles.pharmacyName}>Green Pharmacy</Text>
    <Text style={styles.pharmacyLocation}>F-10 Markaz, Islamabad</Text>
    <Text style={styles.pharmacyDistance}>Phone Number: +92 334 9765129</Text>
  </View>

  {/* Pharmacy 3 */}
  <View style={styles.pharmacyCardFull}>
    <Image source={require("./assets/hanif.png")} style={styles.pharmacyImageFull} />
    <Text style={styles.pharmacyName}>Hanif Pharmacy</Text>
    <Text style={styles.pharmacyLocation}>G-9 Markaz, Islamabad</Text>
    <Text style={styles.pharmacyDistance}>Phone Number: +92 335 6765129</Text>
  </View>
</ScrollView>

      {/* ✅ Bottom Navigation */}
      <BottomNav navigation={navigation} />
      </ScrollView>
    </View>
    
  );
}

const colors = {
  primary: "#FF8e29", // ✅ your brand color
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F5F5F5",
  },
  scrollContent: {
    paddingHorizontal: 16,
    paddingBottom: 80, // leave space for bottom nav
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginVertical: 10,
  },
  logo: {
    width: 300,
    height: 100,
  },
  searchBar: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff",
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 8,
    marginVertical: 12,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  searchInput: {
    flex: 1,
    marginLeft: 8,
  },
  banner: {
    backgroundColor: colors.primary,
    borderRadius: 16,
    padding: 20,
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 20,
  },
  bannerText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
  },
  bannerBtn: {
    backgroundColor: "#fff",
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 20,
    marginTop: 10,
  },
  bannerBtnText: {
    color: colors.primary,
    fontWeight: "bold",
  },
  bannerImg: {
    width: 80,
    height: 80,
    marginLeft: 10,
  },
  sectionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 10,
    marginBottom: 10,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: "bold",
  },
  seeAll: {
    color: colors.primary,
    fontWeight: "600",
  },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  card: {
    alignItems: "center",
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 12,
    flex: 1,
    marginHorizontal: 4,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  productImage: {
  width: 50,
  height: 50,
  resizeMode: "contain",
  marginBottom: 8,
},
card: {
  backgroundColor: "#fff",
  borderRadius: 12,
  padding: 16,
  alignItems: "center",
  justifyContent: "center",
  width: "30%", // 3 cards in row
  shadowColor: "#000",
  shadowOpacity: 0.1,
  shadowRadius: 4,
  elevation: 3,
},
  pharmacyCardFull: {
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
    width: "100%", // full width
    alignItems: "center",
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  pharmacyImageFull: {
    width: "100%",
    height: 180,
    borderRadius: 12,
    resizeMode: "cover",
    marginBottom: 10,
  },
  pharmacyName: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#333",
  },
  pharmacyLocation: {
    fontSize: 14,
    color: "#666",
    marginTop: 2,
  },
  pharmacyDistance: {
    fontSize: 14,
    color: "#FF8E29",
    fontWeight: "600",
    marginTop: 4,
  },
});