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

export default function Checkout() {
  const [addr, setAddr] = useState(false);
  const [location, setLocation] = useState("");
  const [toggle, setToggle] = useState(false);
  const { user } = useAuth();
  const { cart } = useCart();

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
          <Text style={styles.fText}>ddsd</Text>
        </View>
        <View></View>
        <View style={styles.footerView}>
          <Text style={styles.fText}>Total:</Text>
          <Text style={styles.fText}>ddsd</Text>
        </View>
      </View>
      <View style={styles.btnView}>
        <TouchableOpacity style={styles.btn}>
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
});
