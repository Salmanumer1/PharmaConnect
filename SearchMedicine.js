import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  FlatList,
  TouchableOpacity,
  Image,
  Modal,
  ScrollView,
} from "react-native";

export default function MedicineSearch() {
  const [search, setSearch] = useState("");
  const [selectedType, setSelectedType] = useState("generic");
  const [filterVisible, setFilterVisible] = useState(false);
  const [selectedMedicine, setSelectedMedicine] = useState(null);

  const medicines = [
    {
      id: "1",
      name: "Panadol",
      type: "brand",
      price: "₨ 50",
      pharmacy: "Hanif",
      location: "Abbottabad",
      phone: "0345-1234567",
      distance: "2.3 km",
      image: require("./assets/logo.png"),
      pharmacyImage: require("./assets/hanif.png"),
    },
    {
      id: "2",
      name: "Paracetamol",
      type: "generic",
      price: "₨ 30",
      pharmacy: "Green",
      location: "Islamabad",
      phone: "0312-9876543",
      distance: "5.7 km",
      image: require("./assets/logo.png"),
      pharmacyImage: require("./assets/green.png"),
    },
    {
      id: "3",
      name: "Brufen",
      type: "brand",
      price: "₨ 120",
      pharmacy: "Dwatson",
      location: "Rawalpindi",
      phone: "0333-4567890",
      distance: "3.9 km",
      image: require("./assets/logo.png"),
      pharmacyImage: require("./assets/DWATSON.png"),
    },
  ];

  // Filter medicines by search + type
  const filteredMedicines = medicines.filter((item) => {
    const matchesSearch = item.name.toLowerCase().includes(search.toLowerCase());
    const matchesType = item.type === selectedType;
    return matchesSearch && matchesType;
  });

  // 🔹 Render Medicine Detail Page
  if (selectedMedicine) {
    return (
      <ScrollView style={styles.detailContainer}>
        <TouchableOpacity
          onPress={() => setSelectedMedicine(null)}
          style={styles.backButton}
        >
          <Text>⬅ Back</Text>
        </TouchableOpacity>

        {/* Pharmacy Image */}
        <Image
          source={selectedMedicine.pharmacyImage}
          style={styles.detailImage}
          resizeMode="cover"
        />

        {/* Medicine Name + Price */}
        <Text style={styles.detailTitle}>{selectedMedicine.name}</Text>
        <Text style={styles.detailPrice}>💰 {selectedMedicine.price}</Text>

        {/* Pharmacy Info */}
        <View style={styles.infoBox}>
          <Text style={styles.infoText}>
             Pharmacy: {selectedMedicine.pharmacy}
          </Text>
          <Text style={styles.infoText}>
             Location: {selectedMedicine.location}
          </Text>
          <Text style={styles.infoText}>
             Contact: {selectedMedicine.phone}
          </Text>
          <Text style={styles.infoText}>
             Distance: {selectedMedicine.distance}
          </Text>
        </View>
      </ScrollView>
    );
  }

  // 🔹 Medicine Search Page
  return (
    <View style={styles.container}>
      <Image
        source={require("./assets/logo.png")}
        style={styles.logo}
        resizeMode="contain"
      />

      {/* Search Bar + Filter */}
      <View style={styles.searchRow}>
        <TextInput
          style={styles.searchBar}
          placeholder="Search medicine..."
          value={search}
          onChangeText={setSearch}
        />
        <TouchableOpacity
          style={styles.filterButton}
          onPress={() => setFilterVisible(true)}
        >
          <Text style={styles.filterText}>⚙</Text>
        </TouchableOpacity>
      </View>

      {/* Radio Buttons */}
      <View style={styles.radioContainer}>
        <TouchableOpacity
          style={styles.radioOption}
          onPress={() => setSelectedType("generic")}
        >
          <View
            style={[
              styles.radioCircle,
              selectedType === "generic" && styles.radioSelected,
            ]}
          />
          <Text style={styles.radioLabel}>Generic</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.radioOption}
          onPress={() => setSelectedType("brand")}
        >
          <View
            style={[
              styles.radioCircle,
              selectedType === "brand" && styles.radioSelected,
            ]}
          />
          <Text style={styles.radioLabel}>Brand</Text>
        </TouchableOpacity>
      </View>

      {/* Results */}
      <FlatList
        data={filteredMedicines}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <TouchableOpacity onPress={() => setSelectedMedicine(item)}>
            <View style={styles.card}>
              <Image source={item.image} style={styles.cardImage} />
              <View style={styles.cardContent}>
                <Text style={styles.cardTitle}>Name: {item.name}</Text>
                <Text style={styles.cardText}>Price: {item.price}</Text>
                <Text style={styles.cardText}>Pharmacy: {item.pharmacy}</Text>
                <Text style={styles.cardText}>Location: {item.location}</Text>
              </View>
            </View>
          </TouchableOpacity>
        )}
      />

      {/* Filter Modal */}
      <Modal
        visible={filterVisible}
        transparent={true}
        animationType="slide"
        onRequestClose={() => setFilterVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalBox}>
            <Text style={styles.modalTitle}>Filter Options</Text>

            <TouchableOpacity
              style={styles.modalOption}
              onPress={() => {
                console.log("Filter by Price");
                setFilterVisible(false);
              }}
            >
              <Text style={styles.modalText}>Filter by Price</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.modalOption}
              onPress={() => {
                console.log("Filter by Location");
                setFilterVisible(false);
              }}
            >
              <Text style={styles.modalText}>Filter by Location</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.closeButton}
              onPress={() => setFilterVisible(false)}
            >
              <Text style={styles.closeText}>Close</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#F5F5F5", padding: 15 },
  logo: {
    width: 400,
    height: 100,
    alignSelf: "center",
    marginBottom: 15,
  },
  searchRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 15,
  },
  searchBar: {
    flex: 1,
    backgroundColor: "#fff",
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
    borderWidth: 1,
    borderColor: "#ddd",
  },
  filterButton: {
    marginLeft: 10,
    backgroundColor: "#FF8E29",
    borderRadius: 8,
    paddingVertical: 10,
    paddingHorizontal: 12,
  },
  filterText: { color: "#fff", fontSize: 16, fontWeight: "bold" },

  radioContainer: {
    flexDirection: "row",
    marginBottom: 15,
    justifyContent: "center",
  },
  radioOption: { flexDirection: "row", alignItems: "center", marginHorizontal: 15 },
  radioCircle: {
    height: 18,
    width: 18,
    borderRadius: 9,
    borderWidth: 2,
    borderColor: "#FF8E29",
    marginRight: 8,
  },
  radioSelected: { backgroundColor: "#FF8E29" },
  radioLabel: { fontSize: 16 },

  card: {
    flexDirection: "row",
    backgroundColor: "#fff",
    padding: 15,
    borderRadius: 10,
    marginBottom: 10,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 5,
    elevation: 3,
  },
  cardImage: { width: 60, height: 60, borderRadius: 8, marginRight: 12 },
  cardContent: { flex: 1 },
  cardTitle: { fontSize: 18, fontWeight: "bold", marginBottom: 5 },
  cardText: { fontSize: 14, color: "#555" },

  detailContainer: { flex: 1, padding: 15, backgroundColor: "#fff" },
  backButton: {
    padding: 10,
    backgroundColor: "#ddd",
    marginBottom: 10,
    borderRadius: 8,
  },
  detailImage: {
    width: "100%",
    height: 200,
    borderRadius: 10,
    marginBottom: 15,
  },
  detailTitle: { fontSize: 24, fontWeight: "bold", marginTop: 10 },
  detailPrice: { fontSize: 18, color: "green", marginVertical: 5 },
  infoBox: {
    marginTop: 15,
    backgroundColor: "#f9f9f9",
    padding: 15,
    borderRadius: 10,
  },
  infoText: { fontSize: 16, marginVertical: 3 },

  modalOverlay: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "rgba(0,0,0,0.5)",
  },
  modalBox: {
    width: "80%",
    backgroundColor: "#fff",
    borderRadius: 10,
    padding: 20,
    alignItems: "center",
  },
  modalTitle: { fontSize: 18, fontWeight: "bold", marginBottom: 20 },
  modalOption: {
    width: "100%",
    padding: 12,
    borderRadius: 6,
    backgroundColor: "#f5f5f5",
    marginBottom: 10,
  },
  modalText: { fontSize: 16, textAlign: "center" },
  closeButton: {
    marginTop: 10,
    padding: 10,
    backgroundColor: "#FF8E29",
    borderRadius: 6,
  },
  closeText: { color: "#fff", fontWeight: "bold" },
});
