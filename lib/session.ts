import AsyncStorage from '@react-native-async-storage/async-storage';
import { PulseConnectUser } from './supabase';

export const USER_SESSION_KEY = 'pulseconnect_user_session';

export async function getSession(): Promise<PulseConnectUser | null> {
  try {
    const sessionData = await AsyncStorage.getItem(USER_SESSION_KEY);
    if (sessionData) {
      return JSON.parse(sessionData) as PulseConnectUser;
    }
    return null;
  } catch (error) {
    console.error('Error getting session:', error);
    return null;
  }
}

export async function setSession(user: PulseConnectUser): Promise<void> {
  try {
    await AsyncStorage.setItem(USER_SESSION_KEY, JSON.stringify(user));
  } catch (error) {
    console.error('Error setting session:', error);
    throw error;
  }
}

export async function clearSession(): Promise<void> {
  try {
    await AsyncStorage.removeItem(USER_SESSION_KEY);
  } catch (error) {
    console.error('Error clearing session:', error);
    throw error;
  }
}
