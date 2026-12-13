import { Text, View } from 'react-native';

import { sq } from '../../src/i18n/sq';

export default function CitizenHome() {
  // TODO (DEV-06): home, create report, tracking screens.
  return (
    <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
      <Text>{sq.citizen.placeholder}</Text>
    </View>
  );
}
