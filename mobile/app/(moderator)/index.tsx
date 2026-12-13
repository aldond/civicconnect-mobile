import { Text, View } from 'react-native';

import { sq } from '../../src/i18n/sq';

export default function ModeratorHome() {
  // TODO (DEV-07): minimal staff view; the web dashboard is the main staff interface.
  return (
    <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
      <Text>{sq.moderator.placeholder}</Text>
    </View>
  );
}
