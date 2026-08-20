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
  Terms and Conditions for QuickBite
  Last Updated: May 12, 2026

  1. Acceptance of Terms
  By downloading, installing, or using QuickBite, you agree to be bound by these Terms and Conditions. If you do not agree, please do not use the application.

  2. Eligibility & Account Registration
  Student Status: This platform is primarily designed for students. 

  Account Security: You are responsible for maintaining the confidentiality of your login credentials. You must notify us immediately of any unauthorized use of your account.

  Age Requirement: Users must be at least 18 years old. Users under 18 must have parental or guardian consent.

  3. Use of the Service
  Users agree to use the app only for lawful purposes. Prohibited activities include:

  Listing illegal, stolen, or counterfeit goods.

  Harassing other users.

  Using automated bots to scrape data from the platform.

  Posting "academic assistance" services that violate university integrity policies (e.g., ghostwriting).

  4. Buying and Selling (Marketplace Rules)
  Listing Accuracy: Sellers must provide truthful descriptions and clear photos of items.

  Transaction Risks: For peer-to-peer (P2P) transactions, [App Name] acts only as a venue. We are not responsible for the quality, safety, or legality of the items advertised.

  Meeting Safety: For physical exchanges, we strongly recommend meeting in well-lit, public campus areas or designated "Safe Zones."

  5. Payments and Fees
  Payment Methods: We support [Bank Transfer / Debit Card / Mobile Money].

  Service Fees: E-Swap may charge a small commission or transaction fee on sales. These will be clearly displayed before you finalize a transaction.

  Escrow Service: (If applicable) Funds may be held in escrow until the buyer confirms receipt of the item.

  6. Delivery and Logistics
  Campus Delivery: Users must provide accurate hostel, department, or campus landmark details.

  Delivery Windows: Delivery times are estimates and may be affected by school schedules, holidays, or campus restrictions.

  7. Returns and Refunds
  Peer-to-Peer: Sales between students are generally "as-is" unless otherwise stated by the seller.

  Brand Sales: Items sold directly by E-Swap or verified vendors are subject to a [7-day] return policy if the item is defective or not as described.

  8. Intellectual Property
  All content, logos, and software code within the app are the property of E-Swap. Users retain ownership of the photos and descriptions they upload but grant the app a license to display them.

  9. Limitation of Liability
  To the maximum extent permitted by law, E-Swap shall not be liable for any indirect, incidental, or consequential damages resulting from your use of the app, including disputes between users or failed deliveries.

  10. Termination
  We reserve the right to suspend or terminate accounts that violate these terms, engage in fraudulent activity, or bring disrepute to the student community.

  11. Governing Law
  These terms are governed by the laws of the Federal Republic of Nigeria. 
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
