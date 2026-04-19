import { View, Text } from "react-native";
import React from "react";
import { Link } from "expo-router";
import { useLocalSearchParams } from "expo-router";

const SubscriptionDetails = () => {
  const {id} = useLocalSearchParams<{id: string}>();
  return(
    <View>
      <Text>SubscriptionDetails Page</Text>
      <Link href={"/"} className="bg-primary p-3 mt-4 rounded-lg text-white">Go Back</Link>

    </View>
  )
}

export default SubscriptionDetails;