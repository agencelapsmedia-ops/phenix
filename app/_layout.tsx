import { DefaultTheme, ThemeProvider } from '@react-navigation/native';
import { StatusBar } from 'expo-status-bar';
import 'react-native-reanimated';

import '@/src/i18n';
import RootNavigator from '@/src/navigation/RootNavigator';

export default function RootLayout() {
  return (
    <ThemeProvider value={DefaultTheme}>
      <RootNavigator />
      <StatusBar style="auto" />
    </ThemeProvider>
  );
}
