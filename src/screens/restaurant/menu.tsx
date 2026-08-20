import { useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  TextInput,
  StyleSheet,
  Image,
  Modal,
  KeyboardAvoidingView,
  ScrollView,
  Platform,
  Keyboard,
  TouchableWithoutFeedback,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { COLORS } from "../../utils/color";
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from "react-native-responsive-screen";
import { Loading } from "../components/components";
import { uploadImg, pickImage } from "../../utils/functions";

export default function PostMenu() {
  const [img, setImg] = useState();
  const [pressed, setPressed] = useState(false);
  const [loading, setLoading] = useState(false);
  const [imgUri, setImgUri] = useState("");

  const uploadingImage = () => {};

  if (loading) {
    return <Loading />;
  }

  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS == "ios" ? "padding" : "height"}
    >
      <SafeAreaView style={{ flex: 1, backgroundColor: "white" }}>
        <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
          <ScrollView contentContainerStyle={styles.container}>
            <Text style={styles.title}>Post Your Menu</Text>
            <TouchableOpacity style={styles.imgView}>
              {img ? (
                <Image style={styles.img} />
              ) : (
                <Ionicons name="image-sharp" size={100} />
              )}
            </TouchableOpacity>
            <View style={styles.content}>
              <TextInput style={styles.textInput} placeholder="Menu Name..." />
              <TextInput
                style={styles.textInput}
                placeholder="Price..."
                keyboardType="decimal-pad"
              />
              <TextInput
                style={styles.textInput}
                placeholder="Description..."
              />
              <TouchableOpacity style={styles.btn} onPress={uploadingImage}>
                <Text style={styles.btnText}>Post Menu</Text>
              </TouchableOpacity>
            </View>
          </ScrollView>
        </TouchableWithoutFeedback>
      </SafeAreaView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "white",
    alignItems: "center",
  },
  title: {
    fontSize: 40,
    fontWeight: "600",
  },
  imgView: {
    width: wp("90%"),
    height: hp("40%"),
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1,
    borderRadius: 10,
    borderColor: COLORS.altColor,
  },
  img: {
    width: wp("90%"),
    height: hp("40%"),
    borderRadius: 10,
  },
  content: {
    margin: "5%",
    gap: hp("2%"),
  },
  textInput: {
    width: wp("90%"),
    height: hp("7%"),
    borderWidth: 2,
    borderRadius: 20,
    borderColor: COLORS.altColor,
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
    fontWeight: "500",
    color: "white",
  },
});
