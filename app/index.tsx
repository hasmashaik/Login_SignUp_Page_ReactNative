import { View, Text, TouchableOpacity } from "react-native";
import { router } from "expo-router";

export default function Index() {
  return (
    <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
      <Text style={{ fontSize: 24, marginBottom: 20 }}>
        Welcome to Login App 🎉
      </Text>

      {/* Login button */}
      <TouchableOpacity
        onPress={() => router.push("/login")}
        style={{
          backgroundColor: "coral",
          padding: 12,
          borderRadius: 8,
          marginBottom: 15,
        }}
      >
        <Text style={{ color: "white", fontSize: 18 }}>Go to Login</Text>
      </TouchableOpacity>

      {/* Signup button */}
      <TouchableOpacity
        onPress={() => router.push("/signup")}
        style={{
          backgroundColor: "coral",
          padding: 12,
          borderRadius: 8,
        }}
      >
        <Text style={{ color: "white", fontSize: 18 }}>Go to Signup</Text>
      </TouchableOpacity>
    </View>
  );
}
