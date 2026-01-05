import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  Alert,
  Platform,
  ScrollView,
  Dimensions,
  KeyboardAvoidingView,
} from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';
import { ArrowLeft, Trash2, Save, Calendar1, Clock1, Pill } from 'lucide-react-native';
import { useReminders } from '../context/ReminderContext';
import DateTimePicker from '@/src/components/ui/DateTimePicker';

const { width: screenWidth } = Dimensions.get('window');

export default function AddReminderScreen() {
  const { id } = useLocalSearchParams<{ id?: string }>();
  const { addReminder, updateReminder, deleteReminder, getReminder } = useReminders();
  
  const [medicineName, setMedicineName] = useState('');
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [selectedTime, setSelectedTime] = useState(new Date());
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [showTimePicker, setShowTimePicker] = useState(false);
  const [errors, setErrors] = useState<{ medicineName?: string }>({});

  const isEditing = !!id;
  const isSmallScreen = screenWidth < 375;
  const isLargeScreen = screenWidth > 414;

  useEffect(() => {
    if (isEditing && id) {
      const reminder = getReminder(id);
      if (reminder) {
        setMedicineName(reminder.medicineName);
        setSelectedDate(new Date(reminder.date));
        
        const [hours, minutes] = reminder.time.split(':');
        const timeDate = new Date();
        timeDate.setHours(parseInt(hours), parseInt(minutes), 0, 0);
        setSelectedTime(timeDate);
      }
    }
  }, [isEditing, id, getReminder]);

  const validateForm = () => {
    const newErrors: { medicineName?: string } = {};
    
    if (!medicineName.trim()) {
      newErrors.medicineName = 'Medicine name is required';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSave = async () => {
    if (!validateForm()) {
      return;
    }

    const reminderData = {
      medicineName: medicineName.trim(),
      date: selectedDate.toISOString().split('T')[0],
      time: selectedTime.toTimeString().split(' ')[0].substring(0, 5),
    };

    if (isEditing && id) {
      await updateReminder(id, reminderData);
    } else {
      await addReminder(reminderData);
    }

    router.back();
  };

  const handleDelete = () => {
    if (!isEditing || !id) return;

    Alert.alert(
      'Delete Reminder',
      'Are you sure you want to delete this reminder?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: async () => {
            await deleteReminder(id);
            router.back();
          },
        },
      ]
    );
  };

  const formatDate = (date: Date) => {
    return date.toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString('en-US', {
      hour: 'numeric',
      minute: '2-digit',
      hour12: true,
    });
  };

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView 
        style={styles.keyboardAvoidingView}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      >
        {/* Header */}
        <View style={[styles.header, isSmallScreen && styles.headerSmall]}>
          <TouchableOpacity 
            style={[styles.backButton, isSmallScreen && styles.backButtonSmall]} 
            onPress={() => router.back()}
            activeOpacity={0.7}
          >
            <ArrowLeft size={isSmallScreen ? 20 : 24} color="#007AFF" />
          </TouchableOpacity>
          <View style={styles.headerCenter}>
            <View style={[styles.headerIcon, isSmallScreen && styles.headerIconSmall]}>
              <Pill size={isSmallScreen ? 18 : 20} color="#007AFF" />
            </View>
            <Text style={[styles.headerTitle, isSmallScreen && styles.headerTitleSmall]}>
              {isEditing ? 'Edit Reminder' : 'New Reminder'}
            </Text>
          </View>
          {isEditing && (
            <TouchableOpacity 
              style={[styles.deleteButton, isSmallScreen && styles.deleteButtonSmall]} 
              onPress={handleDelete}
              activeOpacity={0.7}
            >
              <Trash2 size={isSmallScreen ? 20 : 24} color="#FF3B30" />
            </TouchableOpacity>
          )}
          {!isEditing && <View style={styles.deleteButton} />}
        </View>

        {/* Content */}
        <ScrollView 
          style={styles.content} 
          contentContainerStyle={[
            styles.scrollContent,
            isLargeScreen && styles.scrollContentLarge
          ]}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
        >
          <View style={[styles.form, isSmallScreen && styles.formSmall]}>
            {/* Medicine Name Input */}
            <View style={styles.inputGroup}>
              <Text style={[styles.label, isSmallScreen && styles.labelSmall]}>
                Medicine Name
              </Text>
              <View style={styles.inputWrapper}>
                <View style={styles.inputIcon}>
                  <Pill size={isSmallScreen ? 18 : 20} color="#007AFF" />
                </View>
                <TextInput
                  style={[
                    styles.input, 
                    errors.medicineName && styles.inputError,
                    isSmallScreen && styles.inputSmall
                  ]}
                  value={medicineName}
                  onChangeText={(text) => {
                    setMedicineName(text);
                    if (errors.medicineName) {
                      setErrors(prev => ({ ...prev, medicineName: undefined }));
                    }
                  }}
                  placeholder="Enter medicine name"
                  placeholderTextColor="#C7C7CC"
                  autoCapitalize="words"
                  returnKeyType="done"
                />
              </View>
              {errors.medicineName && (
                <Text style={[styles.errorText, isSmallScreen && styles.errorTextSmall]}>
                  {errors.medicineName}
                </Text>
              )}
            </View>

            {/* Date Picker */}
            <View style={styles.inputGroup}>
              <Text style={[styles.label, isSmallScreen && styles.labelSmall]}>
                Date
              </Text>
              <TouchableOpacity
                style={[
                  styles.dateTimeButton, 
                  isSmallScreen && styles.dateTimeButtonSmall
                ]}
                onPress={() => setShowDatePicker(true)}
                activeOpacity={0.7}
              >
                <View style={styles.dateTimeIcon}>
                  <Calendar1 size={isSmallScreen ? 18 : 20} color="#007AFF" />
                </View>
                <View style={styles.dateTimeContent}>
                  <Text style={[styles.dateTimeText, isSmallScreen && styles.dateTimeTextSmall]}>
                    {formatDate(selectedDate)}
                  </Text>
                </View>
              </TouchableOpacity>
            </View>

            {/* Time Picker */}
            <View style={styles.inputGroup}>
              <Text style={[styles.label, isSmallScreen && styles.labelSmall]}>
                Time
              </Text>
              <TouchableOpacity
                style={[
                  styles.dateTimeButton, 
                  isSmallScreen && styles.dateTimeButtonSmall
                ]}
                onPress={() => setShowTimePicker(true)}
                activeOpacity={0.7}
              >
                <View style={styles.dateTimeIcon}>
                  <Clock1 size={isSmallScreen ? 18 : 20} color="#007AFF" />
                </View>
                <View style={styles.dateTimeContent}>
                  <Text style={[styles.dateTimeText, isSmallScreen && styles.dateTimeTextSmall]}>
                    {formatTime(selectedTime)}
                  </Text>
                </View>
              </TouchableOpacity>
            </View>
          </View>
        </ScrollView>

        {/* Footer */}
        <View style={[styles.footer, isSmallScreen && styles.footerSmall]}>
          <TouchableOpacity 
            style={[
              styles.saveButton, 
              isSmallScreen && styles.saveButtonSmall,
              !medicineName.trim() && styles.saveButtonDisabled
            ]} 
            onPress={handleSave}
            disabled={!medicineName.trim()}
            activeOpacity={0.8}
          >
            <Save size={isSmallScreen ? 18 : 20} color="#FFFFFF" />
            <Text style={[styles.saveButtonText, isSmallScreen && styles.saveButtonTextSmall]}>
              {isEditing ? 'Update Reminder' : 'Save Reminder'}
            </Text>
          </TouchableOpacity>
        </View>

        {/* Date/Time Pickers */}
        <DateTimePicker
          isVisible={showDatePicker}
          mode="date"
          value={selectedDate}
          onConfirm={(date) => {
            setSelectedDate(date);
            setShowDatePicker(false);
          }}
          onCancel={() => setShowDatePicker(false)}
        />

        <DateTimePicker
          isVisible={showTimePicker}
          mode="time"
          value={selectedTime}
          onConfirm={(time) => {
            setSelectedTime(time);
            setShowTimePicker(false);
          }}
          onCancel={() => setShowTimePicker(false)}
        />
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 25,
    backgroundColor: '#F2F2F7',
  },
  keyboardAvoidingView: {
    flex: 1,
  },
  header: {
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 20,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#E5E5EA',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    minHeight: 80,
  },
  headerSmall: {
    paddingHorizontal: 16,
    paddingVertical: 12,
    minHeight: 70,
  },
  backButton: {
    width: 44,
    height: 44,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 22,
    backgroundColor: '#F0F8FF',
  },
  backButtonSmall: {
    width: 36,
    height: 36,
    borderRadius: 18,
  },
  headerCenter: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  headerIcon: {
    width: 32,
    height: 32,
    borderRadius: 8,
    backgroundColor: '#F0F8FF',
    justifyContent: 'center',
    alignItems: 'center',
  },
  headerIconSmall: {
    width: 28,
    height: 28,
    borderRadius: 6,
  },
  headerTitle: {
    fontSize: 18,
    fontFamily: 'Inter-SemiBold',
    color: '#1C1C1E',
  },
  headerTitleSmall: {
    fontSize: 16,
  },
  deleteButton: {
    width: 44,
    height: 44,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 22,
    backgroundColor: '#FFF5F5',
  },
  deleteButtonSmall: {
    width: 36,
    height: 36,
    borderRadius: 18,
  },
  content: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 20,
  },
  scrollContentLarge: {
    paddingHorizontal: Math.max(20, (screenWidth - 600) / 2),
  },
  form: {
    paddingVertical: 24,
    gap: 24,
  },
  formSmall: {
    paddingVertical: 20,
    gap: 20,
  },
  inputGroup: {
    gap: 8,
  },
  label: {
    fontSize: 16,
    fontFamily: 'Inter-SemiBold',
    color: '#1C1C1E',
    marginBottom: 8,
  },
  labelSmall: {
    fontSize: 14,
    marginBottom: 6,
  },
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#E5E5EA',
    overflow: 'hidden',
  },
  inputIcon: {
    width: 48,
    height: 48,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#F0F8FF',
  },
  input: {
    flex: 1,
    fontSize: 16,
    fontFamily: 'Inter-Regular',
    color: '#1C1C1E',
    paddingHorizontal: 16,
    paddingVertical: 14,
    minHeight: 50,
  },
  inputSmall: {
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 14,
    minHeight: 44,
  },
  inputError: {
    borderColor: '#FF3B30',
  },
  errorText: {
    fontSize: 14,
    fontFamily: 'Inter-Regular',
    color: '#FF3B30',
    marginTop: 4,
    marginLeft: 4,
  },
  errorTextSmall: {
    fontSize: 12,
  },
  dateTimeButton: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#E5E5EA',
    flexDirection: 'row',
    alignItems: 'center',
    minHeight: 60,
    overflow: 'hidden',
  },
  dateTimeButtonSmall: {
    minHeight: 52,
  },
  dateTimeIcon: {
    width: 60,
    height: 60,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#F0F8FF',
  },
  dateTimeContent: {
    flex: 1,
    paddingHorizontal: 16,
    paddingVertical: 14,
  },
  dateTimeText: {
    fontSize: 16,
    fontFamily: 'Inter-Regular',
    color: '#1C1C1E',
  },
  dateTimeTextSmall: {
    fontSize: 14,
  },
  footer: {
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 20,
    paddingVertical: 16,
    paddingBottom: Platform.OS === 'ios' ? 20 : 16,
    borderTopWidth: 1,
    borderTopColor: '#E5E5EA',
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: -2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 8,
  },
  footerSmall: {
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  saveButton: {
    backgroundColor: '#007AFF',
    borderRadius: 16,
    paddingVertical: 16,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 8,
    shadowColor: '#007AFF',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 12,
    elevation: 6,
    minHeight: 56,
  },
  saveButtonSmall: {
    paddingVertical: 14,
    gap: 6,
    minHeight: 50,
  },
  saveButtonDisabled: {
    backgroundColor: '#C7C7CC',
    shadowOpacity: 0,
    elevation: 0,
  },
  saveButtonText: {
    fontSize: 16,
    fontFamily: 'Inter-SemiBold',
    color: '#FFFFFF',
  },
  saveButtonTextSmall: {
    fontSize: 14,
  },
});
