import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  Dimensions,
  Image,
  Switch,
  Alert,
} from 'react-native';
import { CircleHelp as HelpCircle, Settings, ChevronRight, Calendar, Clock, TrendingUp, Award, Moon, Mail, User as UserIcon, Sparkles } from 'lucide-react-native';
import { useReminders } from '@/src/features/reminders/context/ReminderContext';

const { width: screenWidth } = Dimensions.get('window');

export default function ProfileScreen() {
  const { reminders } = useReminders();
  const [darkModeEnabled, setDarkModeEnabled] = useState(false);

  const isSmallScreen = screenWidth < 375;
  const isLargeScreen = screenWidth > 414;

  const totalReminders = reminders.length;
  const todayReminders = reminders.filter(reminder => {
    const reminderDate = new Date(reminder.date);
    const today = new Date();
    return reminderDate.toDateString() === today.toDateString();
  }).length;

  const upcomingReminders = reminders.filter(reminder => {
    const reminderDateTime = new Date(`${reminder.date} ${reminder.time}`);
    const now = new Date();
    return reminderDateTime > now;
  }).length;

  const completedThisWeek = Math.floor(Math.random() * 20) + 5;

  const StatCard = ({ icon: Icon, title, value, color, gradient }: {
    icon: any;
    title: string;
    value: string | number;
    color: string;
    gradient?: boolean;
  }) => (
    <View style={[styles.statCard, isSmallScreen && styles.statCardSmall]}>
      <View style={[
        styles.statIcon, 
        { backgroundColor: gradient ? color + '20' : '#F0F8FF' },
        gradient && { borderWidth: 2, borderColor: color + '30' }
      ]}>
        <Icon size={isSmallScreen ? 20 : 24} color={color} />
      </View>
      <Text style={[styles.statValue, isSmallScreen && styles.statValueSmall, { color }]}>
        {value}
      </Text>
      <Text style={[styles.statTitle, isSmallScreen && styles.statTitleSmall]}>
        {title}
      </Text>
    </View>
  );

  const SettingItem = ({ 
    icon: Icon, 
    title, 
    subtitle, 
    onPress, 
    showChevron = true,
    rightComponent 
  }: {
    icon: any;
    title: string;
    subtitle?: string;
    onPress?: () => void;
    showChevron?: boolean;
    rightComponent?: React.ReactNode;
  }) => (
    <TouchableOpacity
      style={[styles.settingItem, isSmallScreen && styles.settingItemSmall]}
      onPress={onPress}
      activeOpacity={0.7}
    >
      <View style={styles.settingLeft}>
        <View style={[styles.settingIcon, isSmallScreen && styles.settingIconSmall]}>
          <Icon size={isSmallScreen ? 18 : 20} color="#007AFF" />
        </View>
        <View style={styles.settingText}>
          <Text style={[styles.settingTitle, isSmallScreen && styles.settingTitleSmall]}>
            {title}
          </Text>
          {subtitle && (
            <Text style={[styles.settingSubtitle, isSmallScreen && styles.settingSubtitleSmall]}>
              {subtitle}
            </Text>
          )}
        </View>
      </View>
      <View style={styles.settingRight}>
        {rightComponent}
        {showChevron && !rightComponent && (
          <ChevronRight size={isSmallScreen ? 16 : 18} color="#C7C7CC" />
        )}
      </View>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView 
        style={styles.content}
        contentContainerStyle={[
          styles.scrollContent,
          isLargeScreen && styles.scrollContentLarge
        ]}
        showsVerticalScrollIndicator={false}
      >
        {/* Profile Header */}
        <View style={[styles.profileHeader, isSmallScreen && styles.profileHeaderSmall]}>
          <View style={styles.profileHeaderContent}>
            <View style={[styles.avatarContainer, isSmallScreen && styles.avatarContainerSmall]}>
              <Image
                source={{ uri: 'https://images.pexels.com/photos/1239285/pexels-photo-1239285.jpeg?auto=compress&cs=tinysrgb&w=400' }}
                style={[styles.avatar, isSmallScreen && styles.avatarSmall]}
              />
              <View style={[styles.avatarBadge, isSmallScreen && styles.avatarBadgeSmall]}>
                <Sparkles size={isSmallScreen ? 10 : 12} color="#FFFFFF" />
              </View>
            </View>
            <View style={styles.profileInfo}>
              <Text style={[styles.profileName, isSmallScreen && styles.profileNameSmall]}>
                User
              </Text>
              <Text style={[styles.profileEmail, isSmallScreen && styles.profileEmailSmall]}>
                user@example.com
              </Text>
              <View style={[styles.membershipBadge, isSmallScreen && styles.membershipBadgeSmall]}>
                <Award size={isSmallScreen ? 10 : 12} color="#FFFFFF" />
                <Text style={[styles.membershipText, isSmallScreen && styles.membershipTextSmall]}>
                  Premium Member
                </Text>
              </View>
            </View>
          </View>
        </View>

        {/* Stats Section */}
        <View style={[styles.statsSection, isSmallScreen && styles.statsSectionSmall]}>
          <View style={styles.sectionHeader}>
            <Text style={[styles.sectionTitle, isSmallScreen && styles.sectionTitleSmall]}>
              Your Health Stats
            </Text>
            <View style={styles.sectionIcon}>
              <TrendingUp size={isSmallScreen ? 16 : 18} color="#007AFF" />
            </View>
          </View>
          <View style={[styles.statsGrid, isSmallScreen && styles.statsGridSmall]}>
            <StatCard
              icon={Calendar}
              title="Total"
              value={totalReminders}
              color="#007AFF"
              gradient
            />
            <StatCard
              icon={Clock}
              title="Today"
              value={todayReminders}
              color="#FF9500"
              gradient
            />
            <StatCard
              icon={TrendingUp}
              title="Upcoming"
              value={upcomingReminders}
              color="#34C759"
              gradient
            />
            <StatCard
              icon={Award}
              title="This Week"
              value={completedThisWeek}
              color="#AF52DE"
              gradient
            />
          </View>
        </View>

        {/* Preferences Section */}
        <View style={[styles.settingsSection, isSmallScreen && styles.settingsSectionSmall]}>
          <Text style={[styles.sectionTitle, isSmallScreen && styles.sectionTitleSmall]}>
            Preferences
          </Text>
          <View style={[styles.settingsCard, isSmallScreen && styles.settingsCardSmall]}>
            <SettingItem
              icon={Moon}
              title="Dark Mode"
              subtitle="Switch to dark theme"
              showChevron={false}
              rightComponent={
                <Switch
                  value={darkModeEnabled}
                  onValueChange={setDarkModeEnabled}
                  trackColor={{ false: '#E5E5EA', true: '#007AFF' }}
                  thumbColor="#FFFFFF"
                  ios_backgroundColor="#E5E5EA"
                />
              }
            />
            <View style={styles.divider} />
            <SettingItem
              icon={Settings}
              title="App Settings"
              subtitle="Customize your experience"
              onPress={() => Alert.alert('Settings', 'Settings coming soon!')}
            />
          </View>
        </View>

        {/* Support Section */}
        <View style={[styles.settingsSection, isSmallScreen && styles.settingsSectionSmall]}>
          <Text style={[styles.sectionTitle, isSmallScreen && styles.sectionTitleSmall]}>
            Support
          </Text>
          <View style={[styles.settingsCard, isSmallScreen && styles.settingsCardSmall]}>
            <SettingItem
              icon={HelpCircle}
              title="Help Center"
              subtitle="Get help and support"
              onPress={() => Alert.alert('Help', 'Help center coming soon!')}
            />
            <View style={styles.divider} />
            <SettingItem
              icon={Mail}
              title="Contact Us"
              subtitle="Send us your feedback"
              onPress={() => Alert.alert('Contact', 'Contact form coming soon!')}
            />
          </View>
        </View>

        {/* Version */}
        <View style={[styles.versionSection, isSmallScreen && styles.versionSectionSmall]}>
          <View style={styles.versionIcon}>
            <UserIcon size={isSmallScreen ? 16 : 18} color="#C7C7CC" />
          </View>
          <Text style={[styles.versionText, isSmallScreen && styles.versionTextSmall]}>
            Medicine Reminder v1.0.0
          </Text>
        </View>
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
  content: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingBottom: 40,
  },
  scrollContentLarge: {
    paddingHorizontal: Math.max(20, (screenWidth - 600) / 2),
  },
  profileHeader: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 24,
    marginTop: 20,
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 4,
  },
  profileHeaderSmall: {
    padding: 20,
    borderRadius: 16,
    marginTop: 16,
  },
  profileHeaderContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  avatarContainer: {
    position: 'relative',
    marginRight: 16,
  },
  avatarContainerSmall: {
    marginRight: 12,
  },
  avatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: '#F0F8FF',
    borderWidth: 3,
    borderColor: '#FFFFFF',
  },
  avatarSmall: {
    width: 64,
    height: 64,
    borderRadius: 32,
    borderWidth: 2,
  },
  avatarBadge: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: '#007AFF',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 3,
    borderColor: '#FFFFFF',
  },
  avatarBadgeSmall: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 2,
  },
  profileInfo: {
    flex: 1,
  },
  profileName: {
    fontSize: 24,
    fontFamily: 'Inter-Bold',
    color: '#1C1C1E',
    marginBottom: 4,
  },
  profileNameSmall: {
    fontSize: 20,
  },
  profileEmail: {
    fontSize: 16,
    fontFamily: 'Inter-Regular',
    color: '#8E8E93',
    marginBottom: 12,
  },
  profileEmailSmall: {
    fontSize: 14,
    marginBottom: 8,
  },
  membershipBadge: {
    backgroundColor: '#007AFF',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
    alignSelf: 'flex-start',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  membershipBadgeSmall: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 8,
  },
  membershipText: {
    fontSize: 12,
    fontFamily: 'Inter-SemiBold',
    color: '#FFFFFF',
  },
  membershipTextSmall: {
    fontSize: 10,
  },
  statsSection: {
    marginTop: 24,
  },
  statsSectionSmall: {
    marginTop: 20,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 20,
    fontFamily: 'Inter-Bold',
    color: '#1C1C1E',
  },
  sectionTitleSmall: {
    fontSize: 18,
  },
  sectionIcon: {
    width: 32,
    height: 32,
    borderRadius: 8,
    backgroundColor: '#F0F8FF',
    justifyContent: 'center',
    alignItems: 'center',
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  statsGridSmall: {
    gap: 8,
  },
  statCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 16,
    flex: 1,
    minWidth: (screenWidth - 64) / 2,
    alignItems: 'center',
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 3,
    borderWidth: 1,
    borderColor: '#F2F2F7',
  },
  statCardSmall: {
    padding: 12,
    borderRadius: 12,
    minWidth: (screenWidth - 56) / 2,
  },
  statIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
  },
  statValue: {
    fontSize: 24,
    fontFamily: 'Inter-Bold',
    marginBottom: 4,
  },
  statValueSmall: {
    fontSize: 20,
  },
  statTitle: {
    fontSize: 14,
    fontFamily: 'Inter-Medium',
    color: '#8E8E93',
    textAlign: 'center',
  },
  statTitleSmall: {
    fontSize: 12,
  },
  settingsSection: {
    marginTop: 32,
  },
  settingsSectionSmall: {
    marginTop: 24,
  },
  settingsCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 3,
    borderWidth: 1,
    borderColor: '#F2F2F7',
    overflow: 'hidden',
  },
  settingsCardSmall: {
    borderRadius: 12,
  },
  settingItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 16,
  },
  settingItemSmall: {
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  divider: {
    height: 1,
    backgroundColor: '#F2F2F7',
    marginLeft: 68,
  },
  settingLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  settingIcon: {
    width: 36,
    height: 36,
    borderRadius: 8,
    backgroundColor: '#F0F8FF',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  settingIconSmall: {
    width: 32,
    height: 32,
    marginRight: 10,
  },
  settingText: {
    flex: 1,
  },
  settingTitle: {
    fontSize: 16,
    fontFamily: 'Inter-SemiBold',
    color: '#1C1C1E',
    marginBottom: 2,
  },
  settingTitleSmall: {
    fontSize: 14,
  },
  settingSubtitle: {
    fontSize: 14,
    fontFamily: 'Inter-Regular',
    color: '#8E8E93',
  },
  settingSubtitleSmall: {
    fontSize: 12,
  },
  settingRight: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  versionSection: {
    marginTop: 24,
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 8,
  },
  versionSectionSmall: {
    marginTop: 20,
  },
  versionIcon: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: '#F8F8F8',
    justifyContent: 'center',
    alignItems: 'center',
  },
  versionText: {
    fontSize: 14,
    fontFamily: 'Inter-Regular',
    color: '#C7C7CC',
  },
  versionTextSmall: {
    fontSize: 12,
  },
});
