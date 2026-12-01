import { StyleSheet } from 'react-native';
import { Button, HelperText, Text, TextInput } from 'react-native-paper';
import ScreenContainer from '../../../core/ui/ScreenContainer';
import { useEmailVerificationViewModel } from '../view-models/use-email-verification.view-model';

const EmailVerificationScreen = () => {
  const { email, code, setCode, error, info, loading, secondsLeft, submit, resend } =
    useEmailVerificationViewModel();

  return (
    <ScreenContainer>
      <Text variant="headlineLarge" style={styles.title}>
        Confirmez votre e-mail
      </Text>
      <Text variant="bodyLarge">Un code à 6 chiffres a été envoyé à {email}.</Text>
      <TextInput
        mode="outlined"
        label="Code de confirmation"
        keyboardType="number-pad"
        maxLength={6}
        value={code}
        onChangeText={setCode}
      />
      <HelperText type={error ? 'error' : 'info'} visible={!!error || !!info}>
        {error ?? info}
      </HelperText>
      <Button mode="contained" onPress={submit} loading={loading} disabled={loading}>
        Confirmer
      </Button>
      <Button mode="text" onPress={resend} disabled={loading || secondsLeft > 0}>
        {secondsLeft > 0 ? `Renvoyer le code (${secondsLeft} s)` : 'Renvoyer le code'}
      </Button>
    </ScreenContainer>
  );
};

const styles = StyleSheet.create({
  title: { fontWeight: 'bold' },
});

export default EmailVerificationScreen;
