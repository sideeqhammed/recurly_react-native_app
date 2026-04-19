import "@/global.css";
import { Link } from "expo-router";
import React from "react";
import { Text, View } from "react-native";
 
export default function App() {
  return (
    <View className="flex-1 items-center justify-center bg-background">
      <Text className="text-xl font-bold text-success">
        Welcome to Nativewind!
      </Text>
      <Link href={"/onboarding"} className="bg-primary p-3 mt-4 rounded-lg text-white">Go to Onboarding</Link>
      <Link href={"/(auth)/signin"} className="bg-primary p-3 mt-4 rounded-lg text-white">Signin</Link>
      <Link href={"/(auth)/signup"} className="bg-primary p-3 mt-4 rounded-lg text-white">Signup</Link>
      <Link href={"/subscriptions/spotify"} className="bg-primary p-3 mt-4 rounded-lg text-white">Spotify Subscription</Link>
      <Link
        href={{
          pathname: "/subscriptions/[id]",
          params: {id: "claude"}
        }}
      >
        Claude Max Subscription
      </Link>
      {/* <Link href={"/(auth)/signup"} className="bg-primary p-3 mt-4 rounded-lg text-white">Signup</Link> */}
    </View>
  );
}