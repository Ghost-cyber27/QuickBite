import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  FlatList,
  Image,
} from "react-native";
import { CustomerOrder } from "../../types/types";
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from "react-native-responsive-screen";
import { COLORS } from "../../utils/color";
import { Ionicons } from "@expo/vector-icons";

export function Orders() {
  const data: CustomerOrder[] = [
    {
      id: "1",
      description: "kdklksdv",
      image:
        "https://img.magnific.com/free-photo/pasta-spaghetti-with-shrimps-tomato-sauce-served-plate-dark-surface-closeup_1220-5409.jpg",
      name: "rice",
      price: 2546,
      restuarantName: "the place",
      status: "accepted",
    },
    {
      id: "2",
      description: "",
      image:
        "https://img.magnific.com/free-photo/pasta-spaghetti-with-shrimps-tomato-sauce-served-plate-dark-surface-closeup_1220-5409.jpg",
      name: "beans",
      price: 2546,
      restuarantName: "whinnys",
      status: "accepted",
    },
    {
      id: "3",
      description: "",
      image:
        "https://img.magnific.com/free-photo/pasta-spaghetti-with-shrimps-tomato-sauce-served-plate-dark-surface-closeup_1220-5409.jpg",
      name: "yam",
      price: 2546,
      restuarantName: "biggs",
      status: "accepted",
    },
  ];

  return (
    <View style={styles.container}>
      <FlatList
        data={data}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Image style={styles.cardImg} source={{ uri: item.image }} />
            <View>
              <Text style={styles.cardTitle}>{item.name}</Text>
              <Text style={styles.cardPrice}>₦{item.price}</Text>
              <Text style={styles.cardText}>
                Restaurant: {item.restuarantName}
              </Text>
              <Text style={styles.cardStat}>
                Status:{" "}
                <Text
                  style={{
                    fontStyle: "italic",
                    color:
                      item.status == "accepted"
                        ? "green"
                        : item.status == "cancelled"
                          ? "red"
                          : "yellow",
                  }}
                >
                  {item.status}
                </Text>
              </Text>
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
    alignItems: "center",
  },
  card: {
    width: wp("95%"),
    height: hp("15%"),
    borderRadius: 10,
    elevation: 5,
    shadowColor: COLORS.altColor,
    shadowOffset: {
      width: wp("2%"),
      height: hp("1%"),
    },
    shadowOpacity: 0.5,
    shadowRadius: 5,
    backgroundColor: "white",
    flexDirection: "row",
    gap: wp("2%"),
    margin: "3%",
  },
  cardImg: {
    width: wp("30%"),
    height: hp("14%"),
    borderRadius: 10,
  },
  cardTitle: {
    fontSize: 20,
    fontWeight: "500",
  },
  cardPrice: {
    fontSize: 16,
    color: "green",
  },
  cardText: {
    fontSize: 16,
  },
  cardStat: {
    fontSize: 16,
  },
});
