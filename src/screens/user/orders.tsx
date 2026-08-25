import { useState, useEffect } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  FlatList,
  Image,
} from "react-native";
import { Order } from "../../types/types";
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from "react-native-responsive-screen";
import { COLORS } from "../../utils/color";
import { Ionicons } from "@expo/vector-icons";
import { getUserOrders } from "../../utils/functions";
import { useAuth } from "../../service/AuthContext";

export function Orders() {
  const [orders, setOrders] = useState<Order[]>([]);
  const { user } = useAuth();

  if (!user) return;

  useEffect(() => {
    const settingOrders = async () => {
      const res = await getUserOrders(user.uid);
      setOrders(res);
    };

    settingOrders();
  }, [user]);

  if (orders.length == 0) {
    return (
      <View style={[styles.container, { justifyContent: "center" }]}>
        <Text style={styles.cardTitle}>No Orders Yet...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <FlatList
        data={orders}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.card}>
            {item.items.map((food) => (
              <>
                <Image style={styles.cardImg} source={{ uri: food.image }} />
                <View key={food.menuItemId}>
                  {/* */}
                  <Text style={styles.cardTitle}>{food.name}</Text>
                  <Text style={styles.cardPrice}>₦{food.price}</Text>
                  <Text style={styles.cardText}>
                    Restaurant: {item.restaurantName}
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
              </>
            ))}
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
