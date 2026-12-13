import { StyleSheet, Text, View } from 'react-native';

import { sq } from '../../src/i18n/sq';

export default function LoginScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>{sq.appName}</Text>
      <Text style={styles.subtitle}>{sq.tagline}</Text>
      <Text style={styles.label}>{sq.auth.login}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 24, backgroundColor: '#FFFFFF' },
  title: { fontSize: 28, fontWeight: '700', color: '#1F6FEB' },
  subtitle: { marginTop: 8, textAlign: 'center', color: '#57606A' },
  label: { marginTop: 24, fontSize: 18 },
});
