import React, { useState } from 'react';
import { View, StyleSheet, ScrollView, Alert } from 'react-native';
import { Text, Card, Button, Chip, Modal, Portal, TextInput } from 'react-native-paper';
import { Product } from '../types';
import { usePeluqueriaReservas } from '../contexts/PeluqueriaReservasContext';

interface PeluqueriaCalendarProps {
  service: Product;
  visible: boolean;
  onClose: () => void;
  onConfirm: (date: string, time: string, notes?: string) => void;
}

const PeluqueriaCalendar: React.FC<PeluqueriaCalendarProps> = ({
  service,
  visible,
  onClose,
  onConfirm
}) => {
  const { getAvailableTimes, addReserva } = usePeluqueriaReservas();
  const [selectedDate, setSelectedDate] = useState<string>('');
  const [selectedTime, setSelectedTime] = useState<string>('');
  const [notes, setNotes] = useState<string>('');

  // Generar fechas para los próximos 30 días
  const generateDates = () => {
    const dates = [];
    const today = new Date();
    
    for (let i = 0; i < 30; i++) {
      const date = new Date(today);
      date.setDate(today.getDate() + i);
      dates.push({
        date: date.toISOString().split('T')[0],
        day: date.getDate(),
        month: date.toLocaleDateString('es-ES', { month: 'short' }),
        weekday: date.toLocaleDateString('es-ES', { weekday: 'short' })
      });
    }
    
    return dates;
  };

  const dates = generateDates();
  const availableTimes = selectedDate ? getAvailableTimes(selectedDate, getServiceDuration(service)) : [];

  const getServiceDuration = (service: Product): number => {
    // Duración en minutos según el tipo de servicio
    switch (service.name.toLowerCase()) {
      case 'corte masculino':
        return 30;
      case 'corte femenino':
        return 45;
      case 'tintura':
        return 120;
      case 'peinado para eventos':
        return 90;
      case 'tratamiento capilar':
        return 60;
      case 'arreglo de barba':
        return 20;
      default:
        return 30;
    }
  };

  const handleDateSelect = (date: string) => {
    setSelectedDate(date);
    setSelectedTime(''); // Reset time when date changes
  };

  const handleTimeSelect = (time: string) => {
    setSelectedTime(time);
  };

  const handleConfirm = () => {
    if (!selectedDate || !selectedTime) {
      Alert.alert('Error', 'Por favor selecciona una fecha y hora');
      return;
    }

    addReserva(service, selectedDate, selectedTime, getServiceDuration(service), notes);
    onConfirm(selectedDate, selectedTime, notes);
    onClose();
    
    // Reset form
    setSelectedDate('');
    setSelectedTime('');
    setNotes('');
  };

  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr);
    return date.toLocaleDateString('es-ES', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  return (
    <Portal>
      <Modal visible={visible} onDismiss={onClose} contentContainerStyle={styles.modalContainer}>
        <Card style={styles.modalCard}>
          <Card.Content>
            <Text variant="headlineSmall" style={styles.title}>
              📅 Agendar {service.name}
            </Text>
            <Text variant="bodyMedium" style={styles.serviceInfo}>
              Duración: {getServiceDuration(service)} minutos
            </Text>
            <Text variant="bodyMedium" style={styles.servicePrice}>
              Precio: ${service.price}
            </Text>

            {/* Selección de fecha */}
            <Text variant="titleMedium" style={styles.sectionTitle}>
              Selecciona una fecha:
            </Text>
            <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.datesContainer}>
              {dates.map((date) => (
                <Button
                  key={date.date}
                  mode={selectedDate === date.date ? 'contained' : 'outlined'}
                  onPress={() => handleDateSelect(date.date)}
                  style={[
                    styles.dateButton,
                    selectedDate === date.date && styles.selectedDateButton
                  ]}
                  labelStyle={styles.dateButtonLabel}
                >
                  <View style={styles.dateContent}>
                    <Text style={styles.dateDay}>{date.day}</Text>
                    <Text style={styles.dateMonth}>{date.month}</Text>
                    <Text style={styles.dateWeekday}>{date.weekday}</Text>
                  </View>
                </Button>
              ))}
            </ScrollView>

            {/* Selección de hora */}
            {selectedDate && (
              <>
                <Text variant="titleMedium" style={styles.sectionTitle}>
                  Horarios disponibles para {formatDate(selectedDate)}:
                </Text>
                <View style={styles.timesContainer}>
                  {availableTimes.length > 0 ? (
                    availableTimes.map((time) => (
                      <Chip
                        key={time}
                        selected={selectedTime === time}
                        onPress={() => handleTimeSelect(time)}
                        style={[
                          styles.timeChip,
                          selectedTime === time && styles.selectedTimeChip
                        ]}
                        textStyle={styles.timeChipText}
                      >
                        {time}
                      </Chip>
                    ))
                  ) : (
                    <Text style={styles.noTimesText}>
                      No hay horarios disponibles para esta fecha
                    </Text>
                  )}
                </View>
              </>
            )}

            {/* Notas adicionales */}
            <Text variant="titleMedium" style={styles.sectionTitle}>
              Notas adicionales (opcional):
            </Text>
            <TextInput
              style={styles.notesInput}
              value={notes}
              onChangeText={setNotes}
              placeholder="Agrega alguna nota especial para tu cita..."
              multiline
              numberOfLines={3}
              maxLength={200}
            />

            {/* Botones de acción */}
            <View style={styles.actionsContainer}>
              <Button
                mode="outlined"
                onPress={onClose}
                style={styles.actionButton}
              >
                Cancelar
              </Button>
              <Button
                mode="contained"
                onPress={handleConfirm}
                disabled={!selectedDate || !selectedTime}
                style={[styles.actionButton, styles.confirmButton]}
              >
                Confirmar Cita
              </Button>
            </View>
          </Card.Content>
        </Card>
      </Modal>
    </Portal>
  );
};

