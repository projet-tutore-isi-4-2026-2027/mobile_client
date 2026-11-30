import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { StyleSheet, View } from 'react-native';
import { ActivityIndicator, PaperProvider } from 'react-native-paper';
import { useAuthStatus, useSessionBootstrap } from '../auth/api';
import { theme } from '../core/theme/theme';

const RootNavigator = () => {
  useSessionBootstrap();
  const status = useAuthStatus();

  if (status === 'loading') {
    return (
      <View style={styles.loading}>
        <ActivityIndicator />
      </View>
    );
  }

  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Protected guard={status === 'signedIn'}>
        <Stack.Screen name="index" />
      </Stack.Protected>
      <Stack.Protected guard={status === 'signedOut'}>
        <Stack.Screen name="register" />
        <Stack.Screen name="login" />
        <Stack.Screen name="email-verification" />
      </Stack.Protected>
    </Stack>
  );
};

const RootLayout = () => (
  <PaperProvider theme={theme}>
    <StatusBar style="dark" />
    <RootNavigator />
  </PaperProvider>
);

const styles = StyleSheet.create({
  loading: { flex: 1, alignItems: 'center', justifyContent: 'center' },
});

export default RootLayout;
