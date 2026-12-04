import { StyleSheet } from 'react-native';
import { Button, Text } from 'react-native-paper';
import { useTranslation } from '@/core/i18n';
import FormMessage from '@/core/ui/form-message';
import Illustration from '@/core/ui/illustration';
import MutedText from '@/core/ui/muted-text';
import TextField from '@/core/ui/text-field';
import ScreenContainer from '@/core/ui/screen-container';
import { authStyles } from './auth-styles';

type Props = {
  title: string;
  description: string;
  code: string;
  setCode: (code: string) => void;
  error: string | null;
  info: string | null;
  loading: boolean;
  secondsLeft: number;
  submit: () => void;
  resend: () => void;
};

/** Saisie d'un code à 6 chiffres reçu par SMS ou par e-mail, avec renvoi temporisé. */
const CodeForm = (props: Props) => {
  const { t } = useTranslation();

  return (
    <ScreenContainer>
      <Illustration name={props.error ? 'erreur' : 'code-sms'} width={168} />
      <Text variant="headlineMedium" style={authStyles.title}>
        {props.title}
      </Text>
      <MutedText style={authStyles.subtitle}>{props.description}</MutedText>
      <TextField
        label={t('auth.field.code')}
        keyboardType="number-pad"
        autoComplete="one-time-code"
        maxLength={6}
        error={!!props.error}
        style={styles.code}
        value={props.code}
        onChangeText={props.setCode}
      />
      <FormMessage error={props.error} info={props.info} />
      <Button
        mode="contained"
        style={authStyles.button}
        contentStyle={authStyles.buttonContent}
        onPress={props.submit}
        loading={props.loading}
        disabled={props.loading}
      >
        {t('auth.code.submit')}
      </Button>
      <Button mode="text" onPress={props.resend} disabled={props.loading || props.secondsLeft > 0}>
        {props.secondsLeft > 0
          ? t('auth.code.resendIn', { seconds: props.secondsLeft })
          : t('auth.code.resend')}
      </Button>
    </ScreenContainer>
  );
};

const styles = StyleSheet.create({
  code: { fontSize: 22, letterSpacing: 8, textAlign: 'center' },
});

export default CodeForm;
