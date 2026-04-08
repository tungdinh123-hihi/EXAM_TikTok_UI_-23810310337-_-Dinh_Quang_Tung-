import React from "react";
import {
  View,
  Text,
  StyleSheet,
  Image,
  FlatList,
  TouchableOpacity,
  SafeAreaView,
  Dimensions,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import colors from "../styles/colors";
import { useCart } from "../context/CartContext"; // Sử dụng Context chung

const { width } = Dimensions.get("window");

export default function CartScreen() {
  const { cartItems, updateQuantity, removeItem } = useCart();

  // Tính tổng tiền toàn bộ giỏ hàng
  const totalPrice = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const renderItem = ({ item }) => (
    <View style={styles.cartItem}>
      {/* Hình ảnh sản phẩm */}
      <View style={styles.imageContainer}>
        <Image source={item.image} style={styles.itemImage} resizeMode="contain" />
      </View>
      
      <View style={styles.itemInfo}>
        <View style={styles.infoHeader}>
          <Text style={styles.itemName} numberOfLines={1}>{item.name}</Text>
          {/* Nút Xóa */}
          <TouchableOpacity onPress={() => removeItem(item.id)}>
            <Ionicons name="close" size={24} color="#B3B3B3" />
          </TouchableOpacity>
        </View>
        
        <Text style={styles.itemWeight}>{item.subtitle}</Text>
        
        <View style={styles.itemControls}>
          <View style={styles.quantityContainer}>
            {/* Nút Giảm */}
            <TouchableOpacity 
              style={styles.qtyBtn} 
              onPress={() => updateQuantity(item.id, "sub")}
            >
              <Ionicons name="remove" size={20} color="#B3B3B3" />
            </TouchableOpacity>
            
            <Text style={styles.qtyText}>{item.quantity}</Text>
            
            {/* Nút Tăng */}
            <TouchableOpacity 
              style={styles.qtyBtn} 
              onPress={() => updateQuantity(item.id, "add")}
            >
              <Ionicons name="add" size={20} color={colors.primary} />
            </TouchableOpacity>
          </View>
          
          {/* Giá tiền của món đó */}
          <Text style={styles.itemPrice}>
            ${(item.price * item.quantity).toFixed(2)}
          </Text>
        </View>
      </View>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      {/* Header Tiêu đề */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>My Cart</Text>
      </View>
      
      {cartItems.length > 0 ? (
        <View style={{ flex: 1 }}>
          <FlatList
            data={cartItems}
            renderItem={renderItem}
            keyExtractor={(item) => item.id.toString()}
            contentContainerStyle={styles.listPadding}
            ItemSeparatorComponent={() => <View style={styles.separator} />}
            showsVerticalScrollIndicator={false}
          />

          {/* Footer chứa nút Checkout */}
          <View style={styles.footer}>
            <TouchableOpacity style={styles.checkoutBtn} activeOpacity={0.8}>
              <View style={{ width: 40 }} /> {/* Khoảng trống để cân bằng */}
              <Text style={styles.checkoutText}>Go to Checkout</Text>
              <View style={styles.priceBadge}>
                <Text style={styles.priceBadgeText}>${totalPrice.toFixed(2)}</Text>
              </View>
            </TouchableOpacity>
          </View>
        </View>
      ) : (
        /* Trạng thái giỏ hàng trống */
        <View style={styles.emptyContainer}>
          <Ionicons name="cart-outline" size={100} color="#E2E2E2" />
          <Text style={styles.emptyText}>Your cart is empty</Text>
        </View>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    backgroundColor: "#fff" 
  },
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
  listPadding: { 
    paddingHorizontal: 20, 
    paddingTop: 10,
    paddingBottom: 20 // Khoảng cách để món cuối không sát nút checkout
  },
  separator: { 
    height: 1, 
    backgroundColor: "#E2E2E2", 
    marginVertical: 15 
  },
  cartItem: { 
    flexDirection: "row", 
    alignItems: "center" 
  },
  imageContainer: {
    width: 80,
    height: 80,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 20,
  },
  itemImage: { 
    width: "100%", 
    height: "100%" 
  },
  itemInfo: { 
    flex: 1 
  },
  infoHeader: { 
    flexDirection: "row", 
    justifyContent: "space-between", 
    alignItems: "center" 
  },
  itemName: { 
    fontSize: 16, 
    fontWeight: "bold", 
    color: "#181725",
    flex: 1,
    marginRight: 10
  },
  itemWeight: { 
    fontSize: 14, 
    color: "#7C7C7C", 
    marginTop: 2 
  },
  itemControls: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 15,
  },
  quantityContainer: { 
    flexDirection: "row", 
    alignItems: "center" 
  },
  qtyBtn: {
    width: 40,
    height: 40,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: "#E2E2E2",
    justifyContent: "center",
    alignItems: "center",
  },
  qtyText: { 
    fontSize: 16, 
    fontWeight: "bold", 
    marginHorizontal: 15,
    color: "#181725"
  },
  itemPrice: { 
    fontSize: 18, 
    fontWeight: "bold", 
    color: "#181725" 
  },
  footer: { 
    paddingHorizontal: 20,
    paddingBottom: 20,
    // QUAN TRỌNG: Đẩy nút lên khỏi thanh TabBar Absolute
    marginBottom: 90, 
  },
  checkoutBtn: {
    backgroundColor: colors.primary || "#53B175",
    height: 67,
    borderRadius: 19,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 20,
    elevation: 4,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 4 },
  },
  checkoutText: { 
    color: "#fff", 
    fontSize: 18, 
    fontWeight: "600",
    flex: 1,
    textAlign: "center",
    marginLeft: 40 // Để chữ nằm chính giữa hơn khi có badge bên phải
  },
  priceBadge: {
    backgroundColor: "#489E67",
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 6,
  },
  priceBadgeText: { 
    color: "#fff", 
    fontSize: 12, 
    fontWeight: "600" 
  },
  emptyContainer: { 
    flex: 1, 
    justifyContent: "center", 
    alignItems: "center" 
  },
  emptyText: { 
    color: "#7C7C7C", 
    fontSize: 18, 
    fontWeight: "500",
    marginTop: 15 
  },
});