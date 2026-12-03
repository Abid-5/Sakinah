/**
 * Main Navigation Structure
 */

import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { View, Text, StyleSheet, Platform } from 'react-native';
import { GlassTabBar } from '../components/common/GlassTabBar';
import { Theme } from '../../core/theme';

// Import screens (we'll create these)
import { JournalListScreen } from '../screens/journal/JournalListScreen';
import { JournalEditorScreen } from '../screens/journal/JournalEditorScreen';
import { LibraryHomeScreen } from '../screens/library/LibraryHomeScreen';
import { NamesListScreen } from '../screens/library/NamesListScreen';
import { LearningHomeScreen } from '../screens/learning/LearningHomeScreen';
import { SettingsScreen } from '../screens/settings/SettingsScreen';
import { OnboardingScreen } from '../screens/onboarding/OnboardingScreen';

// Navigation types
import { RootStackParamList, MainTabParamList } from '../../core/types';

const RootStack = createNativeStackNavigator<RootStackParamList>();
const MainTab = createBottomTabNavigator<MainTabParamList>();

// Tab bar vector icons (web SVG icons + native clean indicator fallback)
const TabIcon: React.FC<{ name: string; focused: boolean }> = ({ name, focused }) => {
  const color = focused ? Theme.colors.primary.main : Theme.colors.text.light.secondary;
  const strokeWidth = focused ? 2.1 : 1.75;

  if (Platform.OS === 'web') {
    const iconPaths: Record<string, React.ReactNode> = {
      journal: (
        <>
          <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H19a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20" />
          <path d="M8 7h8" />
          <path d="M8 11h5" />
        </>
      ),
      library: (
        <>
          <path d="M12 7v14" />
          <path d="M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z" />
        </>
      ),
      learning: (
        <>
          <path d="M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z" />
          <path d="M22 10v6" />
          <path d="M6 12.5V16a6 3 0 0 0 12 0v-3.5" />
        </>
      ),
      settings: (
        <>
          <path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z" />
          <circle cx="12" cy="12" r="3" />
        </>
      ),
    };

    return (
      <View style={{ width: 22, height: 22, alignItems: 'center', justifyContent: 'center' }}>
        <svg
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          stroke={color}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          {iconPaths[name] ?? iconPaths.journal}
        </svg>
      </View>
    );
  }

  return (
    <View
      style={{
        width: 22,
        height: 22,
        borderRadius: 6,
        borderWidth: 1.75,
        borderColor: color,
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <View
        style={{
          width: 6,
          height: 6,
          borderRadius: 3,
          backgroundColor: focused ? color : 'transparent',
        }}
      />
    </View>
  );
};

function MainTabs() {
  const tabs = [
    {
      id: 'Journal',
      label: 'Journal',
      icon: <TabIcon name="journal" focused={false} />,
      activeIcon: <TabIcon name="journal" focused={true} />,
    },
    {
      id: 'Library',
      label: 'Library',
      icon: <TabIcon name="library" focused={false} />,
      activeIcon: <TabIcon name="library" focused={true} />,
    },
    {
      id: 'Learning',
      label: 'Learning',
      icon: <TabIcon name="learning" focused={false} />,
      activeIcon: <TabIcon name="learning" focused={true} />,
    },
    {
      id: 'Settings',
      label: 'Settings',
      icon: <TabIcon name="settings" focused={false} />,
      activeIcon: <TabIcon name="settings" focused={true} />,
    },
  ];

  return (
    <MainTab.Navigator
      screenOptions={{
        headerShown: false,
      }}
      tabBar={(props) => {
        const activeTab = props.state.routes[props.state.index].name;
        return (
          <GlassTabBar
            tabs={tabs}
            activeTab={activeTab}
            onTabPress={(tabId) => {
              const index = tabs.findIndex((t) => t.id === tabId);
              if (index !== -1) {
                props.navigation.navigate(tabId as any);
              }
            }}
          />
        );
      }}
    >
      <MainTab.Screen name="Journal" component={JournalListScreen} />
      <MainTab.Screen name="Library" component={NamesListScreen} />
      <MainTab.Screen name="Learning" component={LearningHomeScreen} />
      <MainTab.Screen name="Settings" component={SettingsScreen} />
    </MainTab.Navigator>
  );
}

export function AppNavigator() {
  return (
    <NavigationContainer>
      <RootStack.Navigator
        initialRouteName="Main"
        screenOptions={{
          headerShown: false,
        }}
      >
        <RootStack.Screen name="Onboarding" component={OnboardingScreen} />
        <RootStack.Screen name="Main" component={MainTabs} />
      </RootStack.Navigator>
    </NavigationContainer>
  );
}
