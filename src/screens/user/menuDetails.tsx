import { View, Text, StyleSheet, Image, TouchableOpacity } from "react-native";
import { useRoute, RouteProp } from "@react-navigation/native";
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from "react-native-responsive-screen";
import { AppType } from "../../types/types";
import { SafeAreaView } from "react-native-safe-area-context";
import { COLORS } from "../../utils/color";
import { Ionicons, AntDesign } from "@expo/vector-icons";
import { useCart } from "../../service/CartContext";

type DetailsType = RouteProp<AppType, "MenuDetails">;

export default function MenuDetails() {
  const route = useRoute<DetailsType>();
  const { id, name, image, price, description, restaurantName, restaurantId } =
    route.params;
  const { addToCart } = useCart();

  return (
    <View style={styles.container}>
      <View>
        <Image source={{ uri: image }} style={styles.img} />
      </View>
      <View style={styles.content}>
        <View style={styles.infoView}>
          <Text style={styles.title}>{name}</Text>
          <Text style={styles.price}>₦{price}</Text>
        </View>
        <View style={styles.textView}>
          <Text style={styles.text}>{description}</Text>
        </View>
        <View
          style={{
            flexDirection: "row",
            alignItems: "center",
            gap: wp("2%"),
            padding: "3%",
          }}
        >
          <AntDesign name="shop" size={24} color={COLORS.altColor} />
          <Text style={styles.text}>{restaurantName}</Text>
        </View>
        <View style={styles.btnView}>
          <TouchableOpacity
            style={styles.btn}
            onPress={() =>
              addToCart({
                description: description,
                id: id,
                image: image,
                name: name,
                price: price,
                restaurantName: restaurantName,
                restaurantId: restaurantId,
              })
            }
          >
            <Text style={styles.btnText}>Add To Cart</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "white",
  },
  img: {
    width: wp("100%"),
    height: hp("50%"),
    borderBottomLeftRadius: 10,
    borderBottomRightRadius: 10,
  },
  content: {
    margin: "1%",
  },
  infoView: {
    flexDirection: "row",
    justifyContent: "space-between",
    padding: "3%",
  },
  title: {
    fontSize: 20,
    fontWeight: "500",
  },
  price: {
    fontSize: 16,
    fontWeight: "500",
    color: "green",
  },
  text: {
    fontSize: 16,
    color: "black",
  },
  textView: {
    padding: "3%",
  },
  btnView: {
    alignItems: "center",
    justifyContent: "center",
    margin: "3%",
  },
  btn: {
    width: wp("50%"),
    height: hp("7%"),
    backgroundColor: COLORS.bgColor,
    borderRadius: 10,
    alignItems: "center",
    justifyContent: "center",
  },
  btnText: {
    fontSize: 18,
    fontWeight: "600",
    color: "white",
  },
});
