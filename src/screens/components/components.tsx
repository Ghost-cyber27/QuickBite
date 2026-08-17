import {
  View,
  Text,
  Modal,
  Button,
  StyleSheet,
  ActivityIndicator,
} from "react-native";
import { useState } from "react";
import { Image } from "expo-image";
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from "react-native-responsive-screen";

export function Processing() {
  const [pressed, setPressed] = useState(false);
  return (
    <View style={styles.container}>
      <Button title="Process" onPress={() => setPressed(true)} />
      {pressed ? (
        <ActivityIndicator size={"large"} color={"red"} />
      ) : (
        <Text>Nothing to see</Text>
      )}
    </View>
  );
}

export function Info() {
  const [visible, setVisible] = useState(false);

  return (
    <View style={styles.container}>
      <Button title="press" onPress={() => setVisible(true)} />
      <Modal visible={visible} animationType="slide" transparent>
        <View style={styles.modalView}>
          <Text>Hello, this is a modal</Text>
          <Button title="back" onPress={() => setVisible(false)} />
        </View>
      </Modal>
    </View>
  );
}

export function Loading() {
  return (
    <View style={styles.container}>
      <Image
        source={require("../../../assets/eating.gif")}
        style={styles.image}
      />
    </View>
  );
}

export function Terms() {
  const terms: string = `
  lskndlvnsldvnlsdnvlsdnlvsndlnsdnlsndb
  `;
  return <Text>{terms}</Text>;
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "white",
    alignItems: "center",
    justifyContent: "center",
  },
  modalView: {
    width: "50%",
    height: "20%",
    borderRadius: 10,
    borderWidth: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  modalText: {
    fontSize: 20,
    fontWeight: "600",
  },
  image: {
    width: wp("40%"),
    height: hp("20%"),
  },
});
