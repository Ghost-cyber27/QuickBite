import { useState } from "react";
import { View, Text, StyleSheet, FlatList, Image } from "react-native";
import { Menu } from "../../types/types";
import { Ionicons } from "@expo/vector-icons";
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from "react-native-responsive-screen";
import { COLORS } from "../../utils/color";

export function MenuList() {
  const menu: Menu[] = [
    {
      id: "1",
      image: "",
      description: "lkdnvldsnlvksdv",
      name: "Fried Rice",
      price: 2000,
      restuarantName: "The Place",
    },
    {
      id: "2",
      image: "",
      description: "ldlvsldvnlsdv",
      name: "Pounded Yam",
      price: 2000,
      restuarantName: "The Place",
    },
    {
      id: "3",
      image: "",
      description: ";sd;vs;dv;sdv",
      name: "Beans",
      price: 2000,
      restuarantName: "The Place",
    },
  ];
  return (
    <View style={styles.container}>
      <FlatList
        data={menu}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Image
              style={styles.cardImg}
              source={require("../../../assets/profile.jpg")}
            />
            <View style={{ width: wp("53%") }}>
              <Text style={styles.cardTitle}>{item.name}</Text>
              <Text style={styles.cardPrice}>₦{item.price}</Text>
              <Text style={styles.cardText}>{item.description}</Text>
            </View>
            <View style={styles.bin}>
              <Ionicons name="trash-bin" size={24} color={"red"} />
            </View>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "white",
    paddingTop: hp("3%"),
  },
  card: {
    width: wp("95%"),
    height: hp("20.5%"),
    backgroundColor: "white",
    margin: "2%",
    flexDirection: "row",
    elevation: 5,
    shadowColor: COLORS.altColor,
    shadowOffset: {
      width: wp(""),
      height: hp(""),
    },
    shadowOpacity: 0.5,
    shadowRadius: 0.5,
    gap: wp("1%"),
    borderRadius: 10,
  },
  cardImg: {
    width: wp("30%"),
    height: hp("20%"),
    borderRadius: 10,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: "500",
  },
  cardText: {
    fontSize: 16,
  },
  cardPrice: {
    fontSize: 16,
    color: "green",
  },
  bin: {
    width: wp("10%"),
    height: hp("20.5%"),
    backgroundColor: "white",
    justifyContent: "flex-end",
    paddingBottom: hp("1%"),
  },
});
