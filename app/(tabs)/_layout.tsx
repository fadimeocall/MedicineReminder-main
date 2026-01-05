import { Tabs } from 'expo-router';
import { Pill, Plus, User } from 'lucide-react-native';
import { Dimensions } from 'react-native';

const { width: screenWidth } = Dimensions.get('window');

export default function TabLayout() {
  const isSmallScreen = screenWidth < 375;

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: '#007AFF',
        tabBarInactiveTintColor: '#8E8E93',
        tabBarStyle: {
          backgroundColor: '#FFFFFF',
          borderTopWidth: 1,
          borderTopColor: '#E5E5EA',
          paddingTop: isSmallScreen ? 6 : 8,
          paddingBottom: isSmallScreen ? 6 : 8,
          height: isSmallScreen ? 76 : 88,
        },
        tabBarLabelStyle: {
          fontFamily: 'Inter-Medium',
          fontSize: isSmallScreen ? 11 : 12,
          marginTop: isSmallScreen ? 2 : 4,
        },
        tabBarIconStyle: {
          marginTop: isSmallScreen ? 2 : 0,
        },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: 'Reminders',
          tabBarIcon: ({ size, color }) => (
            <Pill size={isSmallScreen ? size - 2 : size} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="add"
        options={{
          title: 'Add',
          tabBarIcon: ({ size, color }) => (
            <Plus size={isSmallScreen ? size - 2 : size} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          title: 'Profile',
          tabBarIcon: ({ size, color }) => (
            <User size={isSmallScreen ? size - 2 : size} color={color} />
          ),
        }}
      />
    </Tabs>
  );
}