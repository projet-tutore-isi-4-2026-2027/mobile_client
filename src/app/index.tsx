import { Button, Text } from 'react-native-paper';
import { useSignOut } from '../auth/api';
import ScreenContainer from '../core/ui/ScreenContainer';

const HomeScreen = () => {
  const signOut = useSignOut();

  return (
    <ScreenContainer>
      <Text variant="headlineMedium">Bienvenue sur LightWay</Text>
      <Text variant="bodyMedium">Vous êtes connecté. La carte arrivera ici.</Text>
      <Button mode="outlined" onPress={signOut}>
        Se déconnecter
      </Button>
    </ScreenContainer>
  );
};

export default HomeScreen;
