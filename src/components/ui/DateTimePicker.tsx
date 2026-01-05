import React, { useState, useEffect } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Modal, Platform, Dimensions } from 'react-native';
import { X } from 'lucide-react-native';
import RNDateTimePicker from '@react-native-community/datetimepicker';

const { height: screenHeight } = Dimensions.get('window');

interface DateTimePickerProps {
  isVisible: boolean;
  mode: 'date' | 'time';
  value: Date;
  onConfirm: (date: Date) => void;
  onCancel: () => void;
}

export default function DateTimePicker({
  isVisible,
  mode,
  value,
  onConfirm,
  onCancel,
}: DateTimePickerProps) {
  const [selectedDate, setSelectedDate] = useState(value);
  const modalHeight = Math.min(screenHeight * 0.8, 600);

  useEffect(() => {
    setSelectedDate(value);
  }, [value, isVisible]);

  const handleConfirm = () => {
    onConfirm(selectedDate);
  };

  // ✅ Web version (uses HTML <input>)
  if (Platform.OS === 'web') {
    return (
      <Modal visible={isVisible} transparent animationType="slide">
        <View style={styles.modalOverlay}>
          <View style={[styles.modalContainer, { maxHeight: modalHeight }]}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Select {mode}</Text>
              <TouchableOpacity onPress={onCancel} style={styles.closeButton}>
                <X size={24} color="#8E8E93" />
              </TouchableOpacity>
            </View>

            <View style={styles.nativeInputContainer}>
              <input
                type={mode}
                value={
                  mode === 'date'
                    ? selectedDate.toISOString().split('T')[0]
                    : selectedDate.toTimeString().split(' ')[0].substring(0, 5)
                }
                onChange={(e) => {
                  const newDate = new Date(selectedDate);
                  if (mode === 'date') {
                    const inputDate = new Date(e.target.value);
                    newDate.setFullYear(inputDate.getFullYear());
                    newDate.setMonth(inputDate.getMonth());
                    newDate.setDate(inputDate.getDate());
                  } else {
                    const [hours, minutes] = e.target.value.split(':');
                    newDate.setHours(parseInt(hours), parseInt(minutes), 0, 0);
                  }
                  setSelectedDate(newDate);
                }}
                style={{
                  fontSize: 16,
                  padding: 12,
                  borderRadius: 8,
                  border: '1px solid #E5E5EA',
                  width: '100%',
                }}
              />
            </View>

            <View style={styles.modalFooter}>
              <TouchableOpacity style={styles.cancelButton} onPress={onCancel}>
                <Text style={styles.cancelButtonText}>Cancel</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.confirmButton} onPress={handleConfirm}>
                <Text style={styles.confirmButtonText}>Confirm</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    );
  }

  // ✅ Native version (uses RNDateTimePicker)
  return (
    isVisible && (
      <RNDateTimePicker
        value={value}
        mode={mode}
        display="default"
        onChange={(event, date) => {
          if (event.type === 'set' && date) {
            onConfirm(date);
          }
          onCancel();
        }}
      />
    )
  );
}

const styles = StyleSheet.create({
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'flex-end',
  },
  modalContainer: {
    backgroundColor: '#FFFFFF',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    paddingBottom: 34,
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#E5E5EA',
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1C1C1E',
  },
  closeButton: {
    width: 32,
    height: 32,
    justifyContent: 'center',
    alignItems: 'center',
  },
  nativeInputContainer: {
    paddingHorizontal: 20,
    paddingVertical: 20,
  },
  modalFooter: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    paddingTop: 16,
    gap: 12,
  },
  cancelButton: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 12,
    backgroundColor: '#F8F8F8',
    justifyContent: 'center',
    alignItems: 'center',
  },
  cancelButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#8E8E93',
  },
  confirmButton: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 12,
    backgroundColor: '#007AFF',
    justifyContent: 'center',
    alignItems: 'center',
  },
  confirmButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#FFFFFF',
  },
});

