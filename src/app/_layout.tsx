import { QueryClientProvider } from '@tanstack/react-query';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { StyleSheet, useColorScheme, View } from 'react-native';
import { ActivityIndicator, PaperProvider, useTheme } from 'react-native-paper';
import { useAuthStatus, useSessionBootstrap } from '@/auth/api';
import { queryClient } from '@/core/query/query-client';
import { darkTheme, lightTheme } from '@/core/theme/theme';

const RootNavigator = () => {
  useSessionBootstrap();
  const status = useAuthStatus();
  const theme = useTheme();

  if (status === 'loading') {
    return (
      <View style={[styles.loading, { backgroundColor: theme.colors.background }]}>
        <ActivityIndicator />
      </View>
    );
  }

  return (
    <Stack
      screenOptions={{
        headerShown: false,
        contentStyle: { backgroundColor: theme.colors.background },
      }}
    >
      <Stack.Protected guard={status === 'signedIn'}>
        <Stack.Screen name="index" />
        <Stack.Screen name="profile" />
        <Stack.Screen name="change-password" />
      </Stack.Protected>
      <Stack.Protected guard={status === 'signedOut'}>
        <Stack.Screen name="login" />
        <Stack.Screen name="register" />
        <Stack.Screen name="email-verification" />
        <Stack.Screen name="phone-login" />
        <Stack.Screen name="phone-verification" />
        <Stack.Screen name="forgot-password" />
      </Stack.Protected>
    </Stack>
  );
};

const RootLayout = () => {
  const dark = useColorScheme() === 'dark';

  return (
    <QueryClientProvider client={queryClient}>
      <PaperProvider theme={dark ? darkTheme : lightTheme}>
        <StatusBar style={dark ? 'light' : 'dark'} />
        <RootNavigator />
      </PaperProvider>
    </QueryClientProvider>
  );
};

const styles = StyleSheet.create({
  loading: { flex: 1, alignItems: 'center', justifyContent: 'center' },
});

export default RootLayout;
