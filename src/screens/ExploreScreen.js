import React, { useState } from "react";
import { 
  View, Text, StyleSheet, TextInput, FlatList, 
  Image, TouchableOpacity, SafeAreaView 
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import colors from "../styles/colors";
import { useCart } from "../context/CartContext"; // 1. Import hook giỏ hàng

// Import tất cả data từ file data.js
import { 
  exclusiveOffers, 
  bestSelling, 
  groceries, 
  beverages, 
  PRODUCTS 
} from "../data/data";

// Gộp tất cả sản phẩm thành một mảng duy nhất để search
const ALL_PRODUCTS = [
  ...exclusiveOffers, 
  ...bestSelling, 
  ...groceries, 
  ...beverages, 
  ...PRODUCTS
];

export default function ExploreScreen({ navigation }) {
  const [searchText, setSearchText] = useState("");
  const [filteredData, setFilteredData] = useState(ALL_PRODUCTS);
  
  // 2. Lấy hàm thêm vào giỏ hàng từ Context
  const { addToCart } = useCart();

  // Hàm xử lý logic tìm kiếm
  const handleSearch = (text) => {
    setSearchText(text);
    if (text.trim() === "") {
      setFilteredData(ALL_PRODUCTS);
    } else {
      const query = text.toLowerCase();
      const filtered = ALL_PRODUCTS.filter(item => 
        item.name.toLowerCase().includes(query)
      );
      setFilteredData(filtered);
    }
  };

  const renderProduct = ({ item }) => (
    <TouchableOpacity 
      style={styles.card}
      onPress={() => navigation.navigate("ProductDetail", { product: item })}
    >
      <Image source={item.image} style={styles.cardImage} resizeMode="contain" />
      <Text style={styles.cardName} numberOfLines={1}>{item.name}</Text>
      <Text style={styles.cardSubtitle}>{item.subtitle}</Text>
      <View style={styles.cardBottom}>
        <Text style={styles.cardPrice}>${item.price.toFixed(2)}</Text>
        
        {/* 3. Thêm sự kiện onPress để bỏ hàng vào giỏ */}
        <TouchableOpacity 
          style={styles.plusBtn}
          onPress={() => addToCart(item)}
        >
          <Ionicons name="add" size={24} color="white" />
        </TouchableOpacity>
      </View>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.searchHeader}>
        <View style={styles.searchBar}>
          <Ionicons name="search" size={20} color="#181725" />
          <TextInput
            placeholder="Search Store"
            style={styles.input}
            value={searchText}
            onChangeText={handleSearch}
          />
          {searchText.length > 0 && (
            <TouchableOpacity onPress={() => handleSearch("")}>
              <Ionicons name="close-circle" size={18} color="#999" />
            </TouchableOpacity>
          )}
        </View>
        
        {/* Nút lọc chuyển sang màn hình Filter */}
        <TouchableOpacity 
          style={styles.filterBtn}
          onPress={() => navigation.navigate("Filter")}
        >
          <Ionicons name="options-outline" size={22} color="#181725" />
        </TouchableOpacity>
      </View>

      <FlatList
        data={filteredData}
        renderItem={renderProduct}
        keyExtractor={(item, index) => item.id + index}
        numColumns={2}
        columnWrapperStyle={styles.row}
        contentContainerStyle={styles.list}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <View style={styles.emptyView}>
            <Ionicons name="search-outline" size={80} color="#E2E2E2" />
            <Text style={styles.emptyText}>Oops! No products found.</Text>
          </View>
        }
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff" },
  searchHeader: { 
    flexDirection: "row", 
    alignItems: "center", 
    paddingHorizontal: 20, 
    paddingVertical: 15,
    marginTop: 10 
  },
  searchBar: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#F2F3F2",
    borderRadius: 15,
    paddingHorizontal: 15,
    height: 50,
  },
  input: { flex: 1, marginLeft: 10, fontSize: 16, color: "#181725" },
  filterBtn: { marginLeft: 15 },
  list: { paddingHorizontal: 10, paddingBottom: 100 },
  row: { justifyContent: "space-between" },
  card: {
    flex: 1,
    margin: 10,
    padding: 15,
    borderWidth: 1,
    borderColor: "#E2E2E2",
    borderRadius: 18,
    backgroundColor: "#fff",
  },
  cardImage: { width: "100%", height: 100, marginBottom: 15 },
  cardName: { fontSize: 16, fontWeight: "bold", color: "#181725" },
  cardSubtitle: { color: "#7C7C7C", fontSize: 14, marginVertical: 5 },
  cardBottom: { 
    flexDirection: "row", 
    justifyContent: "space-between", 
    alignItems: "center",
    marginTop: 10 
  },
  cardPrice: { fontSize: 18, fontWeight: "bold", color: "#181725" },
  plusBtn: { 
    backgroundColor: colors.primary || "#53B175", 
    width: 45, height: 45, 
    borderRadius: 15, 
    justifyContent: "center", alignItems: "center" 
  },
  emptyView: { marginTop: 100, alignItems: "center" },
  emptyText: { color: "#999", fontSize: 16, marginTop: 10 }
});