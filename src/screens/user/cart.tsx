import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  Image,
  Alert,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from "react-native-responsive-screen";
import { Ionicons, AntDesign } from "@expo/vector-icons";
import { Carts } from "../../types/types";
import { useState } from "react";
import { COLORS } from "../../utils/color";
import { useNavigation, NavigationProp } from "@react-navigation/native";
import { AppType } from "../../types/types";
import { useCart } from "../../service/CartContext";
import { Loading } from "../components/components";
import { shorten } from "../../utils/functions";

type CartType = NavigationProp<AppType, "UserTabs">;

export default function Cart() {
  // const data: Carts[] = [
  //   {
  //     id: "1",
  //     description: "qwiidvpdvs",
  //     image:
  //       "https://img.magnific.com/free-photo/pasta-spaghetti-with-shrimps-tomato-sauce-served-plate-dark-surface-closeup_1220-5409.jpg",
  //     name: "Fried Rice",
  //     price: 2343,
  //     quantity: 1,
  //     rest_name: "The Place",
  //   },
  //   {
  //     id: "2",
  //     description: "kokklkdvsd",
  //     image:
  //       "https://img.magnific.com/free-photo/pasta-spaghetti-with-shrimps-tomato-sauce-served-plate-dark-surface-closeup_1220-5409.jpg",
  //     name: "Jollof Rice",
  //     price: 2343,
  //     quantity: 1,
  //     rest_name: "Winnys",
  //   },
  //   {
  //     id: "3",
  //     description: "lkdvlkdlkvsd",
  //     image:
  //       "https://img.magnific.com/free-photo/pasta-spaghetti-with-shrimps-tomato-sauce-served-plate-dark-surface-closeup_1220-5409.jpg",
  //     name: "Beans",
  //     price: 2343,
  //     quantity: 1,
  //     rest_name: "Chicken Republic",
  //   },
  // ];
  const navigation = useNavigation<CartType>();
  const { cart, loading, updateQuantity, removeFromCart, totalPrice } =
    useCart();

  if (cart.length == 0) {
    return (
      <View
        style={{
          flex: 1,
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: "white",
        }}
      >
        <Text>No Food in Cart</Text>
      </View>
    );
  }

  if (loading) {
    return <Loading />;
  }

  return (
    <View style={styles.container}>
      <FlatList
        data={cart}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.card}>
            {/* <Image source={{ uri: item.image }} /> */}
            <Image style={styles.cardImg} source={{ uri: item.image }} />
            <View>
              <Text style={styles.cardTitle}>{item.name}</Text>
              <Text style={styles.cardPrice}>₦{item.price}</Text>
              <Text style={styles.cardText}>{shorten(item.description)}</Text>
              <View style={styles.rowView}>
                <View style={styles.iconView}>
                  <TouchableOpacity
                    style={styles.iconBtn}
                    onPress={() => updateQuantity(item.id, item.quantity + 1)}
                  >
                    <Ionicons name="add" size={20} />
                  </TouchableOpacity>
                  <Text>{item.quantity}</Text>
                  <TouchableOpacity
                    style={styles.iconBtn}
                    onPress={() => updateQuantity(item.id, item.quantity - 1)}
                  >
                    <AntDesign name="minus" size={20} />
                  </TouchableOpacity>
                </View>
                <Ionicons
                  name="trash-bin-outline"
                  size={24}
                  color={"red"}
                  onPress={() =>
                    Alert.alert(
                      "Delete Cart",
                      "Are you sure you want to delete this cart ?",
                      [
                        { text: "Yes", onPress: () => removeFromCart(item.id) },
                        { text: "No", onPress: () => console.log("No") },
                      ],
                    )
                  }
                />
              </View>
            </View>
          </View>
        )}
        ListFooterComponent={
          <>
            <View style={styles.fView}>
              <View style={styles.footerView}>
                <Text style={styles.fText}>Items:</Text>
                <Text style={styles.fText}>{cart.length}</Text>
              </View>
              <View style={styles.footerView}>
                <Text style={styles.fText}>SubTotal:</Text>
                <Text style={styles.fText}>₦{totalPrice}</Text>
              </View>
              <View></View>
              <View style={styles.footerView}>
                <Text style={styles.fText}>Total:</Text>
                <Text style={styles.fText}>₦{totalPrice}</Text>
              </View>
            </View>
            <View style={styles.btnView}>
              <TouchableOpacity
                style={styles.btn}
                onPress={() => navigation.navigate("Checkout")}
              >
                <Text style={styles.btnText}>Checkout</Text>
              </TouchableOpacity>
            </View>
          </>
        }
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
    backgroundColor: "white",
    elevation: 5,
    borderRadius: 10,
    margin: "2%",
    padding: "1%",
    flexDirection: "row",
    gap: wp("1%"),
  },
  cardImg: {
    width: wp("30%"),
    height: hp("14%"),
    backgroundColor: "black",
    borderRadius: 5,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: "500",
  },
  cardPrice: {
    fontSize: 16,
    color: "green",
  },
  cardText: {
    fontSize: 17,
  },
  rowView: {
    flexDirection: "row",
    width: wp("60%"),
    justifyContent: "space-between",
  },
  iconView: {
    flexDirection: "row",
    gap: wp("2%"),
  },
  iconBtn: {
    width: wp("6%"),
    height: hp("3%"),
    borderWidth: 1,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 4,
  },
  fView: {
    margin: "5%",
  },
  footerView: {
    flexDirection: "row",
    width: wp("90%"),
    justifyContent: "space-between",
  },
  fText: {
    fontSize: 20,
  },
  btnView: {
    alignItems: "center",
  },
  btn: {
    width: wp("70%"),
    height: hp("7%"),
    backgroundColor: COLORS.altColor,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 10,
  },
  btnText: {
    fontSize: 18,
    color: "white",
  },
});
