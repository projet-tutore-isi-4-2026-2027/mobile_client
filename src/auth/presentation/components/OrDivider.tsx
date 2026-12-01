import { StyleSheet, View } from 'react-native';
import { Divider, Text } from 'react-native-paper';

const OrDivider = () => (
  <View style={styles.row}>
    <Divider style={styles.line} />
    <Text variant="bodyMedium">ou</Text>
    <Divider style={styles.line} />
  </View>
);

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  line: { flex: 1 },
});

export default OrDivider;
