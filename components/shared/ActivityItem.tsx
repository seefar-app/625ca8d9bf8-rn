import React from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Animated, { FadeInLeft } from 'react-native-reanimated';
import * as Haptics from 'expo-haptics';
import { useTheme } from '@/hooks/useTheme';
import { Activity } from '@/types';
import { format, isToday, isYesterday } from 'date-fns';

interface ActivityItemProps {
  activity: Activity;
  onPress?: () => void;
  index?: number;
}

export function ActivityItem({ activity, onPress, index = 0 }: ActivityItemProps) {
  const { colors } = useTheme();

  const typeConfig: Record<Activity['type'], { icon: keyof typeof Ionicons.glyphMap; color: string; bg: string }> = {
    call: { icon: 'call', color: colors.success, bg: colors.successLight },
    meeting: { icon: 'people', color: colors.info, bg: colors.infoLight },
    email: { icon: 'mail', color: colors.warning, bg: colors.warningLight },
    note: { icon: 'document-text', color: colors.textSecondary, bg: colors.backgroundTertiary },
    task: { icon: 'checkbox', color: colors.primary, bg: colors.secondary },
  };

  const config = typeConfig[activity.type];

  const formatTimestamp = (date: Date) => {
    const d = new Date(date);
    if (isToday(d)) return `Today, ${format(d, 'h:mm a')}`;
    if (isYesterday(d)) return `Yesterday, ${format(d, 'h:mm a')}`;
    return format(d, 'MMM d, h:mm a');
  };

  const handlePress = () => {
    if (onPress) {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
      onPress();
    }
  };

  return (
    <Animated.View entering={FadeInLeft.delay(index * 50).duration(300)}>
      <Pressable onPress={handlePress} style={styles.container}>
        <View style={[styles.iconContainer, { backgroundColor: config.bg }]}>
          <Ionicons name={config.icon} size={18} color={config.color} />
        </View>
        <View style={styles.content}>
          <View style={styles.header}>
            <Text style={[styles.title, { color: colors.text }]} numberOfLines={1}>
              {activity.title}
            </Text>
            {!activity.completed && (
              <View style={[styles.pendingDot, { backgroundColor: colors.warning }]} />
            )}
          </View>
          {activity.notes && (
            <Text style={[styles.notes, { color: colors.textSecondary }]} numberOfLines={2}>
              {activity.notes}
            </Text>
          )}
          <View style={styles.meta}>
            <Text style={[styles.timestamp, { color: colors.textTertiary }]}>
              {formatTimestamp(activity.timestamp)}
            </Text>
            {activity.duration && (
              <Text style={[styles.duration, { color: colors.textTertiary }]}>
                • {activity.duration} min
              </Text>
            )}
          </View>
        </View>
        <Ionicons name="chevron-forward" size={18} color={colors.textTertiary} />
      </Pressable>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: 16,
  },
  iconContainer: {
    width: 40,
    height: 40,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  content: {
    flex: 1,
    marginLeft: 12,
    marginRight: 8,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  title: {
    fontSize: 15,
    fontWeight: '600',
    flex: 1,
  },
  pendingDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginLeft: 8,
  },
  notes: {
    fontSize: 13,
    marginTop: 2,
    lineHeight: 18,
  },
  meta: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 4,
  },
  timestamp: {
    fontSize: 12,
  },
  duration: {
    fontSize: 12,
    marginLeft: 4,
  },
});