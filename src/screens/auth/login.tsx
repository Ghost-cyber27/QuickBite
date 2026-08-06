import {
  View,
  Text,
  StyleSheet,
  TextInput,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Keyboard,
  TouchableOpacity,
  TouchableWithoutFeedback,
  Image,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from "react-native-responsive-screen";
import { useNavigation, NavigationProp } from "@react-navigation/native";
import { AuthType } from "../../types/types";
import { COLORS } from "../../utils/color";

type LoginNav = NavigationProp<AuthType, "Login">;

export default function Login() {
  const navigation = useNavigation<LoginNav>();
  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS == "ios" ? "padding" : "height"}
    >
      <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
        <ScrollView contentContainerStyle={styles.container}>
          <Image
            style={styles.image}
            source={require("../../../assets/quickbite_icon.png")}
          />
          <View style={styles.content}>
            <View style={styles.titleView}>
              <Text style={styles.title}>LOG IN</Text>
            </View>
            <View style={styles.inputView}>
              <TextInput style={styles.input} placeholder="Email..." />
            </View>
            <View style={styles.inputView}>
              <TextInput style={styles.input} placeholder="Password..." />
            </View>
            <TouchableOpacity
              style={styles.fView}
              onPress={() => navigation.navigate("ForgotPassword")}
            >
              <Text>Forgot Password ?</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.btn}>
              <Text style={styles.btnText}>Login</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.nextBtn}
              onPress={() => navigation.navigate("Signup")}
            >
              <Text style={styles.nextText}>
                Don't have an account,{" "}
                <Text style={{ color: "blue", fontWeight: "600" }}>
                  Sign Up
                </Text>
              </Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </TouchableWithoutFeedback>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "white",
    alignItems: "center",
    paddingTop: hp("5%"),
  },
  image: {
    width: wp("50%"),
    height: hp("20%"),
  },
  content: {
    marginTop: hp("3%"),
    gap: hp("2%"),
  },
  titleView: {
    margin: "1%",
  },
  title: {
    fontSize: 24,
    fontWeight: "800",
  },
  inputView: {
    width: wp("89%"),
    height: hp("7%"),
    margin: "2%",
    borderWidth: 1,
    borderRadius: 20,
    alignItems: "center",
    flexDirection: "row",
    padding: "1%",
  },
  input: {
    width: wp("70%"),
    height: hp("7%"),
  },
  inputText: {},
  fView: {
    width: wp("88%"),
    alignItems: "flex-end",
  },
  btn: {
    width: wp("90%"),
    height: hp("7%"),
    backgroundColor: COLORS.bgColor,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 20,
  },
  btnText: {
    fontSize: 16,
    fontWeight: "800",
    color: "white",
  },
  nextBtn: {
    width: wp("90%"),
    alignItems: "center",
    marginTop: hp("3%"),
  },
  nextText: {
    fontSize: 16,
  },
});
