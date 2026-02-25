import { registerRootComponent } from 'expo';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { StyleSheet } from 'react-native';
import App from './App';

registerRootComponent((props) => (
  <GestureHandlerRootView style={styles.container} {...props}>
    <App />
  </GestureHandlerRootView>
));

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});