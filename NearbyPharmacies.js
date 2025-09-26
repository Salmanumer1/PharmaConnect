// NearbyPharmacies.js
import React, { useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  Image,
  ScrollView,
  TextInput,
} from "react-native";


const pharmacies = [
 
  {
    id: 1,
    name: "D.Watson Pharmacy",
    location: "Abbottabad",
    phone: "+92 300 1234567",
    address: "Main Market Road, Abbottabad",
    image: require("./assets/DWATSON.png"),
  medicines: [
    { name: "Panadol", price: "Rs. 50" },
    { name: "Brufen", price: "Rs. 90" },
    { name: "Amoxicillin", price: "Rs. 120" },
  ],
    mapImage: require("./assets/map.jpg"),
  },
  {
    id: 2,
    name: "Hanif Pharmacy",
    location: "Islamabad",
    phone: "+92 333 9876543",
    address: "Blue Area, Islamabad",
    image: require("./assets/hanif.png"),
    medicines: [
    { name: "Panadol", price: "Rs. 50" },
    { name: "Brufen", price: "Rs. 90" },
    { name: "Amoxicillin", price: "Rs. 120" },
  ],
    mapImage: require("./assets/map.jpg"),
  },
  {
    id: 3,
    name: "Green Life Pharmacy",
    location: "Rawalpindi",
    phone: "+92 345 5555555",
    address: "Saddar Bazaar, Rawalpindi",
    image: require("./assets/green.png"),
    medicines: [
    { name: "Panadol", price: "Rs. 50" },
    { name: "Brufen", price: "Rs. 90" },
    { name: "Amoxicillin", price: "Rs. 120" },
  ],
    mapImage: require("./assets/map.jpg"),
  },
  {
    id: 4,
    name: "Marhaba Pharmacy",
    location: "Lahore",
    phone: "+92 301 1111111",
    address: "Model Town, Lahore",
    image: require("./assets/merhba.jpg"),
     medicines: [
    { name: "Panadol", price: "Rs. 50" },
    { name: "Brufen", price: "Rs. 90" },
    { name: "Amoxicillin", price: "Rs. 120" },
  ],
    mapImage: require("./assets/map.jpg"),
  },
  {
    id: 5,
    name: "Shaheen Pharmacy",
    location: "Islamabad",
    phone: "+92 302 2222222",
    address: "F-7 Markaz, Islamabad",
    image: require("./assets/shah.jpg"),
    medicines: [
    { name: "Panadol", price: "Rs. 50" },
    { name: "Brufen", price: "Rs. 90" },
    { name: "Amoxicillin", price: "Rs. 120" },
  ],
    mapImage: require("./assets/map.jpg"),
  },
  {
    id: 6,
    name: "Sehat Pharmacy",
    location: "Karachi",
    phone: "+92 303 3333333",
    address: "Clifton, Karachi",
    image: require("./assets/sehat.png"),
     medicines: [
    { name: "Panadol", price: "Rs. 50" },
    { name: "Brufen", price: "Rs. 90" },
    { name: "Amoxicillin", price: "Rs. 120" },
  ],
    mapImage: require("./assets/map.jpg"),
  },
];

export default function NearbyPharmacies() {

  const [selectedPharmacy, setSelectedPharmacy] = useState(null);
  const [search, setSearch] = useState("");

  // Filter pharmacies based on search input
  const filteredPharmacies = pharmacies.filter(
    (pharmacy) =>
      pharmacy.name.toLowerCase().includes(search.toLowerCase()) ||
      pharmacy.location.toLowerCase().includes(search.toLowerCase())
  );

  return (
    
    <View style={{ flex: 1, padding: 20, backgroundColor: "#fff" }}>
      {selectedPharmacy ? (
        // 📍 Detail Page
        <ScrollView>
          <TouchableOpacity
            onPress={() => setSelectedPharmacy(null)}
            style={{
              padding: 10,
              backgroundColor: "#ddd",
              marginBottom: 10,
              borderRadius: 8,
            }}
          >
            <Text>⬅ Back</Text>
          </TouchableOpacity>

          {/* Pharmacy Image */}
          <Image
            source={selectedPharmacy.image}
            style={{ width: "100%", height: 200, borderRadius: 10 }}
            resizeMode="cover"
          />

          {/* Pharmacy Info */}
          <Text style={{ fontSize: 24, fontWeight: "bold", marginTop: 10 }}>
            {selectedPharmacy.name}
          </Text>
          <Text style={{ fontSize: 16, marginVertical: 2 }}>
            📍 {selectedPharmacy.address}
          </Text>
          <Text style={{ fontSize: 16, marginVertical: 2 }}>
            📞 {selectedPharmacy.phone}
          </Text>

          {/* Static Map */}
          <Image
            source={selectedPharmacy.mapImage}
            style={{
              width: "100%",
              height: 200,
              borderRadius: 10,
              marginTop: 10,
            }}
            resizeMode="cover"
          />
<Text style={{ fontSize: 18, marginTop: 20, fontWeight: "bold" }}>
  Available Medicines:
</Text>

<ScrollView
  style={{ maxHeight: 100, marginTop: 40 }} // limit height so it scrolls
>
  {selectedPharmacy.medicines.map((item, index) => (
    <View
      key={index}
      style={{
        backgroundColor: "#f9f9f9",
        padding: 12,
        borderRadius: 10,
        marginBottom: 8,
      }}
    >
      <Image
                  source={require("./assets/logo.png")}   style={{
      width: 40,   // smaller size
      height: 40,
      borderRadius: 6,
      marginRight: 10,
    }}/>
      <Text style={{ fontSize: 16, fontWeight: "bold" }}>{item.name}</Text>
      <Text style={{ fontSize: 14, color: "gray" }}> {item.price}</Text>
    </View>
  ))}
</ScrollView>

  
  
          
        </ScrollView>
      ) : (
        // 📍 List of Pharmacies
        <ScrollView>
          {/* ✅ Logo */}
          <Image
            source={require("./assets/logo.png")}
            style={{
              width: 400,
              height: 100,
              alignSelf: "center",
              marginBottom: 15,
            }}
            resizeMode="contain"
          />

          {/* ✅ Search Bar */}
          <TextInput
            placeholder="Search pharmacies..."
            value={search}
            onChangeText={setSearch}
            style={{
              backgroundColor: "#f0f0f0",
              padding: 12,
              borderRadius: 10,
              marginBottom: 20,
            }}
          />

          {/* ✅ Pharmacy List */}
          {filteredPharmacies.map((pharmacy) => (
            <TouchableOpacity
              key={pharmacy.id}
              onPress={() => setSelectedPharmacy(pharmacy)}
              style={{
                width: "100%",
                padding: 20,
                backgroundColor: "#f5f5f5",
                marginBottom: 15,
                borderRadius: 12,
              }}
            >
              <Image
                source={pharmacy.image}
                style={{ width: "100%", height: 150, borderRadius: 8 }}
                resizeMode="cover"
              />
              <Text style={{ fontSize: 20, fontWeight: "bold", marginTop: 10 }}>
                {pharmacy.name}
              </Text>
              <Text style={{ fontSize: 14, color: "gray" }}>
                📍 {pharmacy.location}
              </Text>
              <Text style={{ fontSize: 14, color: "gray" }}>
                📞 {pharmacy.phone}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      )}
    </View>
  );
}
