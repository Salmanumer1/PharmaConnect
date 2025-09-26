import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
  ScrollView,
} from "react-native";

export default function PrescriptionPage() {
  const [selectedSymptoms, setSelectedSymptoms] = useState([]);
  const [result, setResult] = useState(null);
  const [selectedMedicine, setSelectedMedicine] = useState(null);

  // Example Symptoms
  const symptoms = [
    "Headache",
    "Fever",
    "Cough",
    "Flu",
    "Body Pain",
    "Fatigue",
    "Cold",
    "Allergy",
    "Nausea",
    "Vomiting",
  ];

  // Example Medicines Data with Pharmacies
  const medicinesData = {
    Panadol: [
      { pharmacy: "City Pharmacy", price: "₨ 50", phone: "0345-1234567" },
      { pharmacy: "Shaheen Pharmacy", price: "₨ 55", phone: "0345-7654321" },
    ],
    Brufen: [
      { pharmacy: "Sehat Pharmacy", price: "₨ 90", phone: "0312-8888888" },
    ],
    Amoxicillin: [
      { pharmacy: "Marhaba Pharmacy", price: "₨ 120", phone: "0300-4444444" },
    ],
    "Cough Syrup": [
      { pharmacy: "Health Plus", price: "₨ 150", phone: "0315-2222222" },
    ],
    Cetirizine: [
      { pharmacy: "Life Care", price: "₨ 70", phone: "0321-9999999" },
    ],
    Loratadine: [
      { pharmacy: "Abbott Pharmacy", price: "₨ 85", phone: "0333-7777777" },
    ],
    Multivitamins: [
      { pharmacy: "Shaheen Pharmacy", price: "₨ 250", phone: "0345-5555555" },
    ],
  };

  // Illness prediction
  const predictIllness = () => {
    setSelectedMedicine(null); // reset if re-predicting
    if (selectedSymptoms.includes("Headache") && selectedSymptoms.includes("Fever")) {
      setResult({
        illness: "Migraine or Viral Infection",
        medicines: ["Panadol", "Brufen"],
      });
    } else if (selectedSymptoms.includes("Cough") && selectedSymptoms.includes("Flu")) {
      setResult({
        illness: "Seasonal Flu",
        medicines: ["Cough Syrup"],
      });
    } else if (selectedSymptoms.includes("Allergy")) {
      setResult({
        illness: "Allergic Reaction",
        medicines: ["Cetirizine", "Loratadine"],
      });
    } else {
      setResult({
        illness: "General Weakness",
        medicines: ["Multivitamins"],
      });
    }
  };

  // Toggle symptom
  const toggleSymptom = (symptom) => {
    setSelectedSymptoms((prev) =>
      prev.includes(symptom)
        ? prev.filter((s) => s !== symptom)
        : [...prev, symptom]
    );
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      {/* Logo */}
      <Image
        source={require("./assets/logo.png")}
        style={styles.logo}
        resizeMode="contain"
      />

      {/* Symptoms Buttons */}
      <Text style={styles.heading}>Select Your Symptoms:</Text>
      <View style={styles.symptomGrid}>
        {symptoms.map((symptom, index) => (
          <TouchableOpacity
            key={index}
            style={[
              styles.symptomButton,
              selectedSymptoms.includes(symptom) && styles.selectedButton,
            ]}
            onPress={() => toggleSymptom(symptom)}
          >
            <Text
              style={[
                styles.symptomText,
                selectedSymptoms.includes(symptom) && styles.selectedText,
              ]}
            >
              {symptom}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Predict Button */}
      <TouchableOpacity style={styles.predictButton} onPress={predictIllness}>
        <Text style={styles.predictText}>Predict Illness</Text>
      </TouchableOpacity>

      {/* Result Section */}
      {result && (
        <View style={styles.resultBox}>
          <Text style={styles.resultTitle}>🩺 Predicted Illness:</Text>
          <Text style={styles.resultText}>{result.illness}</Text>

          <Text style={styles.resultTitle}>💊 Suggested Medicines:</Text>
          {result.medicines.map((med, idx) => (
            <TouchableOpacity
              key={idx}
              style={styles.medicineButton}
              onPress={() => setSelectedMedicine(med)}
            >
              <Text style={styles.medicineText}>{med}</Text>
            </TouchableOpacity>
          ))}
        </View>
      )}

      {/* Medicine Detail Section */}
      {selectedMedicine && (
        <View style={styles.medicineDetailBox}>
          <Text style={styles.resultTitle}>📦 {selectedMedicine} Details:</Text>
          {medicinesData[selectedMedicine] ? (
            medicinesData[selectedMedicine].map((pharm, index) => (
              <View key={index} style={styles.pharmacyCard}>
                <Text style={styles.resultText}>🏥 {pharm.pharmacy}</Text>
                <Text style={styles.resultText}>💰 {pharm.price}</Text>
                <Text style={styles.resultText}>📞 {pharm.phone}</Text>
              </View>
            ))
          ) : (
            <Text style={styles.resultText}>No pharmacy data available.</Text>
          )}
        </View>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    backgroundColor: "#F5F5F5",
    flexGrow: 1,
    alignItems: "center",
  },
  logo: {
    width: 400,
    height: 100,
    marginBottom: 20,
  },
  heading: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 15,
    alignSelf: "flex-start",
  },
  symptomGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "center",
    marginBottom: 20,
  },
  symptomButton: {
    backgroundColor: "#fff",
    borderWidth: 1,
    borderColor: "#0d47a1",
    paddingVertical: 10,
    paddingHorizontal: 15,
    borderRadius: 8,
    margin: 5,
  },
  selectedButton: {
    backgroundColor: "#0d47a1",
  },
  symptomText: {
    fontSize: 14,
    color: "#0d47a1",
    fontWeight: "500",
  },
  selectedText: {
    color: "#fff",
  },
  predictButton: {
    backgroundColor: "#ff8e29",
    padding: 15,
    borderRadius: 8,
    marginBottom: 20,
    width: "100%",
    alignItems: "center",
  },
  predictText: {
    fontSize: 16,
    color: "#fff",
    fontWeight: "bold",
  },
  resultBox: {
    backgroundColor: "#fff",
    borderRadius: 10,
    padding: 15,
    width: "100%",
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 5,
    elevation: 3,
    marginBottom: 20,
  },
  resultTitle: {
    fontSize: 16,
    fontWeight: "bold",
    marginTop: 10,
  },
  resultText: {
    fontSize: 14,
    marginVertical: 3,
  },
  medicineButton: {
    backgroundColor: "#f0f0f0",
    padding: 10,
    borderRadius: 8,
    marginTop: 8,
  },
  medicineText: {
    fontSize: 14,
    fontWeight: "bold",
    color: "#0d47a1",
  },
  medicineDetailBox: {
    backgroundColor: "#fff",
    borderRadius: 10,
    padding: 15,
    width: "100%",
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 5,
    elevation: 3,
  },
  pharmacyCard: {
    backgroundColor: "#f9f9f9",
    borderRadius: 8,
    padding: 10,
    marginTop: 8,
  },
});
