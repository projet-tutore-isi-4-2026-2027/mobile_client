import { ComponentProps } from 'react';
import { TextInput } from 'react-native-paper';
import { radii } from '../theme/theme';

/** Champ de saisie sobre : contour fin, rayon 14, contour noir au focus. */
const TextField = (props: Omit<ComponentProps<typeof TextInput>, 'mode'>) => (
  <TextInput mode="outlined" dense outlineStyle={{ borderRadius: radii.field }} {...props} />
);

TextField.Icon = TextInput.Icon;
TextField.Affix = TextInput.Affix;

export default TextField;
