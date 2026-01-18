import React from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Animated, { FadeInUp } from 'react-native-reanimated';
import * as Haptics from 'expo-haptics';
import { useTheme } from '@/hooks/useTheme';
import { Deal } from '@/types';
import { Badge } from '@/components/ui/Badge';
import { Card } from '@/components/ui/Card';
import { format } from 'date-fns';

interface DealCardProps {
  deal: Deal;
  onPress: () => void;
  index?: number;
}

export function DealCard({ deal, onPress, index = 0 }: DealCardProps) {
  const { colors } = useTheme();

  const stageVariants: Record<Deal['stage'], 'default' | 'success' | 'warning' | 'error' | 'info' | 'primary'> = {
    prospecting: 'default',
    qualification: 'info',
    proposal: 'warning',
    negotiation: 'primary',
    closed_won: 'success',
    closed_lost: 'error',
  };

  const stageLabels: Record<Deal['stage'], string> = {
    prospecting: 'Prospecting',
    qualification: 'Qualification',
    proposal: 'Proposal',
    negotiation: 'Negotiation',
    closed_won: 'Won',
    closed_lost: 'Lost',
  };

  const handlePress = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    onPress();
  };

  const probabilityColor = 
    deal.probability >= 70 ? colors.success :
    deal.probability >= 40 ? colors.warning :
    colors.textTertiary;

  return (
    <Animated.View entering={FadeInUp.delay(index * 80).duration(400)}>
      <Card variant="elevated" padding="none" style={styles.card}>
        <Pressable onPress={handlePress} style={styles.content}>
          <View style={styles.header}>
            <View style={styles.headerLeft}>
              <Text style={[styles.title, { color: colors.text }]} numberOfLines={1}>
                {deal.title}
              </Text>
              <Text style={[styles.value, { color: colors.primary }]}>
                ${deal.value.toLocaleString()}
              </Text>
            </View>
            <Badge
              label={stageLabels[deal.stage]}
              variant={stageVariants[deal.stage]}
              size="small"
            />
          </View>

          <View style={styles.progressContainer}>
            <View style={styles.progressHeader}>
              <Text style={[styles.progressLabel, { color: colors.textSecondary }]}>
                Probability
              </Text>
              <Text style={[styles.progressValue, { color: probabilityColor }]}>
                {deal.probability}%
              </Text>
            </View>
            <View style={[styles.progressBar, { backgroundColor: colors.backgroundTertiary }]}>
              <View
                style={[
                  styles.progressFill,
                  {
                    width: `${deal.probability}%`,
                    backgroundColor: probabilityColor,
                  },
                ]}
              />
            </View>
          </View>

          <View style={[styles.divider, { backgroundColor: colors.border }]} />

          <View style={styles.footer}>
            <View style={styles.footerItem}>
              <Ionicons name="calendar-outline" size={14} color={colors.textTertiary} />
              <Text style={[styles.footerText, { color: colors.textSecondary }]}>
                Close: {format(new Date(deal.closeDate), 'MMM d, yyyy')}
              </Text>
            </View>
            <Ionicons name="chevron-forward" size={18} color={colors.textTertiary} />
          </View>
        </Pressable>
      </Card>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  card: {
    marginBottom: 12,
  },
  content: {
    padding: 16,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  headerLeft: {
    flex: 1,
    marginRight: 12,
  },
  title: {
    fontSize: 16,
    fontWeight: '600',
  },
  value: {
    fontSize: 20,
    fontWeight: '700',
    marginTop: 4,
  },
  progressContainer: {
    marginTop: 16,
  },
  progressHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 6,
  },
  progressLabel: {
    fontSize: 12,
    fontWeight: '500',
  },
  progressValue: {
    fontSize: 12,
    fontWeight: '700',
  },
  progressBar: {
    height: 6,
    borderRadius: 3,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    borderRadius: 3,
  },
  divider: {
    height: 1,
    marginVertical: 12,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  footerItem: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  footerText: {
    fontSize: 13,
    marginLeft: 6,
  },
});