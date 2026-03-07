import React, { useState } from "react";
import { View, StyleSheet } from "react-native";
import ColorButton from "./components/colo";

export default function App() {
  const [bgColor, setBgColor] = useState("green");

  return (
    <View style={[styles.container, { backgroundColor: bgColor }]}>
      <ColorButton title="GREEN" color="green" onPress={() => setBgColor("green")} />
      <ColorButton title="BLUE" color="blue" onPress={() => setBgColor("blue")} />
       <ColorButton title="BROWN" color="brown" onPress={() => setBgColor("brown")} />
        <ColorButton title="YELLOW" color="yellow" onPress={() => setBgColor("yellow")} />
      <ColorButton title="RED" color="red" onPress={() => setBgColor("red")} />
      <ColorButton title="BLACK" color="black" onPress={() => setBgColor("black")} />

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    gap: 10,
    padding: 20,
  },
});