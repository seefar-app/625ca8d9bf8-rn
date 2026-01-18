import React from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Animated, { FadeInRight } from 'react-native-reanimated';
import * as Haptics from 'expo-haptics';
import { useTheme } from '@/hooks/useTheme';
import { Lead } from '@/types';
import { Avatar } from '@/components/ui/Avatar';
import { Badge } from '@/components/ui/Badge';
import { Card } from '@/components/ui/Card';
import { format } from 'date-fns';

interface LeadCardProps {
  lead: Lead;
  onPress: () => void;
  index?: number;
}

export function LeadCard({ lead, onPress, index = 0 }: LeadCardProps) {
  const { colors } = useTheme();

  const statusVariants: Record<Lead['status'], 'default' | 'success' | 'warning' | 'error' | 'info' | 'primary'> = {
    new: 'info',
    contacted: 'warning',
    qualified: 'success',
    not_interested: 'default',
    lost: 'error',
  };

  const statusLabels: Record<Lead['status'], string> = {
    new: 'New',
    contacted: 'Contacted',
    qualified: 'Qualified',
    not_interested: 'Not Interested',
    lost: 'Lost',
  };

  const sourceIcons: Record<Lead['source'], keyof typeof Ionicons.glyphMap> = {
    website: 'globe-outline',
    referral: 'people-outline',
    cold_call: 'call-outline',
    event: 'calendar-outline',
    social: 'share-social-outline',
  };

  const handlePress = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    onPress();
  };

  return (
    <Animated.View entering={FadeInRight.delay(index * 50).duration(300)}>
      <Card variant="elevated" padding="none" style={styles.card}>
        <Pressable onPress={handlePress} style={styles.content}>
          <View style={styles.header}>
            <Avatar
              name={lead.name}
              size="medium"
              source={`https://ui-avatars.com/api/?name=${encodeURIComponent(lead.name)}&background=059669&color=fff&size=96`}
            />
            <View style={styles.headerInfo}>
              <Text style={[styles.name, { color: colors.text }]}>{lead.name}</Text>
              <Text style={[styles.company, { color: colors.textSecondary }]}>
                {lead.company}
              </Text>
            </View>
            <Badge
              label={statusLabels[lead.status]}
              variant={statusVariants[lead.status]}
              size="small"
            />
          </View>

          <View style={[styles.divider, { backgroundColor: colors.border }]} />

          <View style={styles.details}>
            <View style={styles.detailItem}>
              <View style={[styles.detailIcon, { backgroundColor: colors.secondary }]}>
                <Ionicons name="cash-outline" size={14} color={colors.primary} />
              </View>
              <Text style={[styles.detailValue, { color: colors.text }]}>
                ${lead.value.toLocaleString()}
              </Text>
            </View>
            <View style={styles.detailItem}>
              <View style={[styles.detailIcon, { backgroundColor: colors.secondary }]}>
                <Ionicons name={sourceIcons[lead.source]} size={14} color={colors.primary} />
              </View>
              <Text style={[styles.detailValue, { color: colors.text }]}>
                {lead.source.replace('_', ' ')}
              </Text>
            </View>
            <View style={styles.detailItem}>
              <View style={[styles.detailIcon, { backgroundColor: colors.secondary }]}>
                <Ionicons name="time-outline" size={14} color={colors.primary} />
              </View>
              <Text style={[styles.detailValue, { color: colors.textSecondary }]}>
                {format(new Date(lead.updatedAt), 'MMM d')}
              </Text>
            </View>
          </View>

          <View style={styles.footer}>
            <Ionicons name="chevron-forward" size={20} color={colors.textTertiary} />
          </View>
        </Pressable>
      </Card>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  card: {
    marginBottom: 12,
    marginHorizontal: 16,
  },
  content: {
    padding: 16,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  headerInfo: {
    flex: 1,
    marginLeft: 12,
  },
  name: {
    fontSize: 16,
    fontWeight: '600',
  },
  company: {
    fontSize: 14,
    marginTop: 2,
  },
  divider: {
    height: 1,
    marginVertical: 12,
  },
  details: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  detailItem: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  detailIcon: {
    width: 28,
    height: 28,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 8,
  },
  detailValue: {
    fontSize: 13,
    fontWeight: '500',
  },
  footer: {
    position: 'absolute',
    right: 16,
    top: '50%',
    marginTop: -10,
  },
});