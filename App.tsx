import React, { useState } from 'react';
import { View, Text, TextInput, Button, FlatList, StyleSheet, Pressable } from 'react-native';

interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  course: string;
}

const App: React.FC = () => {
  const [dishName, setDishName] = useState('');
  const [description, setDescription] = useState('');
  const [price, setPrice] = useState('');
  const [course, setCourse] = useState('Starter');
  const [menuItems, setMenuItems] = useState<MenuItem[]>([]);

  const handleAddDish = () => {
    if (!dishName.trim() || !price.trim()) {
      return;
    }

    const newItem: MenuItem = {
      id: Date.now().toString(),
      name: dishName,
      description,
      price: parseFloat(price),
      course,
    };

    setMenuItems((prev) => [...prev, newItem]);
    setDishName('');
    setDescription('');
    setPrice('');
    setCourse('Starter');
  };

  const renderItem = ({ item }: { item: MenuItem }) => (
    <View style={styles.item}>
      <Text style={styles.itemName}>{item.name}</Text>
      {item.description ? <Text>{item.description}</Text> : null}
      <Text>Course: {item.course}</Text>
      <Text>Price: ${item.price.toFixed(2)}</Text>
    </View>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Chef Christoffel Menu</Text>

      {/* Dish Name */}
      <TextInput
        style={styles.input}
        placeholder="Dish Name"
        value={dishName}
        onChangeText={setDishName}
      />

      {/* Description */}
      <TextInput
        style={styles.input}
        placeholder="Description"
        value={description}
        onChangeText={setDescription}
      />

      {/* Price */}
      <TextInput
        style={styles.input}
        placeholder="Price"
        value={price}
        onChangeText={setPrice}
        keyboardType="numeric"
      />

      {/* Course Selector */}
      <Text style={styles.label}>Select Course:</Text>
      <View style={styles.courseContainer}>
        {['Starter', 'Main', 'Dessert'].map((option) => (
          <Pressable
            key={option}
            style={[
              styles.courseButton,
              course === option && styles.courseButtonSelected,
            ]}
            onPress={() => setCourse(option)}
          >
            <Text
              style={[
                styles.courseText,
                course === option && styles.courseTextSelected,
              ]}
            >
              {option}
            </Text>
          </Pressable>
        ))}
      </View>

      {/* Add Dish Button */}
      <Button title="Add Dish" onPress={handleAddDish} />

      {/* Total */}
      <Text style={styles.total}>Total Items: {menuItems.length}</Text>

      {/* List */}
      <FlatList
        data={menuItems}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#f8f8f8',
  },
  title: {
    fontSize: 24,
    marginBottom: 20,
    fontWeight: 'bold',
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    marginBottom: 10,
    padding: 8,
    borderRadius: 4,
  },
  label: {
    fontWeight: 'bold',
    marginTop: 10,
    marginBottom: 5,
  },
  courseContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 15,
  },
  courseButton: {
    flex: 1,
    borderWidth: 1,
    borderColor: '#188d2aff',
    padding: 8,
    marginHorizontal: 3,
    borderRadius: 5,
    alignItems: 'center',
  },
  courseButtonSelected: {
    backgroundColor: '#188d2aff',
  },
  courseText: {
    color: '#000',
  },
  courseTextSelected: {
    color: '#fff',
    fontWeight: 'bold',
  },
  total: {
    fontWeight: 'bold',
    marginTop: 10,
  },
  item: {
    padding: 10,
    borderBottomColor: '#188d2aff',
    borderBottomWidth: 1,
    marginBottom: 5,
  },
  itemName: {
    fontWeight: 'bold',
  },
});

export default App;
