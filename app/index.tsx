import React, { useState } from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

const Index = () => {
  const [display, setDisplay] = useState('');

  const handlePress = (value: string) => {
    if (value === '%') value = '/'; // ✅ Change % to division
    setDisplay(display + value);
  };

  const handleDelete = () => {
    setDisplay(display.slice(0, -1));
  };

  const handleEqual = () => {
    try {
      const expression = display;
      const result = Function(`'use strict'; return (${expression})`)(); // ✅ Handles all calculations
      setDisplay(result.toString());
    } catch (error) {
      setDisplay("Error");
    }
  };

  return (
    <View style={styles.container}>
      {/* Display */}
      <View style={styles.displayContainer}>
        <Text style={styles.displayText}>{display || "0"}</Text>
      </View>

      {/* First Row */}
      <View style={styles.row}>
        <TouchableOpacity style={styles.circle} onPress={() => handlePress('7')}><Text style={styles.number}>7</Text></TouchableOpacity>
        <TouchableOpacity style={styles.circle} onPress={() => handlePress('8')}><Text style={styles.number}>8</Text></TouchableOpacity>
        <TouchableOpacity style={styles.circle} onPress={() => handlePress('9')}><Text style={styles.number}>9</Text></TouchableOpacity>
        <TouchableOpacity style={[styles.circle, styles.operatorCircle]} onPress={() => handlePress('+')}><Text style={styles.number}>+</Text></TouchableOpacity>
      </View>

      {/* Second Row */}
      <View style={styles.row}>
        <TouchableOpacity style={styles.circle} onPress={() => handlePress('4')}><Text style={styles.number}>4</Text></TouchableOpacity>
        <TouchableOpacity style={styles.circle} onPress={() => handlePress('5')}><Text style={styles.number}>5</Text></TouchableOpacity>
        <TouchableOpacity style={styles.circle} onPress={() => handlePress('6')}><Text style={styles.number}>6</Text></TouchableOpacity>
        <TouchableOpacity style={[styles.circle, styles.operatorCircle]} onPress={handleDelete}><Text style={styles.number}>Del</Text></TouchableOpacity>
      </View>

      {/* Third Row */}
      <View style={styles.row}>
        <TouchableOpacity style={styles.circle} onPress={() => handlePress('1')}><Text style={styles.number}>1</Text></TouchableOpacity>
        <TouchableOpacity style={styles.circle} onPress={() => handlePress('2')}><Text style={styles.number}>2</Text></TouchableOpacity>
        <TouchableOpacity style={styles.circle} onPress={() => handlePress('3')}><Text style={styles.number}>3</Text></TouchableOpacity>
        <TouchableOpacity style={[styles.circle, styles.operatorCircle]} onPress={() => handlePress('-')}><Text style={styles.number}>-</Text></TouchableOpacity>
      </View>

      {/* Fourth Row */}
      <View style={styles.row}>
        <TouchableOpacity style={styles.circle} onPress={() => handlePress('0')}><Text style={styles.number}>0</Text></TouchableOpacity>
        <TouchableOpacity style={[styles.circle, styles.operatorCircle]} onPress={() => handlePress('*')}><Text style={styles.number}>×</Text></TouchableOpacity>
        <TouchableOpacity style={[styles.circle, styles.operatorCircle]} onPress={() => handlePress('%')}><Text style={styles.number}>/</Text></TouchableOpacity>
        <TouchableOpacity style={[styles.circle, styles.operatorCircle]} onPress={handleEqual}><Text style={styles.number}>=</Text></TouchableOpacity>
      </View>
    </View>
  );
};

export default Index;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'flex-end',
    alignItems: 'center',
    backgroundColor: '#f5f5f5',
    paddingBottom: 20,
  },
  displayContainer: {
    width: '90%',
    height: 100,
    backgroundColor: '#222',
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'flex-end',
    padding: 10,
    marginBottom: 20,
  },
  displayText: {
    fontSize: 36,
    color: '#fff',
    fontWeight: 'bold',
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '80%',
    marginVertical: 10,
  },
  circle: {
    width: 70,
    height: 70,
    borderRadius: 35,
    borderWidth: 2,
    borderColor: '#000',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'lightgray',
  },
  operatorCircle: {
    backgroundColor: 'yellow',
  },
  number: {
    fontSize: 22,
    fontWeight: 'bold',
  },
});
