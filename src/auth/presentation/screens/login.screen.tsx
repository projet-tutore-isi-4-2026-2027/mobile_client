import { Image, StyleSheet } from "react-native";
import {
  Avatar,
  Button,
  HelperText,
  Text,
  TextInput,
} from "react-native-paper";
import PasswordField from "../../../core/ui/PasswordField";
import ScreenContainer from "../../../core/ui/ScreenContainer";
import OrDivider from "../components/OrDivider";
import { useLoginViewModel } from "../view-models/use-login.view-model";

const LoginScreen = () => {
  const {
    email,
    setEmail,
    password,
    setPassword,
    error,
    busy,
    loading,
    submit,
    signInWithGoogle,
    goToRegister,
  } = useLoginViewModel();

  return (
    <ScreenContainer>
      <Avatar.Icon size={64} icon="navigation-variant" />
      <Text variant="headlineLarge" style={styles.title}>
        Se connecter
      </Text>
      <Text variant="bodyLarge">
        Content de vous revoir sur LightWay Cameroon.
      </Text>
      <TextInput
        mode="outlined"
        label="Adresse e-mail"
        keyboardType="email-address"
        autoCapitalize="none"
        value={email}
        onChangeText={setEmail}
      />
      <PasswordField
        label="Mot de passe"
        value={password}
        onChangeText={setPassword}
      />
      <HelperText type="error" visible={!!error}>
        {error}
      </HelperText>
      <Button
        mode="contained"
        style={styles.button}
        contentStyle={styles.buttonContent}
        onPress={submit}
        loading={loading}
        disabled={busy}
      >
        Se connecter
      </Button>
      <OrDivider />
      <Button
        mode="outlined"
        icon={({ size }) => (
          <Image
            source={require("../../../../assets/images/google.png")}
            style={{ width: size, height: size }}
            resizeMode="contain"
          />
        )}
        style={styles.button}
        contentStyle={styles.buttonContent}
        onPress={signInWithGoogle}
        disabled={busy}
      >
        Continuer avec Google
      </Button>
      <Button mode="text" onPress={goToRegister} disabled={busy}>
        Pas encore de compte ? Créer un compte
      </Button>
    </ScreenContainer>
  );
};

const styles = StyleSheet.create({
  title: { fontWeight: "bold", marginTop: 16 },
  button: { borderRadius: 28 },
  buttonContent: { height: 56 },
});

export default LoginScreen;
