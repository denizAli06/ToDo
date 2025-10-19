import React, { useState } from "react";
import { View, Text, TextInput, TouchableOpacity, FlatList, StyleSheet } from "react-native";

function App() {
  const [count, setCount] = useState(0);


  const [text, setText] = useState("");
  const [todos, setTodos] = useState([]);

  const addTodo = () => {
    if (text.trim().length === 0) return;

    const newTodo = { text: text.trim(), done: false };
    setTodos([newTodo, ...todos]);
    setText("");
    setCount(count + 1);
  };

  const toggleTodo = (index) => {
    const updated = [...todos];
    const wasDone = updated[index].done;
    updated[index].done = !wasDone;
    setTodos(updated);

    
    if (wasDone) {
      setCount(count + 1);
    } else {
      setCount(count - 1);
    }
  };

  const renderView = ({ item, index }) => (
    <TouchableOpacity onPress={() => toggleTodo(index)} activeOpacity={0.7}>
      <View style={[styles.todoBox, item.done && styles.todoDone]}>
        <Text
          style={[
            styles.itemText,
            item.done && styles.itemTextDone,
          ]}
        >
          {item.text}
        </Text>
      </View>
    </TouchableOpacity>
  );

  return (
    <View style={styles.mainContainer}>
      <View style={styles.topContainer}>
        <Text style={styles.topText}>Yapılacaklar</Text>
        <Text style={styles.topCount}>{count}</Text>
      </View>

      {todos.length === 0 ? (
        <View style={styles.emptyContainer}>
          <Text style={styles.emptyText}>Henüz bir not eklenmedi</Text>
        </View>
      ) : (
        <FlatList
          data={todos}
          keyExtractor={(_, index) => index.toString()}
          renderItem={renderView}
          contentContainerStyle={{ padding: 10 }}
        />
      )}

      <View style={styles.bottomContainer}>
        <TextInput
          style={styles.input}
          placeholder="Yapılacak..."
          value={text}
          onChangeText={setText}
        />
        <TouchableOpacity style={styles.button} onPress={addTodo} activeOpacity={0.7}>
          <Text style={styles.buttonText}>Ekle</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  mainContainer: {
    backgroundColor: "#1c283e",
    flex: 1,
    marginTop: 25,
  },
  topContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginHorizontal: 10,
  },
  topText: {
    fontWeight: "bold",
    fontSize: 40,
    color: "#ee8f09",
  },
  topCount: {
    color: "#ee8f09",
    fontSize: 45,
  },
  todoBox: {
    backgroundColor: "#ee8f09",
    padding: 15,
    borderRadius: 10,
    marginVertical: 6,
  },
  todoDone: {
    backgroundColor: "#444",
  },
  itemText: {
    color: "white",
    fontSize: 18,
  },
  itemTextDone: {
    textDecorationLine: "line-through",
    color: "#aaa",
  },
  bottomContainer: {
    backgroundColor: "gray",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    margin: 15,
    borderRadius: 15,
    padding: 10,
  },
  input: {
    flex: 0.7,
    backgroundColor: "white",
    borderRadius: 10,
    paddingHorizontal: 10,
    height: 50,
  },
  button: {
    flex: 0.3,
    height: 50,
    borderRadius: 10,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "orange",
  },
  buttonText: {
    color: "white",
    fontWeight: "bold",
    fontSize: 16,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  emptyText: {
    color: "#ccc",
    fontSize: 18,
    fontStyle: "italic",
  },
});

export default App;
