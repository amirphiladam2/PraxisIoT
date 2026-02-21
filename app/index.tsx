import { Text, View, StatusBar, TouchableOpacity,Dimensions } from "react-native";
import { LinearGradient } from "expo-linear-gradient"
import Lottie from "lottie-react-native"
import { SafeAreaView } from "react-native-safe-area-context";
import PrimaryButton from "@/src/components/Buttons/PrimaryButton";
import { router } from "expo-router";

const { width } = Dimensions.get('window');

export default function Index() {
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "#0c0322" }}>
      <LinearGradient
        colors={["#0d1e4d",'#041133']}
        locations={[0.5, 1]}
        style={{ flex: 1 }}
      >
        <StatusBar backgroundColor="#0c0116" />
        <View style={{ position: 'absolute', top: 200, left: 20, right: 20 }}>
          <View style={{ width: width * 0.9, height: width * 0.9 }}>
            <Lottie source={require("@/src/assets/animations/Iot Transparent.json")}
              autoPlay
              loop
              style={{ width: '100%', height: '100%' }} />
          </View>
          <Text className="text-white font-semibold text-2xl text-center p-2">
            Welcome to PraxisIoT
          </Text>
          <Text className="text-white text-center">Your Control Center</Text>
        </View>
        <View style={{ position: "absolute", bottom: 30, left: 30, right: 30 }}>
          <PrimaryButton
            onPress={() => router.replace("/AuthScreen")}
            title="Get Started"
          />
          <View className="flex-row justify-center gap-2 p-2">
            <Text className="text-white text-[12px]">Click on Get Started to agree to our</Text>
            <TouchableOpacity onPress={()=>console.log("Terms and conditions")}>
                 <Text className="text-white text-[12px] underline font-semibold">Terms & Conditions</Text>
            </TouchableOpacity>
          </View>
        </View>
      </LinearGradient>
    </SafeAreaView>
  );
}
