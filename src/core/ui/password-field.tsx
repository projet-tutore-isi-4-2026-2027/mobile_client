import { useState } from 'react';
import { useTranslation } from '../i18n/translate';
import TextField from './text-field';

type Props = {
  label: string;
  value: string;
  onChangeText: (text: string) => void;
};

const PasswordField = ({ label, value, onChangeText }: Props) => {
  const { t } = useTranslation();
  const [visible, setVisible] = useState(false);

  return (
    <TextField
      label={label}
      value={value}
      onChangeText={onChangeText}
      secureTextEntry={!visible}
      autoCapitalize="none"
      autoCorrect={false}
      right={
        <TextField.Icon
          icon={visible ? 'eye-off' : 'eye'}
          accessibilityLabel={t(visible ? 'common.hidePassword' : 'common.showPassword')}
          onPress={() => setVisible(!visible)}
        />
      }
    />
  );
};

export default PasswordField;
