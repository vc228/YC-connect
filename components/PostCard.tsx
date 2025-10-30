import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Linking,
  Alert,
} from 'react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { theme } from '@/lib/theme';
import { Post } from '@/lib/types';
import { formatRelativeTime } from '@/lib/utils';

interface PostCardProps {
  post: Post;
  index: number;
}

export default function PostCard({ post, index }: PostCardProps) {
  const handleOpenLink = async () => {
    if (!post.linkedin_url) return;

    try {
      const supported = await Linking.canOpenURL(post.linkedin_url);
      if (supported) {
        await Linking.openURL(post.linkedin_url);
      } else {
        Alert.alert('Error', 'Unable to open URL');
      }
    } catch (error) {
      console.error('Error opening URL:', error);
      Alert.alert('Error', 'Failed to open URL');
    }
  };

  return (
    <Animated.View
      entering={FadeInDown.duration(400)
        .delay(index * 100)
        .springify()
        .damping(15)}
      style={styles.card}
    >
      <View style={styles.header}>
        <View style={styles.userInfo}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>
              {post.nickname.charAt(0).toUpperCase()}
            </Text>
          </View>
          <View>
            <Text style={styles.nickname}>{post.nickname}</Text>
            {post.company_name && (
              <Text style={styles.companyName}>{post.company_name}</Text>
            )}
            <Text style={styles.timestamp}>
              {formatRelativeTime(post.created_at)}
            </Text>
          </View>
        </View>
      </View>

      <Text style={styles.message}>{post.message}</Text>

      {post.linkedin_url && (
        <TouchableOpacity
          style={styles.linkButton}
          onPress={handleOpenLink}
          activeOpacity={0.8}
        >
          <Text style={styles.linkButtonText}>Open Link</Text>
        </TouchableOpacity>
      )}
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: theme.colors.card,
    borderRadius: theme.borderRadius.md,
    padding: theme.spacing.md,
    marginBottom: theme.spacing.md,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.05)',
    ...theme.shadows.small,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: theme.spacing.md,
  },
  userInfo: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: theme.borderRadius.full,
    backgroundColor: theme.colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: theme.spacing.sm,
  },
  avatarText: {
    fontSize: theme.fontSize.md,
    fontWeight: theme.fontWeight.semibold,
    color: theme.colors.text,
  },
  nickname: {
    fontSize: theme.fontSize.md,
    fontWeight: theme.fontWeight.semibold,
    color: theme.colors.text,
    marginBottom: 2,
  },
  companyName: {
    fontSize: theme.fontSize.sm,
    color: theme.colors.textSecondary,
    fontWeight: theme.fontWeight.regular,
    marginBottom: 2,
  },
  timestamp: {
    fontSize: theme.fontSize.xs,
    color: theme.colors.textSecondary,
    fontWeight: theme.fontWeight.regular,
  },
  message: {
    fontSize: theme.fontSize.md,
    color: theme.colors.text,
    lineHeight: 22,
    marginBottom: theme.spacing.md,
  },
  linkButton: {
    backgroundColor: theme.colors.primary,
    borderRadius: theme.borderRadius.sm,
    paddingVertical: theme.spacing.sm,
    paddingHorizontal: theme.spacing.md,
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'flex-start',
  },
  linkButtonText: {
    color: theme.colors.text,
    fontSize: theme.fontSize.sm,
    fontWeight: theme.fontWeight.semibold,
  },
});
