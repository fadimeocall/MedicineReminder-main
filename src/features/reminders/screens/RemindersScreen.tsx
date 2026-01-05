import React from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  Dimensions,
} from 'react-native';
import { router } from 'expo-router';
import { Plus, Pill } from 'lucide-react-native';
import { useReminders } from '../context/ReminderContext';
import ReminderCard from '@/src/components/features/reminders/ReminderCard';

const { width: screenWidth, height: screenHeight } = Dimensions.get('window');

export default function RemindersScreen() {
  const { reminders } = useReminders();

  const handleAddReminder = () => {
    router.push('/(tabs)/add');
  };

  const handleEditReminder = (id: string) => {
    router.push(`/(tabs)/add?id=${id}`);
  };

  const sortedReminders = [...reminders].sort((a, b) => {
    const dateA = new Date(`${a.date} ${a.time}`);
    const dateB = new Date(`${b.date} ${b.time}`);
    return dateA.getTime() - dateB.getTime();
  });

  const isSmallScreen = screenWidth < 375;
  const isLargeScreen = screenWidth > 414;

  return (
    <SafeAreaView style={styles.container}>
      <View style={[styles.header, isSmallScreen && styles.headerSmall]}>
        <View style={styles.headerContent}>
          <View style={[styles.headerIcon, isSmallScreen && styles.headerIconSmall]}>
            <Pill size={isSmallScreen ? 24 : 32} color="#007AFF" />
          </View>
          <View style={styles.headerTextContainer}>
            <Text style={[styles.headerTitle, isSmallScreen && styles.headerTitleSmall]}>
              Medicine Reminders
            </Text>
            <Text style={[styles.headerSubtitle, isSmallScreen && styles.headerSubtitleSmall]}>
              {reminders.length} {reminders.length === 1 ? 'reminder' : 'reminders'}
            </Text>
          </View>
        </View>
        <TouchableOpacity 
          style={[styles.addButton, isSmallScreen && styles.addButtonSmall]} 
          onPress={handleAddReminder}
        >
          <Plus size={isSmallScreen ? 20 : 24} color="#FFFFFF" />
        </TouchableOpacity>
      </View>

      <ScrollView 
        style={styles.content} 
        contentContainerStyle={[
          styles.scrollContent,
          isLargeScreen && styles.scrollContentLarge
        ]}
        showsVerticalScrollIndicator={false}
      >
        {sortedReminders.length === 0 ? (
          <View style={[styles.emptyState, { minHeight: screenHeight * 0.6 }]}>
            <View style={[styles.emptyIcon, isSmallScreen && styles.emptyIconSmall]}>
              <Pill size={isSmallScreen ? 48 : 64} color="#C7C7CC" />
            </View>
            <Text style={[styles.emptyTitle, isSmallScreen && styles.emptyTitleSmall]}>
              No Reminders Yet
            </Text>
            <Text style={[
              styles.emptyDescription, 
              isSmallScreen && styles.emptyDescriptionSmall,
              { maxWidth: Math.min(screenWidth - 80, 400) }
            ]}>
              Add your first medicine reminder to get started with your health routine.
            </Text>
            <TouchableOpacity 
              style={[styles.emptyButton, isSmallScreen && styles.emptyButtonSmall]} 
              onPress={handleAddReminder}
            >
              <Plus size={isSmallScreen ? 16 : 20} color="#FFFFFF" />
              <Text style={[styles.emptyButtonText, isSmallScreen && styles.emptyButtonTextSmall]}>
                Add Reminder
              </Text>
            </TouchableOpacity>
          </View>
        ) : (
          <View style={styles.remindersList}>
            {sortedReminders.map((reminder) => (
              <ReminderCard
                key={reminder.id}
                reminder={reminder}
                onPress={() => handleEditReminder(reminder.id)}
              />
            ))}
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 25,
    backgroundColor: '#F2F2F7',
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
  headerContent: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  headerIcon: {
    width: 48,
    height: 48,
    backgroundColor: '#F0F8FF',
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  headerIconSmall: {
    width: 40,
    height: 40,
    marginRight: 10,
  },
  headerTextContainer: {
    flex: 1,
  },
  headerTitle: {
    fontSize: 24,
    fontFamily: 'Inter-Bold',
    color: '#1C1C1E',
  },
  headerTitleSmall: {
    fontSize: 20,
  },
  headerSubtitle: {
    fontSize: 14,
    fontFamily: 'Inter-Medium',
    color: '#8E8E93',
    marginTop: 2,
  },
  headerSubtitleSmall: {
    fontSize: 12,
  },
  addButton: {
    width: 44,
    height: 44,
    backgroundColor: '#007AFF',
    borderRadius: 22,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#007AFF',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 4,
  },
  addButtonSmall: {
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
  emptyState: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 40,
    paddingHorizontal: 20,
  },
  emptyIcon: {
    width: 120,
    height: 120,
    backgroundColor: '#F0F8FF',
    borderRadius: 60,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 24,
    borderWidth: 2,
    borderColor: '#E5E5EA',
  },
  emptyIconSmall: {
    width: 100,
    height: 100,
    borderRadius: 50,
    marginBottom: 20,
  },
  emptyTitle: {
    fontSize: 24,
    fontFamily: 'Inter-Bold',
    color: '#1C1C1E',
    marginBottom: 8,
    textAlign: 'center',
  },
  emptyTitleSmall: {
    fontSize: 20,
  },
  emptyDescription: {
    fontSize: 16,
    fontFamily: 'Inter-Regular',
    color: '#8E8E93',
    textAlign: 'center',
    lineHeight: 24,
    marginBottom: 32,
  },
  emptyDescriptionSmall: {
    fontSize: 14,
    lineHeight: 20,
    marginBottom: 24,
  },
  emptyButton: {
    backgroundColor: '#007AFF',
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 12,
    flexDirection: 'row',
    alignItems: 'center',
    shadowColor: '#007AFF',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 4,
  },
  emptyButtonSmall: {
    paddingHorizontal: 20,
    paddingVertical: 10,
  },
  emptyButtonText: {
    fontSize: 16,
    fontFamily: 'Inter-SemiBold',
    color: '#FFFFFF',
    marginLeft: 8,
  },
  emptyButtonTextSmall: {
    fontSize: 14,
    marginLeft: 6,
  },
  remindersList: {
    paddingVertical: 20,
    gap: 12,
  },
});

