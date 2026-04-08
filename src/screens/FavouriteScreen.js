import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  Image,
  FlatList,
  TouchableOpacity,
  SafeAreaView,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import colors from "../styles/colors";
import { useCart } from "../context/CartContext"; // Sử dụng để add vào giỏ hàng
import { beverages } from "../data/data"; // Lấy dữ liệu mẫu từ beverages

export default function FavouriteScreen({ navigation }) {
  const { addToCart } = useCart();
  
  // Giả sử danh sách yêu thích lấy từ mảng beverages
  const [favorites, setFavorites] = useState(beverages.slice(0, 5));

  // Hàm thêm tất cả vào giỏ hàng
  const addAllToCart = () => {
    favorites.forEach(item => {
      addToCart(item);
    });
    alert("Đã thêm tất cả sản phẩm vào giỏ hàng!");
  };

  const renderItem = ({ item }) => (
    <TouchableOpacity 
      style={styles.favItem}
      onPress={() => navigation.navigate("ProductDetail", { product: item })}
    >
      {/* Ảnh sản phẩm */}
      <Image source={item.image} style={styles.itemImage} resizeMode="contain" />
      
      {/* Thông tin sản phẩm */}
      <View style={styles.itemInfo}>
        <Text style={styles.itemName}>{item.name}</Text>
        <Text style={styles.itemWeight}>{item.subtitle}</Text>
      </View>

      {/* Giá và Icon mũi tên */}
      <View style={styles.rightSection}>
        <Text style={styles.itemPrice}>${item.price.toFixed(2)}</Text>
        <Ionicons name="chevron-forward" size={20} color="#181725" style={{ marginLeft: 10 }} />
      </View>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Favourite</Text>
      </View>

      <FlatList
        data={favorites}
        renderItem={renderItem}
        keyExtractor={(item) => item.id.toString()}
        contentContainerStyle={styles.listPadding}
        ItemSeparatorComponent={() => <View style={styles.separator} />}
        showsVerticalScrollIndicator={false}
      />

      {/* Nút Add All To Cart */}
      <View style={styles.footer}>
        <TouchableOpacity 
          style={styles.addButton} 
          activeOpacity={0.8}
          onPress={addAllToCart}
        >
          <Text style={styles.addButtonText}>Add All To Cart</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff" },
  header: {
    paddingVertical: 20,
    borderBottomWidth: 1,
    borderBottomColor: "#E2E2E2",
    alignItems: "center",
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#181725",
  },
  listPadding: { paddingHorizontal: 20, paddingTop: 10, paddingBottom: 20 },
  separator: { height: 1, backgroundColor: "#E2E2E2" },
  
  favItem: { 
    flexDirection: "row", 
    alignItems: "center", 
    paddingVertical: 20 
  },
  itemImage: { width: 60, height: 60, marginRight: 20 },
  itemInfo: { flex: 1 },
  itemName: { fontSize: 16, fontWeight: "bold", color: "#181725" },
  itemWeight: { fontSize: 14, color: "#7C7C7C", marginTop: 4 },
  
  rightSection: { 
    flexDirection: "row", 
    alignItems: "center" 
  },
  itemPrice: { fontSize: 16, fontWeight: "600", color: "#181725" },
  
  footer: { 
    paddingHorizontal: 20,
    paddingBottom: 20,
    marginBottom: 90, // Tránh bị Bottom Tab che
  },
  addButton: {
    backgroundColor: colors.primary || "#53B175",
    height: 67,
    borderRadius: 19,
    justifyContent: "center",
    alignItems: "center",
  },
  addButtonText: { 
    color: "#fff", 
    fontSize: 18, 
    fontWeight: "600" 
  },
});