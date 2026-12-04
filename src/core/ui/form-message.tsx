import { HelperText } from 'react-native-paper';

/** Ligne d'erreur ou d'information sous un formulaire. */
const FormMessage = ({ error, info }: { error?: string | null; info?: string | null }) => (
  <HelperText type={error ? 'error' : 'info'} visible={!!error || !!info}>
    {error ?? info ?? ''}
  </HelperText>
);

export default FormMessage;
