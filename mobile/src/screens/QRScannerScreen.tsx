import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Text, Card } from 'react-native-paper';

const QRScannerScreen: React.FC = () => {
  return (
    <View style={styles.container}>
      <Text variant="headlineMedium" style={styles.title}>
        Escanear QR
      </Text>
      <Card style={styles.card}>
        <Card.Content>
          <Text>Escáner de códigos QR</Text>
        </Card.Content>
      </Card>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#f9fafb',
  },
  title: {
    fontWeight: 'bold',
    marginBottom: 20,
  },
  card: {
    elevation: 4,
  },
});

export default QRScannerScreen;
