import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import { theme } from '../constants/theme';

// Import all the screens
import SignInScreen from '../screens/SignInScreen';
import DashboardScreen from '../screens/DashboardScreen';
import BookingScreen from '../screens/BookingScreen';
import FitnessTrackerScreen from '../screens/FitnessTrackerScreen';

const Stack = createStackNavigator();

const AppNavigator = () => {
  return (
    <Stack.Navigator
      initialRouteName="SignIn"
      screenOptions={{
        headerStyle: {
          backgroundColor: theme.card,
          elevation: 0,
          shadowOpacity: 0,
          borderBottomWidth: 1,
          borderBottomColor: theme.border,
        },
        headerTintColor: theme.text,
        headerTitleAlign: 'center',
        headerBackTitleVisible: false,
      }}
    >
      <Stack.Screen name="SignIn" component={SignInScreen} options={{ headerShown: false }} />
      <Stack.Screen name="Dashboard" component={DashboardScreen} options={{ headerLeft: null, title: 'Dashboard' }} />
      <Stack.Screen name="Booking" component={BookingScreen} options={{ title: 'Booking Status' }} />
      <Stack.Screen name="FitnessTracker" component={FitnessTrackerScreen} options={{ title: 'Fitness Tracker' }} />
    </Stack.Navigator>
  );
};

// This line was missing. It makes the component available to be imported in other files.
export default AppNavigator;
