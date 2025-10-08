import { useState } from "react";
import { StyleSheet, Text, View, TextInput, Button } from "react-native";

export default function App() {
  const [grade, setGrade] = useState("");
  const [result, setResult] = useState("");

  //Function using switch
  const evaluateGrade = (grade: string) => {
    let message;
    switch (grade.toUpperCase()) {
      case "A": 
        message = "Excellent";
        break;
      case "B": 
        message = "Good";
        break;
      case "C": 
        message = "Average";
        break;
      case "D": 
        message = "Poor";
        break;
      case "F": 
        message = "Fail";
        break;
      default: message = "Invalid grade";
    }
    return message;
  };

  const handleEvaluate = () => {
    const evaluation = evaluateGrade(grade);
    setResult(evaluation);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Grade Evaluator</Text>

      <TextInput
        style={styles.input}
        placeholder="Enter grade (A-F)"
        value={grade}
        onChangeText={setGrade}
      />

      <Button title="Evaluate" onPress={handleEvaluate}/>

      <Text style={styles.result}>Result: {result}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f2f2f2',
    padding: 20,
  },

  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
  },

  input: {
    borderWidth: 1,
    borderColor: '#333',
    padding: 10,
    width: 200,
    marginBottom: 10,
    backgroundColor: '#fff',
    borderRadius: 8,
    textAlign: 'center',
  },

  result: {
    marginTop: 20,
    fontSize: 18,
    fontWeight: '500',
  },
});
