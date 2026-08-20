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

  const dummyOrders: Order[] = [
    {
      id: "order_001",
      userId: "user_001",
      restaurantId: "restaurant_001",
      restaurantName: "The Place",

      customer: {
        name: "John Doe",
        phone: "+2348012345678",
        address: "12 Admiralty Way, Lekki, Lagos",
      },

      items: [
        {
          menuItemId: "menu_001",
          name: "Chicken Burger",
          price: 4500,
          quantity: 2,
          image: "https://example.com/chicken-burger.jpg",
        },
        {
          menuItemId: "menu_002",
          name: "French Fries",
          price: 2000,
          quantity: 1,
          image: "https://example.com/french-fries.jpg",
        },
      ],

      totalPrice: 11000,
      paymentMethod: "Cash on Delivery",
      status: "pending",
      createdAt: new Date("2026-08-12T09:30:00"),
    },

    {
      id: "order_002",
      userId: "user_002",
      restaurantId: "restaurant_001",
      restaurantName: "The Place",

      customer: {
        name: "Sarah Johnson",
        phone: "+2348098765432",
        address: "25 Bourdillon Road, Ikoyi, Lagos",
      },

      items: [
        {
          menuItemId: "menu_003",
          name: "Jollof Rice & Chicken",
          price: 6500,
          quantity: 1,
          image: "https://example.com/jollof-rice.jpg",
        },
        {
          menuItemId: "menu_004",
          name: "Chapman",
          price: 2500,
          quantity: 2,
          image: "https://example.com/chapman.jpg",
        },
      ],

      totalPrice: 11500,
      paymentMethod: "Card",
      status: "accepted",
      createdAt: new Date("2026-08-12T10:15:00"),
    },

    {
      id: "order_003",
      userId: "user_001",
      restaurantId: "restaurant_002",
      restaurantName: "Chicken Republic",

      customer: {
        name: "John Doe",
        phone: "+2348012345678",
        address: "12 Admiralty Way, Lekki, Lagos",
      },

      items: [
        {
          menuItemId: "menu_101",
          name: "Quarter Chicken & Chips",
          price: 5500,
          quantity: 1,
          image: "https://example.com/chicken-chips.jpg",
        },
        {
          menuItemId: "menu_102",
          name: "Soft Drink",
          price: 1000,
          quantity: 2,
          image: "https://example.com/soft-drink.jpg",
        },
      ],

      totalPrice: 7500,
      paymentMethod: "Card",
      status: "accepted",
      createdAt: new Date("2026-08-10T14:20:00"),
    },

    {
      id: "order_004",
      userId: "user_003",
      restaurantId: "restaurant_003",
      restaurantName: "KFC",

      customer: {
        name: "Michael Brown",
        phone: "+2348123456789",
        address: "8 Allen Avenue, Ikeja, Lagos",
      },

      items: [
        {
          menuItemId: "menu_201",
          name: "Zinger Burger",
          price: 6000,
          quantity: 1,
          image: "https://example.com/zinger-burger.jpg",
        },
        {
          menuItemId: "menu_202",
          name: "Chicken Wings",
          price: 4500,
          quantity: 1,
          image: "https://example.com/chicken-wings.jpg",
        },
      ],

      totalPrice: 10500,
      paymentMethod: "Cash on Delivery",
      status: "accepted",
      createdAt: new Date("2026-08-12T10:40:00"),
    },

    {
      id: "order_005",
      userId: "user_004",
      restaurantId: "restaurant_001",
      restaurantName: "The Place",

      customer: {
        name: "David Williams",
        phone: "+2348034567890",
        address: "14 Gbagada Expressway, Lagos",
      },

      items: [
        {
          menuItemId: "menu_005",
          name: "Beef Shawarma",
          price: 4000,
          quantity: 2,
          image: "https://example.com/shawarma.jpg",
        },
      ],

      totalPrice: 8000,
      paymentMethod: "Transfer",
      status: "cancelled",
      createdAt: new Date("2026-08-12T10:05:00"),
    },
  ];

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
        data={dummyOrders}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => {
          const isExpand = expand === item.id;
          return (
            <View style={styles.orderCard}>
              <View style={{ flexDirection: "row" }}>
                <Ionicons name="person-circle" size={55} />
                <View style={styles.orderView}>
                  <Text style={styles.orderText}>{item.customer.name}</Text>
                  <Text style={styles.orderText}>{item.customer.phone}</Text>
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
                          onPress={() =>
                            updateRestaurantOrder(item.id, "accepted")
                          }
                        >
                          <Text style={styles.statusBtnText}>Accept</Text>
                        </TouchableOpacity>
                        <TouchableOpacity
                          style={styles.statusBtn2}
                          onPress={() =>
                            updateRestaurantOrder(item.id, "cancelled")
                          }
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
