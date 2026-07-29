import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { Image, Pressable, Text, View } from "react-native";

export default function LoginScreen() {
  const handleGoogleLogin = () => {
    // Simulate successful login since OAuth is skipped for now
    console.log("Mock Google Login successful. Token: mock_google_token_123");
    
    // Redirect the user back to the page they were previously on
    if (router.canGoBack()) {
      router.back();
    } else {
      router.replace("/" as any);
    }
  };

  return (
    <View className="flex-1 bg-slate-50 items-center justify-center px-6">
      {/* Logo Section */}
      <View className="items-center mb-12">
        <Image
          source={require("../../assets/images/logo-glow.png")}
          className="w-32 h-32"
          resizeMode="contain"
        />
        <Text className="text-2xl font-bold text-slate-800 mt-6">Welcome Back</Text>
        <Text className="text-sm text-slate-500 mt-2 text-center px-4">
          Sign in to access your orders, wishlist, and personalized recommendations.
        </Text>
      </View>

      {/* Login Button Section */}
      <View className="w-full max-w-sm">
        <Pressable
          onPress={handleGoogleLogin}
          className="flex-row items-center justify-center bg-white border border-slate-200 rounded-2xl py-4 px-4 gap-3 active:bg-slate-50 shadow-sm"
        >
          <Ionicons name="logo-google" size={24} color="#EA4335" />
          <Text className="text-base font-semibold text-slate-700">
            Login with Google
          </Text>
        </Pressable>
      </View>
    </View>
  );
}