const styles = StyleSheet.create({
  modalContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  modalCard: {
    width: '100%',
    maxWidth: 500,
    maxHeight: '90%',
  },
  title: {
    textAlign: 'center',
    marginBottom: 16,
    color: '#8b5cf6',
    fontWeight: 'bold',
  },
  serviceInfo: {
    textAlign: 'center',
    marginBottom: 8,
    color: '#6b7280',
  },
  servicePrice: {
    textAlign: 'center',
    marginBottom: 24,
    color: '#8b5cf6',
    fontWeight: 'bold',
  },
  sectionTitle: {
    marginTop: 16,
    marginBottom: 12,
    fontWeight: 'bold',
    color: '#374151',
  },
  datesContainer: {
    marginBottom: 16,
  },
  dateButton: {
    marginRight: 8,
    minWidth: 80,
  },
  selectedDateButton: {
    backgroundColor: '#8b5cf6',
  },
  dateButtonLabel: {
    paddingVertical: 8,
  },
  dateContent: {
    alignItems: 'center',
  },
  dateDay: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  dateMonth: {
    fontSize: 12,
    color: '#6b7280',
  },
  dateWeekday: {
    fontSize: 10,
    color: '#6b7280',
  },
  timesContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginBottom: 16,
  },
  timeChip: {
    marginBottom: 8,
  },
  selectedTimeChip: {
    backgroundColor: '#8b5cf6',
  },
  timeChipText: {
    color: '#374151',
  },
  noTimesText: {
    textAlign: 'center',
    color: '#6b7280',
    fontStyle: 'italic',
    marginVertical: 16,
  },
  notesInput: {
    marginBottom: 24,
    backgroundColor: '#f9fafb',
  },
  actionsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 12,
  },
  actionButton: {
    flex: 1,
  },
  confirmButton: {
    backgroundColor: '#8b5cf6',
  },
});

export default PeluqueriaCalendar;
