import React from 'react';
import { SafeAreaView, View, Text, StyleSheet } from 'react-native';

export default function App() {
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.row}>
        {/* Hình vuông 1 */}
        <View style={[styles.square, styles.squareOne]}>
          <Text style={styles.text}>Square 1</Text>
        </View>

        {/* Hình vuông 2 */}
        <View style={[styles.square, styles.squareTwo]}>
          <Text style={styles.text}>Square 2</Text>
        </View>

        {/* Hình vuông 3 */}
        <View style={[styles.square, styles.squareThree]}>
          <Text style={styles.text}>Square 3</Text>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    justifyContent: 'center', // Căn giữa toàn bộ cụm theo chiều dọc của màn hình
  },
  row: {
    flexDirection: 'row', // Sắp xếp các phần tử con theo chiều ngang
    justifyContent: 'space-evenly', // Chia đều khoảng cách giữa các hình vuông
    alignItems: 'center', 
    paddingHorizontal: 10,
  },
  square: {
    width: 100,
    height: 100,
    justifyContent: 'center', // Căn giữa chữ (chiều dọc) bên trong hình vuông
    alignItems: 'center',     // Căn giữa chữ (chiều ngang) bên trong hình vuông
  },
  squareOne: {
    backgroundColor: '#7CD4F5', // Màu xanh lam nhạt
  },
  squareTwo: {
    backgroundColor: '#4BC3B5', // Màu xanh ngọc
  },
  squareThree: {
    backgroundColor: '#FB6376', // Màu hồng cam
  },
  text: {
    fontSize: 14,
    color: '#333333',
  },
});