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

export default function Signup() {
  const [option, setOption] = useState(false);

  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS == "ios" ? "padding" : "height"}
    >
      <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
        <ScrollView contentContainerStyle={styles.container}>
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
              <Text style={styles.optionText}>Restuarant</Text>
            </TouchableOpacity>
          </View>
          {option ? (
            <>
              <View>
                <View>
                  <Text>Sign Up User</Text>
                </View>
              </View>
            </>
          ) : (
            <>
              <View>
                <View>
                  <Text>Sign Up Restuarant</Text>
                </View>
              </View>
            </>
          )}
          <TouchableOpacity>
            <Text>
              Already have an account,{" "}
              <Text style={{ color: "blue", fontWeight: "600" }}>Log in</Text>
            </Text>
          </TouchableOpacity>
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
});
