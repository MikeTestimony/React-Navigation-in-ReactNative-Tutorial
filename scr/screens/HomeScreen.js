import React from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import Animated, { useSharedValue, useAnimatedStyle, withSpring, FadeInUp } from 'react-native-reanimated';

const HomeScreen = ({ navigation }) => {
  const scale = useSharedValue(1);
  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  return (
    <Animated.View
      style={styles.container}
      entering={FadeInUp.duration(800)}
    >
      <Text style={styles.title}>This is the Home Screen</Text>
      
      <Pressable
        onPressIn={() => (scale.value = withSpring(0.9))}
        onPressOut={() => (scale.value = withSpring(1))}
        onPress={() => navigation.openDrawer()}
      >
        <Animated.View
          style={[styles.button, animatedStyle]}
        >
          <Text style={styles.buttonText}>Open Drawer Tab</Text>
        </Animated.View>
      </Pressable>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  title: { fontSize: 20, marginBottom: 20 },
  button: { padding: 10, backgroundColor: '#2196F3', borderRadius: 5 },
  buttonText: { color: 'white' },
});

export default HomeScreen;