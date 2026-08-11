import { useState, useEffect } from "react";
import { View, Text, Button, StyleSheet } from "react-native";

type Student = {
  name: string;
  matric: string;
};

export default function Hooks() {
  const [name, setName] = useState("");
  const [data, setData] = useState<number[]>([]);
  const [student, setStudent] = useState<Student[]>([]);

  useEffect(() => {
    console.log("Hello there");
  }, [name]);

  return (
    <View style={styles.container}>
      <Text>{name}</Text>
      <Button title="change" onPress={() => setName("Admin")} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
});
