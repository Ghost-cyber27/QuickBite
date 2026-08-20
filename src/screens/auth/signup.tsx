import { useState } from "react";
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
import { COLORS } from "../../utils/color";
import { Ionicons, AntDesign } from "@expo/vector-icons";
import { useNavigation, NavigationProp } from "@react-navigation/native";
import { AuthType } from "../../types/types";
import { useAuth } from "../../service/AuthContext";
import { Loading } from "../components/components";

type SignupNav = NavigationProp<AuthType, "Signup">;

export default function Signup() {
  const [option, setOption] = useState(false);
  const [seePass, setSeePass] = useState(true);
  const navigation = useNavigation<SignupNav>();
  const { loading, signupRestuarant, signupUser } = useAuth();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  if (loading) {
    return <Loading />;
  }

  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS == "ios" ? "padding" : "height"}
    >
      <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
        <ScrollView
          contentContainerStyle={styles.container}
          keyboardShouldPersistTaps="always"
        >
          <Image
            style={styles.img}
            source={require("../../../assets/quickbite_icon.png")}
          />
          <View style={styles.options}>
            <TouchableOpacity
              style={[
                styles.optionBtn1,
                { borderColor: option ? "white" : COLORS.altColor },
              ]}
              onPress={() => setOption(false)}
            >
              <Text style={styles.optionText}>User</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[
                styles.optionBtn2,
                { borderColor: option ? COLORS.altColor : "white" },
              ]}
              onPress={() => setOption(true)}
            >
              <Text style={styles.optionText}>Restaurant</Text>
            </TouchableOpacity>
          </View>
          {option ? (
            <>
              <View style={styles.content}>
                <View style={styles.titleView}>
                  <Text style={styles.title}>Sign Up Restaurant</Text>
                </View>
                <View style={styles.inputView}>
                  <AntDesign
                    name="shop"
                    size={24}
                    color={`${COLORS.altColor}`}
                  />
                  <TextInput
                    style={styles.input}
                    placeholder="Restaurant Name..."
                    onChangeText={(text) => setName(text)}
                  />
                </View>
                <View style={styles.inputView}>
                  <AntDesign
                    name="mail"
                    size={24}
                    color={`${COLORS.altColor}`}
                  />
                  <TextInput
                    style={styles.input}
                    placeholder="Email..."
                    onChangeText={(text) => setEmail(text)}
                  />
                </View>
                <View style={styles.inputView}>
                  <Ionicons
                    name="lock-closed"
                    size={24}
                    color={`${COLORS.altColor}`}
                  />
                  <TextInput
                    style={styles.input}
                    placeholder="Password..."
                    secureTextEntry={seePass}
                    onChangeText={(text) => setPassword(text)}
                  />
                  {seePass ? (
                    <Ionicons
                      name="eye-off"
                      size={24}
                      onPress={() => setSeePass(false)}
                    />
                  ) : (
                    <Ionicons
                      name="eye"
                      size={24}
                      onPress={() => setSeePass(true)}
                    />
                  )}
                </View>
                <TouchableOpacity
                  style={styles.btn}
                  onPress={() => signupRestuarant(name, email, password)}
                >
                  <Text style={styles.btnText}>Sign Up</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={styles.nextBtn}
                  onPress={() => navigation.navigate("Login")}
                >
                  <Text style={styles.nextText}>
                    Already have an account,{" "}
                    <Text style={{ color: "blue", fontWeight: "600" }}>
                      Log in
                    </Text>
                  </Text>
                </TouchableOpacity>
              </View>
            </>
          ) : (
            <>
              <View style={styles.content}>
                <View style={styles.titleView}>
                  <Text style={styles.title}>Sign Up User</Text>
                </View>
                <View style={styles.inputView}>
                  <Ionicons
                    name="person"
                    size={24}
                    color={`${COLORS.altColor}`}
                  />
                  <TextInput
                    style={styles.input}
                    placeholder="Full Name..."
                    onChangeText={(text) => setName(text)}
                  />
                </View>
                <View style={styles.inputView}>
                  <Ionicons
                    name="mail"
                    size={24}
                    color={`${COLORS.altColor}`}
                  />
                  <TextInput
                    style={styles.input}
                    placeholder="Email..."
                    onChangeText={(text) => setEmail(text)}
                  />
                </View>
                <View style={styles.inputView}>
                  <AntDesign
                    name="lock"
                    size={24}
                    color={`${COLORS.altColor}`}
                  />
                  <TextInput
                    style={styles.input}
                    placeholder="Password..."
                    secureTextEntry={seePass}
                    onChangeText={(text) => setPassword(text)}
                  />
                  {seePass ? (
                    <Ionicons
                      name="eye-off"
                      size={24}
                      onPress={() => setSeePass(false)}
                    />
                  ) : (
                    <Ionicons
                      name="eye"
                      size={24}
                      onPress={() => setSeePass(true)}
                    />
                  )}
                </View>
                <TouchableOpacity
                  style={styles.btn}
                  onPress={() => signupUser(name, email, password)}
                >
                  <Text style={styles.btnText}>Sign Up</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={styles.nextBtn}
                  onPress={() => navigation.navigate("Login")}
                >
                  <Text style={styles.nextText}>
                    Already have an account,{" "}
                    <Text style={{ color: "blue", fontWeight: "600" }}>
                      Log in
                    </Text>
                  </Text>
                </TouchableOpacity>
              </View>
            </>
          )}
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
  img: {
    width: wp("50%"),
    height: hp("20%"),
  },
  options: {
    flexDirection: "row",
    gap: wp("1%"),
  },
  optionBtn1: {
    width: wp("20%"),
    height: hp("5%"),
    alignItems: "center",
    justifyContent: "center",
    borderBottomWidth: 1,
  },
  optionBtn2: {
    width: wp("22%"),
    height: hp("5%"),
    alignItems: "center",
    justifyContent: "center",
    borderBottomWidth: 1,
  },
  optionText: {
    fontSize: 16,
    fontWeight: "500",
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
