import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  SafeAreaView,
  ScrollView,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import colors from "../styles/colors";

export default function FilterScreen({ navigation }) {
  // State quản lý danh sách đã chọn
  const [selectedCategories, setSelectedCategories] = useState(["Eggs"]);
  const [selectedBrands, setSelectedBrands] = useState(["Cocola"]);

  // Dữ liệu mẫu
  const categories = ["Eggs", "Noodles & Pasta", "Chips & Crisps", "Fast Food"];
  const brands = ["Individual Collection", "Cocola", "Ifad", "Kazi Farmas"];

  // Hàm xử lý chọn/bỏ chọn
  const toggleSelect = (item, selectedList, setList) => {
    if (selectedList.includes(item)) {
      setList(selectedList.filter((i) => i !== item));
    } else {
      setList([...selectedList, item]);
    }
  };

  const CheckBox = ({ isSelected, label, onPress }) => (
    <TouchableOpacity style={styles.filterItem} onPress={onPress} activeOpacity={0.7}>
      <View style={[styles.checkbox, isSelected && styles.checkboxSelected]}>
        {isSelected && <Ionicons name="checkmark" size={16} color="white" />}
      </View>
      <Text style={[styles.filterLabel, isSelected && styles.filterLabelSelected]}>
        {label}
      </Text>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="close" size={28} color="black" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Filters</Text>
        <View style={{ width: 28 }} /> 
      </View>

      <ScrollView style={styles.content}>
        <View style={styles.filterBox}>
          {/* Section Categories */}
          <Text style={styles.sectionTitle}>Categories</Text>
          {categories.map((item) => (
            <CheckBox
              key={item}
              label={item}
              isSelected={selectedCategories.includes(item)}
              onPress={() => toggleSelect(item, selectedCategories, setSelectedCategories)}
            />
          ))}

          {/* Section Brand */}
          <Text style={[styles.sectionTitle, { marginTop: 30 }]}>Brand</Text>
          {brands.map((item) => (
            <CheckBox
              key={item}
              label={item}
              isSelected={selectedBrands.includes(item)}
              onPress={() => toggleSelect(item, selectedBrands, setSelectedBrands)}
            />
          ))}
        </View>
      </ScrollView>

      {/* Button Apply */}
      <View style={styles.footer}>
        <TouchableOpacity 
          style={styles.applyButton}
          onPress={() => navigation.goBack()}
        >
          <Text style={styles.applyButtonText}>Apply Filter</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff" },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 20,
    paddingVertical: 15,
  },
  headerTitle: { fontSize: 20, fontWeight: "bold" },
  content: { flex: 1 },
  filterBox: {
    backgroundColor: "#F2F3F2",
    marginHorizontal: 20,
    borderRadius: 30,
    padding: 25,
    minHeight: 500,
  },
  sectionTitle: { fontSize: 24, fontWeight: "bold", marginBottom: 20 },
  filterItem: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 15,
  },
  checkbox: {
    width: 24,
    height: 24,
    borderRadius: 8,
    borderWidth: 1.5,
    borderColor: "#B1B1B1",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 15,
  },
  checkboxSelected: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },
  filterLabel: { fontSize: 16, color: "#181725" },
  filterLabelSelected: { color: colors.primary },
  footer: { padding: 20 },
  applyButton: {
    backgroundColor: colors.primary,
    borderRadius: 19,
    height: 67,
    justifyContent: "center",
    alignItems: "center",
  },
  applyButtonText: { color: "#fff", fontSize: 18, fontWeight: "600" },
});