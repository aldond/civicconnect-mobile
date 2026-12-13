import { Redirect } from 'expo-router';

export default function Index() {
  // TODO (DEV-05): redirect by authenticated role instead of always going to login.
  return <Redirect href="/(auth)/login" />;
}
