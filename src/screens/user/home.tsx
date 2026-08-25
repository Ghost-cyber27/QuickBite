import { useState, useEffect } from "react";
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  Image,
  TextInput,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from "react-native-responsive-screen";
import { COLORS } from "../../utils/color";
import { Ionicons } from "@expo/vector-icons";
import { Menu, AppType } from "../../types/types";
import { useNavigation, NavigationProp } from "@react-navigation/native";
import { Loading } from "../components/components";
import { getMenu } from "../../utils/functions";

type HomeType = NavigationProp<AppType, "UserTabs">;

export default function Home() {
  const navigation = useNavigation<HomeType>();
  const [loading, setLoading] = useState(false);
  const [menuData, setMenuData] = useState<Menu[]>([]);
  const [searchInput, setSearchInput] = useState("");

  useEffect(() => {
    setLoading(true);
    const unsubscribe = getMenu((item) => {
      setMenuData(item);
    });
    setLoading(false);

    return unsubscribe;
  }, []);

  const searchMenu = () => {
    const data: Menu[] = menuData.filter((item) => {
      item.name == searchInput;
    });

    setMenuData(data);
  };

  if (loading) {
    return <Loading />;
  }

  return (
    <SafeAreaView style={styles.container}>
      <FlatList
        data={menuData}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.card}
            onPress={() =>
              navigation.navigate("MenuDetails", {
                id: item.id,
                name: item.name,
                description: item.description,
                image: item.image,
                price: item.price,
                restaurantName: item.restaurantName,
                restaurantId: item.restaurantId,
              })
            }
          >
            <Image style={styles.cardImg} source={{ uri: item.image }} />
            <Text style={styles.cardText}>{item.name}</Text>
            <Text style={styles.cardPrice}>₦{item.price}</Text>
          </TouchableOpacity>
        )}
        numColumns={2}
        ListHeaderComponent={
          <>
            <View style={styles.header}>
              <View style={{ flexDirection: "row", alignItems: "center" }}>
                <Image
                  style={styles.headerImg}
                  source={require("../../../assets/quickbite_icon.png")}
                />
                <Text style={styles.headerTitle}>
                  Quick<Text style={{ color: COLORS.altColor }}>Bite</Text>
                </Text>
              </View>
              <View
                style={{
                  flexDirection: "row",
                  alignItems: "center",
                  justifyContent: "space-around",
                }}
              >
                <TextInput
                  style={styles.headerInput}
                  placeholder="Search Menu..."
                  onChangeText={(text) => setSearchInput(text)}
                />
                <TouchableOpacity style={styles.headerBtn} onPress={searchMenu}>
                  <Ionicons name="search-outline" size={24} color={"white"} />
                </TouchableOpacity>
              </View>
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
  card: {
    width: wp("46%"),
    height: hp("25%"),
    backgroundColor: "white",
    margin: "2%",
    padding: "2%",
    elevation: 5,
    shadowColor: COLORS.altColor,
    shadowOffset: {
      width: wp(""),
      height: hp(""),
    },
    shadowOpacity: 0.5,
    shadowRadius: 10,
    borderRadius: 10,
  },
  cardImg: {
    width: wp("42%"),
    height: hp("15%"),
    borderRadius: 5,
  },
  cardText: {
    fontSize: 16,
    fontWeight: "500",
  },
  cardPrice: {
    fontSize: 15,
    fontWeight: "300",
    color: "green",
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
  headerInput: {
    width: wp("80%"),
    height: hp("6%"),
    borderWidth: 1,
    borderRadius: 10,
    borderColor: COLORS.altColor,
  },
  headerBtn: {
    width: wp("12%"),
    height: hp("6%"),
    backgroundColor: COLORS.bgColor,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 10,
  },
});
