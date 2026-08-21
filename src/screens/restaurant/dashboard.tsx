import { useState, useEffect, useCallback } from "react";
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  Image,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from "react-native-responsive-screen";
import { COLORS } from "../../utils/color";
import { Order, Menu, OrderItem } from "../../types/types";
import { Ionicons } from "@expo/vector-icons";
import {
  shorten,
  getRestaurantOrders,
  updateRestaurantOrder,
  updateUserOrder,
} from "../../utils/functions";
import { useAuth } from "../../service/AuthContext";
import { useFocusEffect } from "@react-navigation/native";
// how do i add a collasaple card

export default function Dashboard() {
  const [expand, setExpand] = useState<string>("");
  const [orders, setOrders] = useState<Order[]>([]);
  const { user } = useAuth();

  if (!user) {
    return;
  }

  const toggleCard = (id: string) => {
    setExpand((prev) => (prev === id ? "" : id));
  };

  if (orders.length == 0) {
    return (
      <View
        style={[
          styles.container,
          { alignItems: "center", justifyContent: "center" },
        ]}
      >
        <Text style={styles.headerTitle}>You have no Orders</Text>
      </View>
    );
  }

  useFocusEffect(
    useCallback(() => {
      const getOrders = async () => {
        const result = await getRestaurantOrders(user?.uid);
        setOrders(result);
      };

      getOrders();
    }, [orders]),
  );

  return (
    <SafeAreaView style={styles.container}>
      <FlatList
        data={orders}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => {
          const isExpand = expand === item.id;
          return (
            <View style={styles.orderCard}>
              <View style={{ flexDirection: "row" }}>
                <Ionicons name="person-circle" size={55} />
                <View style={styles.orderView}>
                  <Text style={styles.orderText}>{item.customer.name}</Text>
                  <Text style={styles.orderText}>{item.customer.address}</Text>
                  <Text style={[styles.orderText, { color: "green" }]}>
                    Total: ₦{item.totalPrice}
                  </Text>
                  <Text style={styles.orderText}>
                    Payment Method: {item.paymentMethod}
                  </Text>
                </View>
                <View style={styles.menuView}>
                  <Text>Menu Order: {item.items.length}</Text>
                  <TouchableOpacity
                    style={styles.menuBtn}
                    onPress={() => toggleCard(item.id)}
                  >
                    <Ionicons name="arrow-down-circle-outline" size={24} />
                  </TouchableOpacity>
                </View>
              </View>
              {isExpand && (
                <>
                  <View>
                    {item.items.map((item) => (
                      <View style={styles.menuItemView} key={item.menuItemId}>
                        <Image
                          source={require("../../../assets/quickbite_icon.png")}
                          style={styles.menuItemImg}
                        />
                        <View>
                          <Text style={styles.menuItemText}>{item.name}</Text>
                          <Text style={styles.menuItemPrice}>
                            ₦{item.price}
                          </Text>
                          <Text style={styles.menuItemText}>
                            Quantity: {item.quantity}
                          </Text>
                        </View>
                      </View>
                    ))}
                  </View>
                  <View style={styles.statusView}>
                    <Text
                      style={[
                        styles.statusText,
                        {
                          color:
                            item.status == "accepted"
                              ? "green"
                              : item.status == "cancelled"
                                ? "red"
                                : "#f2d251",
                        },
                      ]}
                    >
                      {item.status.toUpperCase()}
                    </Text>
                    {item.status == "pending" && (
                      <View style={{ flexDirection: "row", gap: wp("2%") }}>
                        <TouchableOpacity
                          style={styles.statusBtn1}
                          onPress={() => {
                            updateRestaurantOrder(item.id, "accepted");
                            updateUserOrder(item.userId, "accepted");
                          }}
                        >
                          <Text style={styles.statusBtnText}>Accept</Text>
                        </TouchableOpacity>
                        <TouchableOpacity
                          style={styles.statusBtn2}
                          onPress={() => {
                            updateRestaurantOrder(item.id, "cancelled");
                            updateUserOrder(item.userId, "cancelled");
                          }}
                        >
                          <Text style={styles.statusBtnText}>Cancel</Text>
                        </TouchableOpacity>
                      </View>
                    )}
                  </View>
                </>
              )}
            </View>
          );
        }}
        ListHeaderComponent={
          <>
            <View style={{ flexDirection: "row", alignItems: "center" }}>
              <Image
                style={styles.headerImg}
                source={require("../../../assets/quickbite_icon.png")}
              />
              <Text style={styles.headerTitle}>
                Quick<Text style={{ color: COLORS.altColor }}>Bite</Text>
              </Text>
            </View>
            <View style={styles.titleView}>
              <Text style={styles.title}>My Orders</Text>
            </View>
          </>
        }
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "white",
  },
  header: {
    padding: "1%",
    //backgroundColor: "black",
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: "600",
  },
  headerImg: {
    width: wp("30%"),
    height: hp("15%"),
  },
  titleView: {
    margin: "2%",
    padding: "1%",
  },
  title: {
    fontSize: 20,
    fontWeight: "700",
  },
  orderCard: {
    width: wp("95%"),
    //height: hp("13%"),
    justifyContent: "center",
    backgroundColor: "#ffffff",
    margin: "3%",
    padding: "1%",
    borderRadius: 5,
    elevation: 3,
    shadowColor: COLORS.altColor,
    shadowOffset: {
      width: wp(""),
      height: hp(""),
    },
    shadowOpacity: 0.5,
    shadowRadius: 0.5,
  },
  orderText: {
    fontSize: 16,
  },
  orderView: {
    width: wp("52%"),
  },
  menuView: {
    height: hp("12%"),
    justifyContent: "space-between",
  },
  menuBtn: {
    width: wp("24%"),
    height: hp("15%"),
    alignItems: "flex-end",
    justifyContent: "flex-end",
  },
  menuItemView: {
    flexDirection: "row",
    width: wp("93%"),
    gap: wp("2%"),
    margin: "1%",
  },
  menuItemImg: {
    width: wp("20%"),
    height: hp("10%"),
  },
  menuItemText: {
    fontSize: 16,
  },
  menuItemPrice: {
    fontSize: 16,
    color: "green",
  },
  statusView: {
    width: wp("93%"),
    flexDirection: "row",
    justifyContent: "space-between",
    padding: "2%",
  },
  statusBtn1: {
    width: wp("16%"),
    height: hp("4%"),
    backgroundColor: "green",
    alignItems: "center",
    justifyContent: "center",
  },
  statusBtn2: {
    width: wp("16%"),
    height: hp("4%"),
    backgroundColor: "red",
    alignItems: "center",
    justifyContent: "center",
  },
  statusBtnText: {
    fontSize: 16,
    color: "white",
  },
  statusText: {
    fontSize: 16,
    fontWeight: "400",
  },
});
