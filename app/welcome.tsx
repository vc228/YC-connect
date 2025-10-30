import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  ActivityIndicator,
  Alert,
} from 'react-native';
import { useRouter } from 'expo-router';
import Animated, { FadeInDown, FadeInUp } from 'react-native-reanimated';
import { supabase, PulseConnectUser } from '@/lib/supabase';
import { setSession } from '@/lib/session';
import { theme } from '@/lib/theme';

export default function WelcomeScreen() {
  const router = useRouter();
  const [nickname, setNickname] = useState('');
  const [companyName, setCompanyName] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleConnect = async () => {
    if (!nickname.trim()) {
      Alert.alert('Error', 'Please enter a nickname');
      return;
    }

    if (!companyName.trim()) {
      Alert.alert('Error', 'Please enter your company name');
      return;
    }

    setIsLoading(true);

    try {
      // Check if user already exists
      const { data: existingUser, error: fetchError } = await supabase
        .from('pulseconnect_users')
        .select('*')
        .eq('nickname', nickname.trim())
        .single();

      if (fetchError && fetchError.code !== 'PGRST116') {
        // PGRST116 is "not found" error, which is expected for new users
        throw fetchError;
      }

      let user: PulseConnectUser;

      if (existingUser) {
        // Update last_active and company_name for existing user
        const { data: updatedUser, error: updateError } = await supabase
          .from('pulseconnect_users')
          .update({
            last_active: new Date().toISOString(),
            company_name: companyName.trim(),
          })
          .eq('id', existingUser.id)
          .select()
          .single();

        if (updateError) throw updateError;
        user = updatedUser;
      } else {
        // Create new user
        const { data: newUser, error: insertError } = await supabase
          .from('pulseconnect_users')
          .insert([
            {
              nickname: nickname.trim(),
              company_name: companyName.trim(),
            },
          ])
          .select()
          .single();

        if (insertError) throw insertError;
        user = newUser;
      }

      // Save session
      await setSession(user);

      // Navigate to message board
      router.replace('/message-board');
    } catch (error: any) {
      console.error('Error connecting:', error);
      Alert.alert(
        'Connection Error',
        error.message || 'Failed to connect. Please try again.'
      );
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <View style={styles.content}>
        <Animated.View
          entering={FadeInUp.duration(800).delay(200)}
          style={styles.header}
        >
          <Text style={styles.title}>YC Connect</Text>
          <Text style={styles.subtitle}>Connect with the YC community</Text>
        </Animated.View>

        <Animated.View
          entering={FadeInDown.duration(800).delay(400)}
          style={styles.form}
        >
          <TextInput
            style={styles.input}
            placeholder="Enter your nickname"
            placeholderTextColor={theme.colors.textSecondary}
            value={nickname}
            onChangeText={setNickname}
            autoCapitalize="words"
            autoCorrect={false}
            maxLength={30}
            editable={!isLoading}
            returnKeyType="next"
          />

          <TextInput
            style={styles.input}
            placeholder="Enter your company name"
            placeholderTextColor={theme.colors.textSecondary}
            value={companyName}
            onChangeText={setCompanyName}
            autoCapitalize="words"
            autoCorrect={false}
            maxLength={50}
            editable={!isLoading}
            returnKeyType="go"
            onSubmitEditing={handleConnect}
          />

          <TouchableOpacity
            style={[styles.button, isLoading && styles.buttonDisabled]}
            onPress={handleConnect}
            disabled={isLoading}
            activeOpacity={0.8}
          >
            {isLoading ? (
              <ActivityIndicator color={theme.colors.text} />
            ) : (
              <Text style={styles.buttonText}>Connect</Text>
            )}
          </TouchableOpacity>
        </Animated.View>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: theme.spacing.xl,
  },
  header: {
    alignItems: 'center',
    marginBottom: theme.spacing.xxl,
  },
  title: {
    fontSize: theme.fontSize.xxl,
    fontWeight: theme.fontWeight.bold,
    color: theme.colors.text,
    marginBottom: theme.spacing.sm,
    letterSpacing: 0.5,
  },
  subtitle: {
    fontSize: theme.fontSize.md,
    color: theme.colors.textSecondary,
    fontWeight: theme.fontWeight.regular,
  },
  form: {
    width: '100%',
    maxWidth: 400,
  },
  input: {
    backgroundColor: theme.colors.card,
    borderRadius: theme.borderRadius.md,
    paddingHorizontal: theme.spacing.lg,
    paddingVertical: theme.spacing.md,
    fontSize: theme.fontSize.md,
    color: theme.colors.text,
    marginBottom: theme.spacing.md,
    borderWidth: 1,
    borderColor: 'transparent',
  },
  button: {
    backgroundColor: theme.colors.primary,
    borderRadius: theme.borderRadius.md,
    paddingVertical: theme.spacing.md,
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 50,
    ...theme.shadows.medium,
  },
  buttonDisabled: {
    opacity: 0.6,
  },
  buttonText: {
    color: theme.colors.text,
    fontSize: theme.fontSize.md,
    fontWeight: theme.fontWeight.semibold,
  },
});
