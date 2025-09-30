import React, { useState } from "react";
import { View, Text, TextInput, TouchableOpacity, StyleSheet } from "react-native";

export default function ResetPassword({ navigation }) {
  const [pass1, setPass1] = useState("");
  const [pass2, setPass2] = useState("");

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Reset Password</Text>
      <TextInput style={styles.input} placeholder="New Password" secureTextEntry value={pass1} onChangeText={setPass1} />
      <TextInput style={styles.input} placeholder="Confirm Password" secureTextEntry value={pass2} onChangeText={setPass2} />

      <TouchableOpacity style={styles.button} onPress={() => navigation.navigate("EnterOTP")}>
        <Text style={styles.buttonText}>Submit</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", alignItems: "center", backgroundColor: "#fff" },
  title: { fontSize: 26, marginBottom: 20, fontWeight: "bold" },
  input: { width: "80%", borderWidth: 1, borderColor: "#ccc", padding: 10, borderRadius: 8, marginBottom: 15 },
  button: { backgroundColor: "#1E90FF", padding: 15, borderRadius: 8, width: "80%", alignItems: "center" },
  buttonText: { color: "#fff", fontSize: 16, fontWeight: "bold" }
});
