import React from "react";
import {
  View,
  Text,
  StyleSheet,
  Image,
  ScrollView,
  TouchableOpacity,
  TextInput,
} from "react-native";
import colors from "../styles/colors";
import { useCart } from "../context/CartContext"; // 1. Import hook giỏ hàng
import {
  exclusiveOffers,
  bestSelling,
  groceries,
} from "../data/data";

function ProductCard({ item, onPress }) {
  const { addToCart } = useCart(); // 2. Lấy hàm thêm vào giỏ

  return (
    <TouchableOpacity style={styles.card} activeOpacity={0.85} onPress={onPress}>
      <Image source={item.image} style={styles.cardImage} resizeMode="contain" />
      <Text style={styles.cardTitle}>{item.name}</Text>
      <Text style={styles.cardSub}>{item.subtitle}</Text>

      <View style={styles.cardBottom}>
        <Text style={styles.price}>${item.price.toFixed(2)}</Text>
        {/* 3. Xử lý nút + thêm vào giỏ */}
        <TouchableOpacity 
          style={styles.plusBtn}
          onPress={() => addToCart(item)}
        >
          <Text style={styles.plusText}>+</Text>
        </TouchableOpacity>
      </View>
    </TouchableOpacity>
  );
}

function Section({ title, data, navigation }) {
  return (
    <View style={styles.section}>
      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>{title}</Text>
        <TouchableOpacity>
          <Text style={styles.seeAll}>See all</Text>
        </TouchableOpacity>
      </View>

      <ScrollView horizontal showsHorizontalScrollIndicator={false}>
        {data.map((item) => (
          <ProductCard
            key={item.id}
            item={item}
            onPress={() => navigation.navigate("ProductDetail", { product: item })}
          />
        ))}
      </ScrollView>
    </View>
  );
}

export default function HomeScreen({ navigation }) {
  return (
    <View style={styles.safe}>
      <ScrollView
        contentContainerStyle={styles.container}
        showsVerticalScrollIndicator={false}
      >
        {/* Header với Icon Carrot */}
        <View style={styles.locationRow}>
          <Image
            source={require("../../assets/images/carrotc.png")}
            style={styles.locationIcon}
            resizeMode="contain"
          />
          <Text style={styles.location}>Dhaka, Banassre</Text>
        </View>

        <View style={styles.searchWrap}>
          <Text style={styles.searchIcon}>⌕</Text>
          <TextInput
            placeholder="Search Store"
            placeholderTextColor="#999"
            style={styles.searchInput}
          />
        </View>

        <TouchableOpacity style={styles.banner}>
          <Image
            source={require("../../assets/images/banner-vegetable.png")}
            style={styles.bannerImage}
            resizeMode="stretch"
          />
        </TouchableOpacity>

        <Section
          title="Exclusive Offer"
          data={exclusiveOffers}
          navigation={navigation}
        />

        <Section
          title="Best Selling"
          data={bestSelling}
          navigation={navigation}
        />

        {/* Groceries Section */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Groceries</Text>
            <TouchableOpacity>
              <Text style={styles.seeAll}>See all</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.groceryTagRow}>
            <TouchableOpacity style={[styles.groceryTag, { backgroundColor: "#F9EFD9" }]}>
              <Image 
                source={require("../../assets/images/Pulses.png")} 
                style={styles.groceryTagImage}
                resizeMode="contain"
              />
              <Text style={styles.groceryTagText}>Pulses</Text>
            </TouchableOpacity>
            
            <TouchableOpacity style={[styles.groceryTag, { backgroundColor: "#EAF4E8" }]}>
              <Image 
                source={require("../../assets/images/Rice.png")} 
                style={styles.groceryTagImage}
                resizeMode="contain"
              />
              <Text style={styles.groceryTagText}>Rice</Text>
            </TouchableOpacity>
          </View>

          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            {groceries.map((item) => (
              <ProductCard
                key={item.id}
                item={item}
                onPress={() => navigation.navigate("ProductDetail", { product: item })}
              />
            ))}
          </ScrollView>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: "#fff",
  },
  container: {
    paddingHorizontal: 20,
    paddingTop: 55,
    paddingBottom: 100, // Tăng lên để tránh bị BottomTab che
  },
  locationRow: {
    flexDirection: "row", // Sắp xếp ảnh và chữ nằm ngang
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 18,
  },
  locationIcon: {
    width: 25,
    height: 30,
    marginRight: 8,
  },
  location: {
    fontSize: 18,
    fontWeight: "600",
    color: colors.text || "#181725",
  },
  searchWrap: {
    height: 52,
    borderRadius: 16,
    backgroundColor: "#F2F3F2",
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 14,
    marginBottom: 18,
  },
  searchIcon: {
    fontSize: 18,
    color: "#888",
    marginRight: 10,
  },
  searchInput: {
    flex: 1,
    fontSize: 15,
    color: "#181725",
  },
  banner: {
    width: "100%",
    height: 115,
    borderRadius: 16,
    overflow: "hidden",
    marginBottom: 24,
  },
  bannerImage: {
    width: "100%",
    height: "100%",
  },
  section: {
    marginBottom: 24,
  },
  sectionHeader: {
    marginBottom: 14,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  sectionTitle: {
    fontSize: 24,
    fontWeight: "700",
    color: "#181725",
  },
  seeAll: {
    color: colors.primary || "#53B175",
    fontSize: 16,
    fontWeight: "600",
  },
  card: {
    width: 175,
    borderWidth: 1,
    borderColor: "#E2E2E2",
    borderRadius: 18,
    padding: 14,
    marginRight: 14,
    backgroundColor: "#fff",
  },
  cardImage: {
    width: "100%",
    height: 95,
    marginBottom: 10,
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: "700",
    color: "#181725",
    marginBottom: 4,
  },
  cardSub: {
    fontSize: 14,
    color: "#7C7C7C",
    marginBottom: 18,
  },
  cardBottom: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  price: {
    fontSize: 18,
    fontWeight: "700",
    color: "#181725",
  },
  plusBtn: {
    width: 45,
    height: 45,
    borderRadius: 15,
    backgroundColor: colors.primary || "#53B175",
    justifyContent: "center",
    alignItems: "center",
  },
  plusText: {
    color: "#fff",
    fontSize: 24,
    fontWeight: "bold",
  },
  groceryTagRow: {
    flexDirection: "row",
    marginBottom: 16,
  },
  groceryTag: {
    height: 100,
    flex: 1,
    borderRadius: 18,
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 15,
    marginRight: 12,
  },
  groceryTagImage: {
    width: 60,
    height: 60,
    marginRight: 10,
  },
  groceryTagText: {
    fontSize: 18,
    fontWeight: "600",
    color: "#181725",
  },
});