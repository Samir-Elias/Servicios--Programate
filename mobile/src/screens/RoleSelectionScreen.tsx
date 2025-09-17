import React from 'react';
import { View, StyleSheet, TouchableOpacity, ImageBackground } from 'react-native';
import { Text, Card, Button } from 'react-native-paper';
import { useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { RootStackParamList } from '../types';
import { UserRole } from '../types/auth';

type RoleSelectionNavigationProp = StackNavigationProp<RootStackParamList, 'RoleSelection'>;

const RoleSelectionScreen: React.FC = () => {
  const navigation = useNavigation<RoleSelectionNavigationProp>();

  const handleRoleSelection = (role: UserRole) => {
    if (role === UserRole.CLIENT) {
      // Cliente va directo a escanear QR
      navigation.navigate('QRScanner');
    } else {
      // Admin y Proveedor van a login
      navigation.navigate('Login', { role });
    }
  };

  const roles = [
    {
      role: UserRole.CLIENT,
      title: 'Soy Cliente',
      description: 'Quiero comprar en negocios locales',
      icon: '🛒',
      color: '#22c55e',
      action: 'Escanear QR y Comprar'
    },
    {
      role: UserRole.PROVIDER,
      title: 'Soy Proveedor',
      description: 'Tengo un negocio y quiero vender online',
      icon: '🏪',
      color: '#3b82f6',
      action: 'Gestionar mi Negocio'
    },
    {
      role: UserRole.ADMIN,
      title: 'Soy Administrador',
      description: 'Gestiono la plataforma prograMate',
      icon: '⚙️',
      color: '#8b5cf6',
      action: 'Panel de Administración'
    }
  ];

  return (
    <View style={styles.container}>
      <ImageBackground
        source={{ uri: 'https://via.placeholder.com/800x600/22c55e/ffffff?text=prograMate' }}
        style={styles.background}
        imageStyle={styles.backgroundImage}
      >
        <View style={styles.overlay}>
          {/* Header */}
          <View style={styles.header}>
            <Text style={styles.logo}>prograMate</Text>
            <Text style={styles.subtitle}>
              Plataforma modular para negocios locales
            </Text>
          </View>

          {/* Role Selection Cards */}
          <View style={styles.rolesContainer}>
            {roles.map((roleInfo) => (
              <Card
                key={roleInfo.role}
                style={[styles.roleCard, { borderLeftColor: roleInfo.color }]}
                onPress={() => handleRoleSelection(roleInfo.role)}
              >
                <Card.Content style={styles.roleContent}>
                  <View style={styles.roleHeader}>
                    <Text style={styles.roleIcon}>{roleInfo.icon}</Text>
                    <View style={styles.roleInfo}>
                      <Text style={styles.roleTitle}>{roleInfo.title}</Text>
                      <Text style={styles.roleDescription}>
                        {roleInfo.description}
                      </Text>
                    </View>
                  </View>
                  
                  <View style={styles.roleAction}>
                    <Text style={[styles.actionText, { color: roleInfo.color }]}>
                      {roleInfo.action}
                    </Text>
                    <Text style={styles.arrow}>→</Text>
                  </View>
                </Card.Content>
              </Card>
            ))}
          </View>

          {/* Footer */}
          <View style={styles.footer}>
            <Text style={styles.footerText}>
              ¿Nuevo en prograMate? Selecciona tu rol para comenzar
            </Text>
          </View>
        </View>
      </ImageBackground>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  background: {
    flex: 1,
  },
  backgroundImage: {
    opacity: 0.1,
  },
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(255, 255, 255, 0.95)',
    padding: 20,
  },
  header: {
    alignItems: 'center',
    marginTop: 60,
    marginBottom: 40,
  },
  logo: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#22c55e',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: '#666',
    textAlign: 'center',
  },
  rolesContainer: {
    flex: 1,
    gap: 16,
  },
  roleCard: {
    borderLeftWidth: 4,
    elevation: 4,
    borderRadius: 12,
  },
  roleContent: {
    padding: 20,
  },
  roleHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  roleIcon: {
    fontSize: 40,
    marginRight: 16,
  },
  roleInfo: {
    flex: 1,
  },
  roleTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 4,
  },
  roleDescription: {
    fontSize: 14,
    color: '#666',
    lineHeight: 20,
  },
  roleAction: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  actionText: {
    fontSize: 16,
    fontWeight: '600',
  },
  arrow: {
    fontSize: 20,
    color: '#999',
  },
  footer: {
    alignItems: 'center',
    marginTop: 20,
    marginBottom: 40,
  },
  footerText: {
    fontSize: 14,
    color: '#999',
    textAlign: 'center',
  },
});

export default RoleSelectionScreen;
