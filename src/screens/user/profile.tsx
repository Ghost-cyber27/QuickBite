import { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Modal,
  TextInput,
  ScrollView,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from "react-native-responsive-screen";
import { Ionicons } from "@expo/vector-icons";
import { COLORS } from "../../utils/color";
import { Terms } from "../components/components";
import { useNavigation, NavigationProp } from "@react-navigation/native";
import { AppType } from "../../types/types";
import { useAuth } from "../../service/AuthContext";

type ProfileNav = NavigationProp<AppType, "UserTabs">;

export default function Profile() {
  const [profile, setProfile] = useState(false);
  const [terms, setTerms] = useState(false);
  const [passBtn, setPassBtn] = useState(false);
  const navigation = useNavigation<ProfileNav>();
  const { user, signout } = useAuth();

  // https://github.com/Ghost-cyber27/QuickBite

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <View style={styles.headerIconView}>
          <Ionicons name="person" size={50} />
        </View>
        <Text style={styles.headerText}>{user?.displayName}</Text>
      </View>
      <View style={styles.content}>
        <TouchableOpacity
          style={styles.optionBtn}
          onPress={() => setProfile(true)}
        >
          <Ionicons name="person-add-outline" size={24} />
          <Text style={styles.optionText}>Edit Profile Info</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.optionBtn}
          onPress={() => navigation.navigate("Orders")}
        >
          <Ionicons name="list" size={24} />
          <Text style={styles.optionText}>My Orders</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.optionBtn}
          onPress={() => setTerms(true)}
        >
          <Ionicons name="book-outline" size={24} />
          <Text style={styles.optionText}>Term & Condition</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.logoutBtn} onPress={() => signout()}>
          <Ionicons name="log-out-outline" size={24} color={"white"} />
          <Text style={styles.logoutText}>Log Out</Text>
        </TouchableOpacity>
      </View>
      <Modal visible={profile} animationType="slide">
        <View style={styles.modalView1}>
          <Text style={styles.modalText}>Edit Profile Info</Text>
          <TextInput style={styles.modalInput} placeholder={`Display name`} />
          <TextInput style={styles.modalInput} placeholder={`email`} />
          {passBtn && (
            <>
              <TextInput style={styles.modalInput} placeholder="Old Password" />
              <TextInput style={styles.modalInput} placeholder="New Password" />
            </>
          )}
          {!passBtn && (
            <TouchableOpacity
              style={styles.modalBtn}
              onPress={() => setPassBtn(true)}
            >
              <Text style={styles.modalBtnText}>Change Password</Text>
            </TouchableOpacity>
          )}
          <TouchableOpacity style={styles.modalBtn}>
            <Text style={styles.modalBtnText}>Save</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.modalBtn}
            onPress={() => setProfile(false)}
          >
            <Text style={styles.modalBtnText}>Exit</Text>
          </TouchableOpacity>
        </View>
      </Modal>
      <Modal
        visible={false}
        animationType="slide"
        onRequestClose={() => setTerms(false)}
      >
        <ScrollView contentContainerStyle={styles.modalView2}>
          <Text style={styles.modalText}>Terms and Conditions</Text>
          <Terms />
          <TouchableOpacity
            style={styles.modalBtn}
            onPress={() => setTerms(false)}
          >
            <Text style={styles.modalBtnText}>Exit</Text>
          </TouchableOpacity>
        </ScrollView>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    backgroundColor: "white",
  },
  header: {
    alignItems: "center",
    justifyContent: "center",
    gap: hp("2%"),
  },
  headerIconView: {
    alignItems: "center",
    justifyContent: "center",
    width: wp("40"),
    height: hp("20"),
    borderWidth: 1,
    borderColor: COLORS.altColor,
    borderRadius: 100,
  },
  headerText: {
    fontSize: 20,
    fontWeight: "500",
  },
  content: {
    marginTop: hp("2%"),
    gap: hp("2%"),
  },
  optionBtn: {
    width: wp("90%"),
    height: hp("7%"),
    borderWidth: 1,
    borderColor: COLORS.bgColor,
    borderRadius: 10,
    flexDirection: "row",
    alignItems: "center",
    padding: "2%",
    gap: wp("2%"),
  },
  optionText: {
    fontSize: 16,
  },
  logoutBtn: {
    width: wp("90%"),
    height: hp("7%"),
    borderWidth: 1,
    borderColor: "#b50d0d",
    borderRadius: 10,
    backgroundColor: "#b50d0d",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: wp("2%"),
  },
  logoutText: {
    fontSize: 16,
    fontWeight: "600",
    color: "white",
  },
  modalView1: {
    flex: 1,
    backgroundColor: "white",
    padding: "3%",
    alignItems: "center",
  },
  modalText: {
    fontSize: 20,
    fontWeight: "600",
  },
  modalBtn: {
    width: wp("80%"),
    height: hp("7%"),
    backgroundColor: COLORS.bgColor,
    margin: "1%",
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 20,
  },
  modalBtnText: {
    fontSize: 16,
    fontWeight: "700",
    color: "white",
  },
  modalInput: {
    width: wp("80%"),
    height: hp("7%"),
    borderRadius: 20,
    borderWidth: 1,
    borderColor: COLORS.altColor,
    margin: "2%",
  },
  modalView2: {
    flex: 1,
    backgroundColor: "white",
    padding: "3%",
    alignItems: "center",
  },
});
