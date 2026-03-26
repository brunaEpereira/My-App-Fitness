import { StyleSheet, Text, View } from "react-native";
import AppBar from "../AppBar";

export default function Home() {
  return (
    <View style={styles.cotainer}>

      <AppBar title="My App Fitness" />

      <View style={styles.cotent}>
        <Text style={styles.text}>My App Fitness</Text>
      </View>

    </View>
  );
}

const styles = StyleSheet.create({
  cotainer: {
    flex: 1,
  },
  cotent: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  text: {
    fontSize: 18,
  },
});