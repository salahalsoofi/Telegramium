import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { AppProvider } from './src/store';
import { RootStackParamList } from './src/types';
import { PhoneNumberScreen, VerificationCodeScreen, WelcomeScreen } from './src/screens/AuthScreens';
import { ChatListScreen, ContactsScreen, GlobalSearchScreen, NewMessageScreen } from './src/screens/MainScreens';
import { ContactProfileScreen, MediaViewerScreen, PrivateChatScreen, SharedMediaScreen } from './src/screens/ChatMediaScreens';
import { GroupChatScreen, GroupInfoScreen, NewGroupDetailsScreen, NewGroupMembersScreen } from './src/screens/GroupScreens';
import { ChannelFeedScreen, ChannelInfoScreen, NewChannelScreen } from './src/screens/ChannelScreens';
import { ChatAppearanceScreen, SettingsScreen } from './src/screens/SettingsScreens';

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function App() {
  return (
    <SafeAreaProvider>
      <AppProvider>
        <StatusBar style="light" />
        <NavigationContainer>
          <Stack.Navigator initialRouteName="Welcome" screenOptions={{ headerShown: false, animation: 'slide_from_right' }}>
            <Stack.Screen name="Welcome" component={WelcomeScreen} />
            <Stack.Screen name="PhoneNumber" component={PhoneNumberScreen} />
            <Stack.Screen name="VerificationCode" component={VerificationCodeScreen} />
            <Stack.Screen name="ChatList" component={ChatListScreen} />
            <Stack.Screen name="GlobalSearch" component={GlobalSearchScreen} />
            <Stack.Screen name="Contacts" component={ContactsScreen} />
            <Stack.Screen name="NewMessage" component={NewMessageScreen} />
            <Stack.Screen name="PrivateChat" component={PrivateChatScreen} />
            <Stack.Screen name="ContactProfile" component={ContactProfileScreen} />
            <Stack.Screen name="SharedMedia" component={SharedMediaScreen} />
            <Stack.Screen name="MediaViewer" component={MediaViewerScreen} options={{ animation: 'fade' }} />
            <Stack.Screen name="GroupChat" component={GroupChatScreen} />
            <Stack.Screen name="GroupInfo" component={GroupInfoScreen} />
            <Stack.Screen name="NewGroupMembers" component={NewGroupMembersScreen} />
            <Stack.Screen name="NewGroupDetails" component={NewGroupDetailsScreen} />
            <Stack.Screen name="ChannelFeed" component={ChannelFeedScreen} />
            <Stack.Screen name="ChannelInfo" component={ChannelInfoScreen} />
            <Stack.Screen name="NewChannel" component={NewChannelScreen} />
            <Stack.Screen name="Settings" component={SettingsScreen} />
            <Stack.Screen name="ChatAppearance" component={ChatAppearanceScreen} />
          </Stack.Navigator>
        </NavigationContainer>
      </AppProvider>
    </SafeAreaProvider>
  );
}
