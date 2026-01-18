import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import Animated, { FadeInUp } from 'react-native-reanimated';
import { useTheme } from '@/hooks/useTheme';
import { Card } from '@/components/ui/Card';
import { Shadows } from '@/constants/Colors';

interface StatCardProps {
  title: string;
  value: string | number;
  change?: number;
  icon: keyof typeof Ionicons.glyphMap;
  gradient?: boolean;
  index?: number;
}

export function StatCard({
  title,
  value,
  change,
  icon,
  gradient = false,
  index = 0,
}: StatCardProps) {
  const { colors } = useTheme();

  const isPositive = change && change > 0;
  const changeColor = isPositive ? colors.success : colors.error;

  if (gradient) {
    return (
      <Animated.View
        entering={FadeInUp.delay(index * 100).duration(400)}
        style={[styles.container, Shadows.large]}
      >
        <LinearGradient
          colors={['#059669', '#10b981']}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.gradientCard}
        >
          <View style={styles.iconContainer}>
            <Ionicons name={icon} size={24} color="rgba(255,255,255,0.9)" />
          </View>
          <Text style={styles.gradientTitle}>{title}</Text>
          <Text style={styles.gradientValue}>{value}</Text>
          {change !== undefined && (
            <View style={styles.changeContainer}>
              <Ionicons
                name={isPositive ? 'trending-up' : 'trending-down'}
                size={14}
                color="rgba(255,255,255,0.9)"
              />
              <Text style={styles.gradientChange}>
                {isPositive ? '+' : ''}{change}%
              </Text>
            </View>
          )}
        </LinearGradient>
      </Animated.View>
    );
  }

  return (
    <Animated.View entering={FadeInUp.delay(index * 100).duration(400)}>
      <Card variant="elevated" padding="medium" style={styles.card}>
        <View
          style={[styles.iconContainer, { backgroundColor: colors.secondary }]}
        >
          <Ionicons name={icon} size={20} color={colors.primary} />
        </View>
        <Text style={[styles.title, { color: colors.textSecondary }]}>
          {title}
        </Text>
        <Text style={[styles.value, { color: colors.text }]}>{value}</Text>
        {change !== undefined && (
          <View style={styles.changeContainer}>
            <Ionicons
              name={isPositive ? 'trending-up' : 'trending-down'}
              size={14}
              color={changeColor}
            />
            <Text style={[styles.change, { color: changeColor }]}>
              {isPositive ? '+' : ''}{change}%
            </Text>
          </View>
        )}
      </Card>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    borderRadius: 24,
    overflow: 'hidden',
  },
  card: {
    flex: 1,
  },
  gradientCard: {
    flex: 1,
    padding: 16,
    borderRadius: 24,
  },
  iconContainer: {
    width: 40,
    height: 40,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
    backgroundColor: 'rgba(255,255,255,0.2)',
  },
  title: {
    fontSize: 13,
    fontWeight: '500',
    marginBottom: 4,
  },
  gradientTitle: {
    fontSize: 13,
    fontWeight: '500',
    color: 'rgba(255,255,255,0.8)',
    marginBottom: 4,
  },
  value: {
    fontSize: 24,
    fontWeight: '700',
  },
  gradientValue: {
    fontSize: 24,
    fontWeight: '700',
    color: '#ffffff',
  },
  changeContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 8,
  },
  change: {
    fontSize: 12,
    fontWeight: '600',
    marginLeft: 4,
  },
  gradientChange: {
    fontSize: 12,
    fontWeight: '600',
    color: 'rgba(255,255,255,0.9)',
    marginLeft: 4,
  },
});