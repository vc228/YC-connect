import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Platform,
} from 'react-native';
import { StatusBar } from 'expo-status-bar';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
  FadeIn,
} from 'react-native-reanimated';
import { theme } from '@/lib/theme';

const AnimatedTouchable = Animated.createAnimatedComponent(TouchableOpacity);

export default function MessageBoardScreen() {
  const fabScale = useSharedValue(1);

  const handleFabPressIn = () => {
    fabScale.value = withSpring(0.9, {
      damping: 15,
      stiffness: 200,
    });
  };

  const handleFabPressOut = () => {
    fabScale.value = withSpring(1, {
      damping: 15,
      stiffness: 200,
    });
  };

  const fabAnimatedStyle = useAnimatedStyle(() => {
    return {
      transform: [{ scale: fabScale.value }],
    };
  });

  return (
    <View style={styles.container}>
      <StatusBar style="light" />

      {/* Header */}
      <Animated.View
        entering={FadeIn.duration(600)}
        style={styles.header}
      >
        <Text style={styles.headerTitle}>Pulseconnect</Text>
        <Text style={styles.headerSubtitle}>Message Board</Text>
      </Animated.View>

      {/* Scrollable content area - will contain messages later */}
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.emptyState}>
          <Text style={styles.emptyStateText}>
            No messages yet
          </Text>
          <Text style={styles.emptyStateSubtext}>
            Tap the + button to create your first pulse
          </Text>
        </View>
      </ScrollView>

      {/* Floating Action Button */}
      <AnimatedTouchable
        style={[styles.fab, fabAnimatedStyle]}
        activeOpacity={0.9}
        onPressIn={handleFabPressIn}
        onPressOut={handleFabPressOut}
        onPress={() => {
          // TODO: Open create message modal
          console.log('FAB pressed');
        }}
      >
        <Text style={styles.fabIcon}>+</Text>
      </AnimatedTouchable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  header: {
    paddingTop: Platform.OS === 'ios' ? 60 : 40,
    paddingBottom: theme.spacing.lg,
    paddingHorizontal: theme.spacing.lg,
    backgroundColor: theme.colors.background,
    borderBottomWidth: 1,
    borderBottomColor: theme.colors.card,
  },
  headerTitle: {
    fontSize: theme.fontSize.xl,
    fontWeight: theme.fontWeight.bold,
    color: theme.colors.text,
    marginBottom: theme.spacing.xs,
  },
  headerSubtitle: {
    fontSize: theme.fontSize.sm,
    color: theme.colors.textSecondary,
    fontWeight: theme.fontWeight.regular,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    paddingHorizontal: theme.spacing.lg,
    paddingTop: theme.spacing.lg,
    paddingBottom: 100, // Space for FAB
  },
  emptyState: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: theme.spacing.xxl * 2,
  },
  emptyStateText: {
    fontSize: theme.fontSize.lg,
    fontWeight: theme.fontWeight.semibold,
    color: theme.colors.textSecondary,
    marginBottom: theme.spacing.sm,
  },
  emptyStateSubtext: {
    fontSize: theme.fontSize.sm,
    color: theme.colors.textSecondary,
    textAlign: 'center',
    paddingHorizontal: theme.spacing.xl,
  },
  fab: {
    position: 'absolute',
    bottom: theme.spacing.xl,
    right: theme.spacing.xl,
    width: 60,
    height: 60,
    borderRadius: theme.borderRadius.full,
    backgroundColor: theme.colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
    ...theme.shadows.large,
  },
  fabIcon: {
    fontSize: 32,
    color: theme.colors.text,
    fontWeight: theme.fontWeight.regular,
    lineHeight: 36,
  },
});
