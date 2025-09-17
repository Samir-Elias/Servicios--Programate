import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Modal, Alert, Share } from 'react-native';
import { Card, Button, TextInput, Chip } from 'react-native-paper';
import { deepLinkService } from '../services/DeepLinkService';
import { Business } from '../types';

interface QRGeneratorProps {
  business: Business;
  onClose?: () => void;
}

const QRGenerator: React.FC<QRGeneratorProps> = ({ business, onClose }) => {
  const [selectedModule, setSelectedModule] = useState<string>('');
  const [customText, setCustomText] = useState<string>('');
  const [qrData, setQrData] = useState<string>('');
  const [showQRModal, setShowQRModal] = useState(false);

  const modules = business.modules || ['verduleria', 'ensaladas', 'peluqueria', 'restaurante'];

  const generateQR = () => {
    if (selectedModule) {
      const qrInfo = deepLinkService.generateModuleQRData(business, selectedModule);
      setQrData(qrInfo.qrData);
      setShowQRModal(true);
    } else {
      const qrInfo = deepLinkService.generateBusinessQRData(business);
      setQrData(qrInfo.qrData);
      setShowQRModal(true);
    }
  };

  const shareQR = async () => {
    try {
      const qrInfo = selectedModule 
        ? deepLinkService.generateModuleQRData(business, selectedModule)
        : deepLinkService.generateBusinessQRData(business);

      await Share.share({
        message: `${qrInfo.displayText}\n\n${qrInfo.url}`,
        url: qrInfo.url,
        title: `QR de ${business.name}`,
      });
    } catch (error) {
      Alert.alert('Error', 'No se pudo compartir el QR');
    }
  };

  const copyToClipboard = () => {
    // En React Native necesitarías usar @react-native-clipboard/clipboard
    Alert.alert('Copiado', 'URL copiada al portapapeles');
  };

  const getModuleDisplayName = (module: string): string => {
    const names: { [key: string]: string } = {
      'verduleria': 'Verdulería',
      'ensaladas': 'Ensaladas',
      'peluqueria': 'Peluquería',
      'restaurante': 'Restaurante',
      'reservas': 'Reservas',
    };
    return names[module] || module;
  };

  return (
    <View style={styles.container}>
      <Card style={styles.card}>
        <Card.Content>
          <Text style={styles.title}>Generar QR para Cartel</Text>
          <Text style={styles.subtitle}>
            Los clientes podrán escanear este QR directamente con la cámara de su celular
          </Text>

          {/* Información del negocio */}
          <View style={styles.businessInfo}>
            <Text style={styles.businessName}>{business.name}</Text>
            <Text style={styles.businessDescription}>{business.description}</Text>
          </View>

          {/* Selección de módulo */}
          <View style={styles.moduleSection}>
            <Text style={styles.sectionTitle}>Tipo de QR:</Text>
            
            <View style={styles.moduleOptions}>
              <TouchableOpacity
                style={[
                  styles.moduleOption,
                  !selectedModule && styles.moduleOptionSelected
                ]}
                onPress={() => setSelectedModule('')}
              >
                <Text style={[
                  styles.moduleOptionText,
                  !selectedModule && styles.moduleOptionTextSelected
                ]}>
                  📱 Acceso General
                </Text>
                <Text style={styles.moduleOptionSubtext}>
                  Lleva a la página principal del negocio
                </Text>
              </TouchableOpacity>

              {modules.map((module) => (
                <TouchableOpacity
                  key={module}
                  style={[
                    styles.moduleOption,
                    selectedModule === module && styles.moduleOptionSelected
                  ]}
                  onPress={() => setSelectedModule(module)}
                >
                  <Text style={[
                    styles.moduleOptionText,
                    selectedModule === module && styles.moduleOptionTextSelected
                  ]}>
                    {getModuleIcon(module)} {getModuleDisplayName(module)}
                  </Text>
                  <Text style={styles.moduleOptionSubtext}>
                    Acceso directo al módulo de {getModuleDisplayName(module).toLowerCase()}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>

          {/* Texto personalizado */}
          <View style={styles.customTextSection}>
            <Text style={styles.sectionTitle}>Texto del cartel (opcional):</Text>
            <TextInput
              style={styles.textInput}
              value={customText}
              onChangeText={setCustomText}
              placeholder="Ej: 'Escanea para hacer tu pedido'"
              multiline
              numberOfLines={2}
            />
          </View>

          {/* Botones de acción */}
          <View style={styles.buttonContainer}>
            <Button
              mode="outlined"
              onPress={onClose}
              style={styles.button}
            >
              Cancelar
            </Button>
            <Button
              mode="contained"
              onPress={generateQR}
              style={[styles.button, styles.generateButton]}
            >
              Generar QR
            </Button>
          </View>
        </Card.Content>
      </Card>

      {/* Modal con QR generado */}
      <Modal
        visible={showQRModal}
        transparent={true}
        animationType="slide"
        onRequestClose={() => setShowQRModal(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>QR Generado</Text>
            
            <View style={styles.qrContainer}>
              {/* Aquí iría el componente QR real */}
              <View style={styles.qrPlaceholder}>
                <Text style={styles.qrPlaceholderText}>QR Code</Text>
                <Text style={styles.qrUrl}>{qrData}</Text>
              </View>
            </View>

            <Text style={styles.instructions}>
              Los clientes pueden escanear este QR directamente con la cámara de su celular
            </Text>

            <View style={styles.modalButtons}>
              <Button
                mode="outlined"
                onPress={() => setShowQRModal(false)}
                style={styles.modalButton}
              >
                Cerrar
              </Button>
              <Button
                mode="contained"
                onPress={shareQR}
                style={styles.modalButton}
              >
                Compartir
              </Button>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
};

const getModuleIcon = (module: string): string => {
  const icons: { [key: string]: string } = {
    'verduleria': '🥬',
    'ensaladas': '🥗',
    'peluqueria': '💇',
    'restaurante': '🍽️',
    'reservas': '📅',
  };
  return icons[module] || '📱';
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: '#f5f5f5',
  },
  card: {
    elevation: 4,
    borderRadius: 12,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: '#666',
    marginBottom: 20,
    lineHeight: 22,
  },
  businessInfo: {
    backgroundColor: '#e3f2fd',
    padding: 16,
    borderRadius: 8,
    marginBottom: 20,
  },
  businessName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1976d2',
    marginBottom: 4,
  },
  businessDescription: {
    fontSize: 14,
    color: '#666',
  },
  moduleSection: {
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginBottom: 12,
  },
  moduleOptions: {
    gap: 8,
  },
  moduleOption: {
    padding: 16,
    borderWidth: 2,
    borderColor: '#e0e0e0',
    borderRadius: 8,
    backgroundColor: '#fff',
  },
  moduleOptionSelected: {
    borderColor: '#4caf50',
    backgroundColor: '#e8f5e8',
  },
  moduleOptionText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginBottom: 4,
  },
  moduleOptionTextSelected: {
    color: '#4caf50',
  },
  moduleOptionSubtext: {
    fontSize: 12,
    color: '#666',
  },
  customTextSection: {
    marginBottom: 20,
  },
  textInput: {
    backgroundColor: '#fff',
    borderRadius: 8,
    marginTop: 8,
  },
  buttonContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 12,
  },
  button: {
    flex: 1,
  },
  generateButton: {
    backgroundColor: '#4caf50',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContent: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 24,
    margin: 20,
    width: '90%',
    maxWidth: 400,
    alignItems: 'center',
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 20,
  },
  qrContainer: {
    marginBottom: 20,
  },
  qrPlaceholder: {
    width: 200,
    height: 200,
    backgroundColor: '#f0f0f0',
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#ddd',
    borderStyle: 'dashed',
  },
  qrPlaceholderText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#666',
    marginBottom: 8,
  },
  qrUrl: {
    fontSize: 10,
    color: '#999',
    textAlign: 'center',
    paddingHorizontal: 8,
  },
  instructions: {
    fontSize: 14,
    color: '#666',
    textAlign: 'center',
    marginBottom: 20,
    lineHeight: 20,
  },
  modalButtons: {
    flexDirection: 'row',
    gap: 12,
    width: '100%',
  },
  modalButton: {
    flex: 1,
  },
});

export default QRGenerator;
