import ForgotPasswordScreen from '@/src/screens/auth/ForgotPasswordScreen';
import LoginScreen from '@/src/screens/auth/LoginScreen';
import SignupScreen from '@/src/screens/auth/SignupScreen';
import LandingScreen from '@/src/screens/website/LandingScreen';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import React from 'react';
import { Platform } from 'react-native';

export type AuthStackParamList = {
  Login: undefined;
  ForgotPassword: undefined;
  Signup: undefined;
  Landing: undefined;
};

const Stack = createNativeStackNavigator<AuthStackParamList>();

export default function AuthStack() {
  const initialRoute = Platform.OS === 'web' ? 'Landing' : 'Login';
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }} initialRouteName={initialRoute}>
      <Stack.Screen name="Landing" component={LandingScreen} />
      <Stack.Screen name="Login" component={LoginScreen} />
      <Stack.Screen name="ForgotPassword" component={ForgotPasswordScreen} />
      <Stack.Screen name="Signup" component={SignupScreen} />
    </Stack.Navigator>
  );
}

