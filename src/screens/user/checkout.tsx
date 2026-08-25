import { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Modal,
  TextInput,
} from "react-native";
import { COLORS } from "../../utils/color";
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from "react-native-responsive-screen";
import { Ionicons } from "@expo/vector-icons";
import { useAuth } from "../../service/AuthContext";
import { useCart } from "../../service/CartContext";
import { Loading } from "../components/components";
import { useNavigation } from "@react-navigation/native";
import { usePaystack } from "react-native-paystack-webview";
import { addOrders, removeCart } from "../../utils/functions";
import { CreateOrder } from "../../types/types";

export default function Checkout() {
  const [addr, setAddr] = useState(false);
  const [location, setLocation] = useState("");
  const [toggle, setToggle] = useState(false);
  const { user } = useAuth();
  const { cart, totalPrice } = useCart();
  const [loading, setLoading] = useState(false);
  const [receipt, setRecipt] = useState(false);
  const navigation = useNavigation();
  const { popup } = usePaystack();

  if (!user) return;

  const detailsCard: CreateOrder = {
    customer: {
      address: location,
      name: user?.displayName ?? "",
    },
    items: cart.map((item) => {
      return {
        menuItemId: item.id,
        ...item,
      };
    }),
    paymentMethod: "card",
    restaurantId: cart[0].restaurantId,
    restaurantName: cart[0].restaurantName,
    status: "pending",
    totalPrice: totalPrice,
    userId: user.uid,
  };

  const detailsCash: CreateOrder = {
    customer: {
      address: location,
      name: user?.displayName ?? "",
    },
    items: cart.map((item) => {
      return {
        menuItemId: item.id,
        ...item,
      };
    }),
    paymentMethod: "cash",
    restaurantId: cart[0].restaurantId,
    restaurantName: cart[0].restaurantName,
    status: "pending",
    totalPrice: totalPrice,
    userId: user.uid,
  };

  const payment = () => {
    console.log("id: ", cart[0].restaurantId, "name: ", cart[0].restaurantName);
    setLoading(true);
    if (toggle) {
      if (user?.email && user?.displayName) {
        popup.checkout({
          email: user?.email,
          amount: totalPrice,
          onSuccess: async () => {
            const res = await addOrders(detailsCard);
            if (res) {
              console.log(res);
              alert("Successfully placed an order...");
              removeCart(user.uid);
              navigation.goBack();
            }
          },
          onCancel: () => {
            alert("Payment was cancelled...");
          },
        });
        setLoading(false);
      }
    } else {
      addOrders(detailsCash);
      alert("Successfully placed an order...");
      removeCart(user.uid);
      navigation.goBack();
      setLoading(false);
    }
  };

  const done = () => {
    setRecipt(false);
    // remove cart
    navigation.goBack();
  };

  if (loading) {
    return <Loading />;
  }

  return (
    <View style={styles.container}>
      {/*address*/}
      <TouchableOpacity style={styles.addrView} onPress={() => setAddr(true)}>
        <Text style={styles.addrText}>Customer name: {user?.displayName}</Text>
        <Text style={styles.addrText}>Address: {location}</Text>
      </TouchableOpacity>
      {/*payment method*/}
      <View style={styles.payView}>
        <View style={styles.payView2}>
          <Ionicons name="card-outline" size={50} />
          <Text style={styles.payText}>Payment With Card</Text>
          <TouchableOpacity
            style={styles.radioBtn}
            onPress={() => setToggle(!toggle)}
          >
            {toggle && <Ionicons name="checkmark" size={17} />}
          </TouchableOpacity>
        </View>
        <View style={styles.payView2}>
          <Ionicons name="cash-outline" size={50} />
          <Text style={styles.payText}>Cash on Delivery</Text>
          <TouchableOpacity
            style={styles.radioBtn}
            onPress={() => setToggle(!toggle)}
          >
            {!toggle && <Ionicons name="checkmark" size={17} />}
          </TouchableOpacity>
        </View>
      </View>
      {/*total items and cost*/}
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
        <TouchableOpacity style={styles.btn} onPress={payment}>
          <Text style={styles.btnText}>Pay</Text>
        </TouchableOpacity>
      </View>
      <Modal visible={addr} animationType="slide">
        <View style={styles.modalView}>
          <TextInput
            style={styles.modalInput}
            placeholder="Enter Address..."
            onChangeText={(text) => setLocation(text)}
            value={location}
          />
          <TouchableOpacity
            style={styles.modalBtn}
            onPress={() => setAddr(false)}
          >
            <Text style={styles.modalBtnText}>Add Address</Text>
          </TouchableOpacity>
        </View>
      </Modal>
      <Modal visible={receipt} animationType="fade" transparent>
        <View style={styles.receiptContainer}>
          <View style={styles.receiptView}>
            <Ionicons name="checkmark-circle" size={100} color={"green"} />
            <Text style={styles.receiptText}>Successfully Made your Order</Text>
            <TouchableOpacity style={styles.receiptBtn} onPress={done}>
              <Text style={styles.receiptBtnText}>Okay</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "white",
    paddingTop: hp("2%"),
    padding: "5%",
  },
  addrView: {
    marginTop: hp("3%"),
    width: wp("90%"),
    height: hp("10%"),
    borderWidth: 1,
    padding: "1%",
    justifyContent: "space-evenly",
    borderRadius: 10,
    borderColor: COLORS.bgColor,
  },
  addrText: {
    fontSize: 16,
    fontWeight: "400",
  },
  modalView: {
    margin: "5%",
  },
  modalInput: {
    width: wp("90%"),
    height: hp("8%"),
    borderWidth: 1,
    borderColor: COLORS.altColor,
    borderRadius: 15,
  },
  modalBtn: {
    width: wp("90%"),
    height: hp("8%"),
    backgroundColor: COLORS.bgColor,
    marginTop: hp("2%"),
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 15,
  },
  modalBtnText: {
    fontSize: 18,
    color: "white",
    fontWeight: "500",
  },
  payView: {
    marginTop: hp("3%"),
    width: wp("90%"),
    height: hp("30%"),
    borderWidth: 1,
    borderRadius: 10,
    borderColor: COLORS.bgColor,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
  },
  payView2: {
    width: wp("40%"),
    height: hp("20%"),
    margin: "1%",
    justifyContent: "center",
    alignItems: "center",
  },
  payText: {
    fontSize: 16,
  },
  radioBtn: {
    marginTop: hp("1%"),
    width: wp("6%"),
    height: hp("3%"),
    borderWidth: 1.5,
    borderRadius: 10,
    justifyContent: "center",
    alignItems: "center",
  },
  fView: {
    //margin: "5%",
    marginTop: hp("3%"),
    width: wp("90%"),
    height: hp("20%"),
    borderWidth: 1,
    borderRadius: 10,
    borderColor: COLORS.bgColor,
    padding: "2%",
  },
  footerView: {
    flexDirection: "row",
    width: wp("84%"),
    justifyContent: "space-between",
  },
  fText: {
    fontSize: 20,
  },
  btnView: {
    marginTop: hp("1%"),
    alignItems: "center",
    justifyContent: "center",
  },
  btn: {
    width: wp("70%"),
    height: hp("8%"),
    backgroundColor: COLORS.bgColor,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 20,
  },
  btnText: {
    fontSize: 18,
    color: "white",
    fontWeight: "600",
  },
  receiptContainer: {
    justifyContent: "center",
    alignItems: "center",
    flex: 1,
    backgroundColor: "#bababa78",
  },
  receiptView: {
    width: wp("70%"),
    height: hp("45%"),
    borderRadius: 10,
    backgroundColor: "white",
    alignItems: "center",
    paddingTop: hp("5%"),
    gap: hp("4%"),
  },
  receiptText: {
    fontSize: 18,
    fontWeight: "600",
  },
  receiptBtn: {
    width: wp("50%"),
    height: hp("7%"),
    borderRadius: 10,
    backgroundColor: COLORS.bgColor,
    justifyContent: "center",
    alignItems: "center",
  },
  receiptBtnText: {
    fontSize: 18,
    fontWeight: "600",
    color: "white",
  },
});
