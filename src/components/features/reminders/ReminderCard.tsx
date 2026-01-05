import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Dimensions } from 'react-native';
import { Calendar, Clock, Pill } from 'lucide-react-native';
import { Reminder } from '@/src/features/reminders/types/reminder';

const { width: screenWidth } = Dimensions.get('window');

interface ReminderCardProps {
  reminder: Reminder;
  onPress: () => void;
}

export default function ReminderCard({ reminder, onPress }: ReminderCardProps) {
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    const today = new Date();
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);

    if (date.toDateString() === today.toDateString()) {
      return 'Today';
    } else if (date.toDateString() === tomorrow.toDateString()) {
      return 'Tomorrow';
    } else {
      return date.toLocaleDateString('en-US', {
        weekday: 'short',
        month: 'short',
        day: 'numeric',
      });
    }
  };

  const formatTime = (timeString: string) => {
    const [hours, minutes] = timeString.split(':');
    const date = new Date();
    date.setHours(parseInt(hours), parseInt(minutes));
    return date.toLocaleTimeString('en-US', {
      hour: 'numeric',
      minute: '2-digit',
      hour12: true,
    });
  };

  const isToday = () => {
    const reminderDate = new Date(reminder.date);
    const today = new Date();
    return reminderDate.toDateString() === today.toDateString();
  };

  const isPast = () => {
    const reminderDateTime = new Date(`${reminder.date} ${reminder.time}`);
    const now = new Date();
    return reminderDateTime < now;
  };

  const isSmallScreen = screenWidth < 375;
  const isLargeScreen = screenWidth > 414;

  return (
    <TouchableOpacity
      style={[
        styles.card,
        isToday() && styles.todayCard,
        isPast() && styles.pastCard,
        isSmallScreen && styles.cardSmall,
        isLargeScreen && styles.cardLarge,
      ]}
      onPress={onPress}
      activeOpacity={0.7}
    >
      <View style={styles.cardHeader}>
        <View style={[
          styles.iconContainer, 
          isToday() && styles.todayIcon,
          isSmallScreen && styles.iconContainerSmall
        ]}>
          <Pill size={isSmallScreen ? 16 : 20} color={isToday() ? '#FFFFFF' : '#007AFF'} />
        </View>
        <View style={styles.cardContent}>
          <Text style={[
            styles.medicineName, 
            isPast() && styles.pastText,
            isSmallScreen && styles.medicineNameSmall
          ]}>
            {reminder.medicineName}
          </Text>
          <View style={[styles.timeInfo, isSmallScreen && styles.timeInfoSmall]}>
            <View style={styles.timeItem}>
              <Calendar size={isSmallScreen ? 12 : 14} color="#8E8E93" />
              <Text style={[
                styles.timeText, 
                isPast() && styles.pastTimeText,
                isSmallScreen && styles.timeTextSmall
              ]}>
                {formatDate(reminder.date)}
              </Text>
            </View>
            <View style={styles.timeItem}>
              <Clock size={isSmallScreen ? 12 : 14} color="#8E8E93" />
              <Text style={[
                styles.timeText, 
                isPast() && styles.pastTimeText,
                isSmallScreen && styles.timeTextSmall
              ]}>
                {formatTime(reminder.time)}
              </Text>
            </View>
          </View>
        </View>
      </View>
      
      {isPast() && (
        <View style={[styles.pastBadge, isSmallScreen && styles.badgeSmall]}>
          <Text style={[styles.pastBadgeText, isSmallScreen && styles.badgeTextSmall]}>
            Past
          </Text>
        </View>
      )}
      
      {isToday() && !isPast() && (
        <View style={[styles.todayBadge, isSmallScreen && styles.badgeSmall]}>
          <Text style={[styles.todayBadgeText, isSmallScreen && styles.badgeTextSmall]}>
            Today
          </Text>
        </View>
      )}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: '#E5E5EA',
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 3,
    marginHorizontal: 0,
  },
  cardSmall: {
    padding: 12,
    borderRadius: 12,
  },
  cardLarge: {
    padding: 20,
    borderRadius: 20,
  },
  todayCard: {
    borderColor: '#007AFF',
    borderWidth: 2,
    shadowColor: '#007AFF',
    shadowOpacity: 0.15,
    shadowRadius: 12,
    elevation: 5,
  },
  pastCard: {
    backgroundColor: '#F8F8F8',
    opacity: 0.7,
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 12,
  },
  iconContainer: {
    width: 40,
    height: 40,
    backgroundColor: '#F0F8FF',
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E5E5EA',
  },
  iconContainerSmall: {
    width: 32,
    height: 32,
    borderRadius: 8,
  },
  todayIcon: {
    backgroundColor: '#007AFF',
  },
  cardContent: {
    flex: 1,
  },
  medicineName: {
    fontSize: 18,
    fontFamily: 'Inter-SemiBold',
    color: '#1C1C1E',
    marginBottom: 8,
    lineHeight: 24,
  },
  medicineNameSmall: {
    fontSize: 16,
    marginBottom: 6,
    lineHeight: 20,
  },
  pastText: {
    color: '#8E8E93',
  },
  timeInfo: {
    flexDirection: 'row',
    gap: 16,
    flexWrap: 'wrap',
  },
  timeInfoSmall: {
    gap: 12,
  },
  timeItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  timeText: {
    fontSize: 14,
    fontFamily: 'Inter-Medium',
    color: '#8E8E93',
  },
  timeTextSmall: {
    fontSize: 12,
  },
  pastTimeText: {
    color: '#C7C7CC',
  },
  todayBadge: {
    position: 'absolute',
    top: 12,
    right: 12,
    backgroundColor: '#007AFF',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 10,
    shadowColor: '#007AFF',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 3,
  },
  pastBadge: {
    position: 'absolute',
    top: 12,
    right: 12,
    backgroundColor: '#8E8E93',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 10,
  },
  badgeSmall: {
    top: 8,
    right: 8,
    paddingHorizontal: 6,
    paddingVertical: 3,
    borderRadius: 6,
  },
  todayBadgeText: {
    fontSize: 12,
    fontFamily: 'Inter-SemiBold',
    color: '#FFFFFF',
  },
  pastBadgeText: {
    fontSize: 12,
    fontFamily: 'Inter-SemiBold',
    color: '#FFFFFF',
  },
  badgeTextSmall: {
    fontSize: 10,
  },
});

