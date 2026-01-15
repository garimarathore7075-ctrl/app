import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  SafeAreaView,
  StatusBar,
  Platform,
} from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';

interface HistoryItem {
  expression: string;
  result: string;
}

export default function Calculator() {
  const [expression, setExpression] = useState('0');
  const [result, setResult] = useState('');
  const [history, setHistory] = useState<HistoryItem[]>([]);
  const [showHistory, setShowHistory] = useState(false);

  const handleNumberPress = (num: string) => {
    if (expression === '0') {
      setExpression(num);
    } else {
      setExpression(expression + num);
    }
  };

  const handleOperatorPress = (operator: string) => {
    const lastChar = expression[expression.length - 1];
    // Don't add operator if last character is already an operator
    if (['+', '-', '*', '/', '%'].includes(lastChar)) {
      setExpression(expression.slice(0, -1) + operator);
    } else {
      setExpression(expression + operator);
    }
  };

  const handleDecimalPress = () => {
    // Check if current number already has a decimal
    const parts = expression.split(/[\+\-\*\/\%]/);
    const lastPart = parts[parts.length - 1];
    if (!lastPart.includes('.')) {
      setExpression(expression + '.');
    }
  };

  const handleClear = () => {
    setExpression('0');
    setResult('');
  };

  const handleDelete = () => {
    if (expression.length > 1) {
      setExpression(expression.slice(0, -1));
    } else {
      setExpression('0');
    }
  };

  const handleEquals = () => {
    try {
      // Replace % with /100 for percentage calculation
      let evalExpression = expression.replace(/%/g, '/100');
      
      // Evaluate the expression
      const calculatedResult = eval(evalExpression);
      const resultString = calculatedResult.toString();
      
      setResult(resultString);
      
      // Add to history
      setHistory([
        { expression: expression, result: resultString },
        ...history,
      ]);
      
      // Set expression to result for continued calculation
      setExpression(resultString);
    } catch (error) {
      setResult('Error');
    }
  };

  const clearHistory = () => {
    setHistory([]);
  };

  const Button = ({
    text,
    onPress,
    type = 'number',
  }: {
    text: string;
    onPress: () => void;
    type?: 'number' | 'operator' | 'special' | 'equals';
  }) => {
    return (
      <TouchableOpacity
        style={[
          styles.button,
          type === 'operator' && styles.operatorButton,
          type === 'special' && styles.specialButton,
          type === 'equals' && styles.equalsButton,
        ]}
        onPress={onPress}
        activeOpacity={0.7}
      >
        <Text
          style={[
            styles.buttonText,
            (type === 'operator' || type === 'equals') && styles.operatorButtonText,
          ]}
        >
          {text}
        </Text>
      </TouchableOpacity>
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#F5E6D3" />
      
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Calculator</Text>
        <TouchableOpacity
          onPress={() => setShowHistory(!showHistory)}
          style={styles.historyButton}
        >
          <MaterialCommunityIcons name="history" size={24} color="#8B7355" />
        </TouchableOpacity>
      </View>

      {/* History Section */}
      {showHistory && (
        <View style={styles.historySection}>
          <View style={styles.historyHeader}>
            <Text style={styles.historyTitle}>History</Text>
            <TouchableOpacity onPress={clearHistory}>
              <Text style={styles.clearHistoryText}>Clear</Text>
            </TouchableOpacity>
          </View>
          <ScrollView style={styles.historyList}>
            {history.length === 0 ? (
              <Text style={styles.noHistoryText}>No history yet</Text>
            ) : (
              history.map((item, index) => (
                <View key={index} style={styles.historyItem}>
                  <Text style={styles.historyExpression}>{item.expression}</Text>
                  <Text style={styles.historyResult}>= {item.result}</Text>
                </View>
              ))
            )}
          </ScrollView>
        </View>
      )}

      {/* Display Section */}
      <View style={styles.display}>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.displayScroll}
        >
          <Text style={styles.expression} numberOfLines={1}>
            {expression}
          </Text>
        </ScrollView>
        {result !== '' && (
          <Text style={styles.result} numberOfLines={1}>
            = {result}
          </Text>
        )}
      </View>

      {/* Buttons Section */}
      <View style={styles.buttonsContainer}>
        {/* Row 1 */}
        <View style={styles.buttonRow}>
          <Button text="C" onPress={handleClear} type="special" />
          <Button text="⌫" onPress={handleDelete} type="special" />
          <Button text="%" onPress={() => handleOperatorPress('%')} type="operator" />
          <Button text="÷" onPress={() => handleOperatorPress('/')} type="operator" />
        </View>

        {/* Row 2 */}
        <View style={styles.buttonRow}>
          <Button text="7" onPress={() => handleNumberPress('7')} />
          <Button text="8" onPress={() => handleNumberPress('8')} />
          <Button text="9" onPress={() => handleNumberPress('9')} />
          <Button text="×" onPress={() => handleOperatorPress('*')} type="operator" />
        </View>

        {/* Row 3 */}
        <View style={styles.buttonRow}>
          <Button text="4" onPress={() => handleNumberPress('4')} />
          <Button text="5" onPress={() => handleNumberPress('5')} />
          <Button text="6" onPress={() => handleNumberPress('6')} />
          <Button text="-" onPress={() => handleOperatorPress('-')} type="operator" />
        </View>

        {/* Row 4 */}
        <View style={styles.buttonRow}>
          <Button text="1" onPress={() => handleNumberPress('1')} />
          <Button text="2" onPress={() => handleNumberPress('2')} />
          <Button text="3" onPress={() => handleNumberPress('3')} />
          <Button text="+" onPress={() => handleOperatorPress('+')} type="operator" />
        </View>

        {/* Row 5 */}
        <View style={styles.buttonRow}>
          <View style={styles.zeroButtonContainer}>
            <TouchableOpacity
              style={styles.zeroButton}
              onPress={() => handleNumberPress('0')}
              activeOpacity={0.7}
            >
              <Text style={styles.buttonText}>0</Text>
            </TouchableOpacity>
          </View>
          <Button text="." onPress={handleDecimalPress} />
          <Button text="=" onPress={handleEquals} type="equals" />
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5E6D3', // Beige background
    paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight : 0,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 16,
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: '600',
    color: '#5C4A3A',
  },
  historyButton: {
    padding: 8,
  },
  historySection: {
    backgroundColor: '#EDD9C0',
    maxHeight: 200,
    borderBottomWidth: 1,
    borderBottomColor: '#D4C4AE',
  },
  historyHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#D4C4AE',
  },
  historyTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#5C4A3A',
  },
  clearHistoryText: {
    fontSize: 14,
    color: '#8B7355',
  },
  historyList: {
    paddingHorizontal: 20,
  },
  historyItem: {
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#E5D5BF',
  },
  historyExpression: {
    fontSize: 16,
    color: '#5C4A3A',
    marginBottom: 4,
  },
  historyResult: {
    fontSize: 18,
    fontWeight: '600',
    color: '#8B7355',
  },
  noHistoryText: {
    fontSize: 14,
    color: '#A39382',
    textAlign: 'center',
    paddingVertical: 24,
  },
  display: {
    padding: 24,
    minHeight: 140,
    justifyContent: 'flex-end',
    backgroundColor: '#F5E6D3',
  },
  displayScroll: {
    flexGrow: 1,
    justifyContent: 'flex-end',
  },
  expression: {
    fontSize: 42,
    fontWeight: '400',
    color: '#5C4A3A',
    textAlign: 'right',
    minWidth: '100%',
  },
  result: {
    fontSize: 28,
    fontWeight: '300',
    color: '#8B7355',
    textAlign: 'right',
    marginTop: 8,
  },
  buttonsContainer: {
    flex: 1,
    padding: 16,
    gap: 12,
  },
  buttonRow: {
    flexDirection: 'row',
    gap: 12,
    flex: 1,
  },
  button: {
    flex: 1,
    backgroundColor: '#EDD9C0',
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    minHeight: 70,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  operatorButton: {
    backgroundColor: '#D4C4AE',
  },
  specialButton: {
    backgroundColor: '#C9B89A',
  },
  equalsButton: {
    backgroundColor: '#8B7355',
  },
  buttonText: {
    fontSize: 28,
    fontWeight: '500',
    color: '#5C4A3A',
  },
  operatorButtonText: {
    color: '#FFFFFF',
    fontWeight: '600',
  },
  zeroButtonContainer: {
    flex: 2,
    marginRight: 12,
  },
  zeroButton: {
    flex: 1,
    backgroundColor: '#EDD9C0',
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    minHeight: 70,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
});
