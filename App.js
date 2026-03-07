import React, { useState } from "react";
import {
  SafeAreaView,
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  Alert,
  TouchableWithoutFeedback,
  Keyboard,
} from "react-native";

export default function App() {
  const [phone, setPhone] = useState("");

  const onChangePhone = (text) => {
    // Chỉ cho phép nhập số
    const digitsOnly = text.replace(/[^\d]/g, "");
    setPhone(digitsOnly);
  };

  const handleContinue = () => {
    // Bắt đầu bằng số 0 và có đúng 10 số
    const phoneRegex = /^0\d{9}$/;

    if (phone.trim() === "") {
      Alert.alert("Thông báo", "Vui lòng nhập số điện thoại.");
      return;
    }

    if (!phoneRegex.test(phone)) {
      Alert.alert(
        "Thông báo",
        "Số điện thoại không đúng định dạng. Vui lòng nhập số điện thoại gồm 10 chữ số và bắt đầu bằng số 0."
      );
      return;
    }

    Alert.alert("Thành công", "Số điện thoại hợp lệ!");
  };

  // Nút sẽ đổi màu khi người dùng nhập đủ 10 số
  const isButtonActive = phone.length === 10;

  return (
    <SafeAreaView style={styles.safe}>
      <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
        <KeyboardAvoidingView
          style={styles.keyboardAvoid}
          behavior={Platform.OS === "ios" ? "padding" : undefined}
        >
          <View style={styles.container}>
            <Text style={styles.title}>Đăng nhập</Text>

            <View style={styles.card}>
              <Text style={styles.sectionTitle}>Nhập số điện thoại</Text>
              <Text style={styles.sectionDesc}>
                Dùng số điện thoại để đăng nhập hoặc đăng ký tài khoản tại
                OneHousing Pro
              </Text>

              <TextInput
                value={phone}
                onChangeText={onChangePhone}
                placeholder="Nhập số điện thoại của bạn"
                keyboardType="number-pad"
                maxLength={10}
                style={styles.input}
                placeholderTextColor="#9AA0A6"
              />
            </View>

            <TouchableOpacity
              activeOpacity={0.8}
              onPress={handleContinue}
              style={[
                styles.button,
                isButtonActive ? styles.buttonActive : styles.buttonInactive,
              ]}
            >
              <Text
                style={[
                  styles.buttonText,
                  isButtonActive ? styles.textActive : styles.textInactive,
                ]}
              >
                Tiếp tục
              </Text>
            </TouchableOpacity>

            <Text style={styles.hint}>
              Nhập số điện thoại gồm 10 chữ số, bắt đầu bằng số 0.
            </Text>
          </View>
        </KeyboardAvoidingView>
      </TouchableWithoutFeedback>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { 
    flex: 1, 
    backgroundColor: "#FFFFFF" 
  },
  keyboardAvoid: { 
    flex: 1 
  },
  container: {
    flex: 1,
    paddingHorizontal: 24,
    paddingTop: 24,
  },
  title: {
    fontSize: 22,
    fontWeight: "700",
    color: "#111827",
    marginBottom: 18,
  },
  card: {
    paddingVertical: 8,
    marginBottom: 22,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: "#111827",
    marginBottom: 8,
  },
  sectionDesc: {
    fontSize: 13,
    lineHeight: 18,
    color: "#6B7280",
    marginBottom: 16,
    maxWidth: 330,
  },
  input: {
    height: 44,
    borderBottomWidth: 1,
    borderBottomColor: "#D1D5DB",
    fontSize: 16,
    color: "#111827",
    paddingVertical: 8,
  },
  button: {
    height: 48,
    borderRadius: 8,
    alignItems: "center",
    justifyContent: "center",
  },
  buttonInactive: {
    backgroundColor: "#E5E7EB", // Màu xám khi chưa đủ 10 số
  },
  buttonActive: {
    backgroundColor: "#111827", // Màu đen khi đã nhập đủ
  },
  buttonText: {
    fontSize: 16,
    fontWeight: "700",
  },
  textInactive: {
    color: "#9CA3AF",
  },
  textActive: {
    color: "#FFFFFF",
  },
  hint: {
    marginTop: 10,
    fontSize: 12,
    color: "#9CA3AF",
  },
});