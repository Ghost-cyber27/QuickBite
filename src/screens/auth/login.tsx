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
import { useNavigation, NavigationProp } from "@react-navigation/native";
import { AuthType } from "../../types/types";
import { COLORS } from "../../utils/color";
import { Formik } from "formik";
import { string, object } from "yup";
import { useAuth } from "../../service/AuthContext";
import { Loading } from "../components/components";

type LoginNav = NavigationProp<AuthType, "Login">;

const LoginSchema = object({
  email: string().email("Must be an email").required("Email is required"),
  password: string()
    .min(8, "Password must be at least 8 characters")
    .required("Password is required"),
});

export default function Login() {
  const navigation = useNavigation<LoginNav>();
  const { login, loading } = useAuth();

  if (loading) {
    return <Loading />;
  }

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
          <Formik
            initialValues={{ email: "", password: "" }}
            validationSchema={LoginSchema}
            onSubmit={(values) => {
              console.log(values);
              login(values.email, values.password);
            }}
          >
            {({ errors, touched, handleChange, handleSubmit, values }) => (
              <>
                <View style={styles.content}>
                  <View style={styles.titleView}>
                    <Text style={styles.title}>LOG IN</Text>
                  </View>
                  <View style={styles.inputView}>
                    <TextInput
                      style={styles.input}
                      placeholder="Email..."
                      onChangeText={handleChange("email")}
                    />
                  </View>
                  {touched.email && errors.email && (
                    <Text style={{ color: "red", fontSize: 16 }}>
                      {errors.email}
                    </Text>
                  )}
                  <View style={styles.inputView}>
                    <TextInput
                      style={styles.input}
                      placeholder="Password..."
                      onChangeText={handleChange("password")}
                    />
                  </View>
                  {touched.password && errors.password && (
                    <Text style={{ color: "red", fontSize: 16 }}>
                      {errors.password}
                    </Text>
                  )}
                  <TouchableOpacity
                    style={styles.fView}
                    onPress={() => navigation.navigate("ForgotPassword")}
                  >
                    <Text>Forgot Password ?</Text>
                  </TouchableOpacity>
                  <TouchableOpacity
                    style={styles.btn}
                    onPress={() => handleSubmit()}
                  >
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
              </>
            )}
          </Formik>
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
