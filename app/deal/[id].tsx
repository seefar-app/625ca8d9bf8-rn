import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Pressable,
} from 'react-native';
import { useLocalSearchParams, router } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import Animated, { FadeInDown, FadeInUp, FadeIn } from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import * as Haptics from 'expo-haptics';
import { useTheme } from '@/hooks/useTheme';
import { useStore } from '@/store/useStore';
import { Deal } from '@/types';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Avatar } from '@/components/ui/Avatar';
import { format } from 'date-fns';

const stages: Deal['stage'][] = [
  'prospecting',
  'qualification',
  'proposal',
  'negotiation',
  'closed_won',
];

const stageLabels: Record<Deal['stage'], string> = {
  prospecting: 'Prospecting',
  qualification: 'Qualification',
  proposal: 'Proposal',
  negotiation: 'Negotiation',
  closed_won: 'Closed Won',
  closed_lost: 'Closed Lost',
};

export default function DealDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { colors } = useTheme();
  const insets = useSafeAreaInsets();
  const { getDealById, updateDealStage, activities } = useStore();
  const [deal, setDeal] = useState<Deal | undefined>();

  useEffect(() => {
    if (id) {
      setDeal(getDealById(id));
    }
  }, [id]);

  if (!deal) {
    return (
      <View style={[styles.container, { backgroundColor: colors.background }]}>
        <Text>Deal not found</Text>
      </View>
    );
  }

  const currentStageIndex = stages.indexOf(deal.stage);
  const dealActivities = activities.filter((a) => a.dealId === deal.id);

  const handleStageChange = (stage: Deal['stage']) => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    updateDealStage(deal.id, stage);
    setDeal((prev) => prev ? { ...prev, stage } : prev);
  };

  const stageVariants: Record<Deal['stage'], 'default' | 'success' | 'warning' | 'error' | 'info' | 'primary'> = {
    prospecting: 'default',
    qualification: 'info',
    proposal: 'warning',
    negotiation: 'primary',
    closed_won: 'success',
    closed_lost: 'error',
  };

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      {/* Header */}
      <LinearGradient
        colors={['#059669', '#10b981']}
        style={[styles.header, { paddingTop: insets.top + 16 }]}
      >
        <View style={styles.headerTop}>
          <Pressable
            onPress={() => router.back()}
            style={styles.backButton}
          >
            <Ionicons name="arrow-back" size={24} color="#ffffff" />
          </Pressable>
          <Pressable style={styles.moreButton}>
            <Ionicons name="ellipsis-horizontal" size={24} color="#ffffff" />
          </Pressable>
        </View>

        <Animated.View entering={FadeInDown.duration(500)} style={styles.headerContent}>
          <Badge
            label={stageLabels[deal.stage]}
            variant={stageVariants[deal.stage]}
            style={{ alignSelf: 'flex-start', marginBottom: 8 }}
          />
          <Text style={styles.dealTitle} numberOfLines={2}>{deal.title}</Text>
          <Text style={styles.dealValue}>${deal.value.toLocaleString()}</Text>
        </Animated.View>
      </LinearGradient>

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Stage Pipeline */}
        <Animated.View entering={FadeInUp.delay(200).duration(500)}>
          <Card variant="elevated" padding="medium" style={styles.stageCard}>
            <Text style={[styles.sectionTitle, { color: colors.text }]}>Pipeline Stage</Text>
            <View style={styles.stageContainer}>
              {stages.slice(0, 5).map((stage, index) => {
                const isActive = index <= currentStageIndex;
                const isCurrent = deal.stage === stage;
                return (
                  <Pressable
                    key={stage}
                    onPress={() => handleStageChange(stage)}
                    style={styles.stageItem}
                  >
                    <View
                      style={[
                        styles.stageCircle,
                        {
                          backgroundColor: isActive ? colors.primary : colors.backgroundTertiary,
                          borderColor: isCurrent ? colors.accent : 'transparent',
                          borderWidth: isCurrent ? 3 : 0,
                        },
                      ]}
                    >
                      {isActive && (
                        <Ionicons name="checkmark" size={14} color="#ffffff" />
                      )}
                    </View>
                    {index < 4 && (
                      <View
                        style={[
                          styles.stageLine,
                          {
                            backgroundColor: isActive ? colors.primary : colors.backgroundTertiary,
                          },
                        ]}
                      />
                    )}
                    <Text
                      style={[
                        styles.stageLabel,
                        {
                          color: isCurrent ? colors.primary : colors.textTertiary,
                          fontWeight: isCurrent ? '700' : '500',
                        },
                      ]}
                    >
                      {stageLabels[stage].split(' ')[0]}
                    </Text>
                  </Pressable>
                );
              })}
            </View>
          </Card>
        </Animated.View>

        {/* Deal Details */}
        <Animated.View entering={FadeInUp.delay(300).duration(500)}>
          <Card variant="elevated" padding="medium" style={styles.detailsCard}>
            <Text style={[styles.sectionTitle, { color: colors.text }]}>Details</Text>
            
            {[
              { icon: 'calendar-outline', label: 'Close Date', value: format(new Date(deal.closeDate), 'MMMM d, yyyy') },
              { icon: 'speedometer-outline', label: 'Probability', value: `${deal.probability}%` },
              { icon: 'time-outline', label: 'Created', value: format(new Date(deal.createdAt), 'MMM d, yyyy') },
              { icon: 'refresh-outline', label: 'Last Updated', value: format(new Date(deal.updatedAt), 'MMM d, yyyy') },
            ].map((item, index) => (
              <View
                key={item.label}
                style={[
                  styles.detailRow,
                  index < 3 && { borderBottomWidth: 1, borderBottomColor: colors.border },
                ]}
              >
                <View style={[styles.detailIcon, { backgroundColor: colors.secondary }]}>
                  <Ionicons name={item.icon as any} size={18} color={colors.primary} />
                </View>
                <View style={styles.detailContent}>
                  <Text style={[styles.detailLabel, { color: colors.textSecondary }]}>{item.label}</Text>
                  <Text style={[styles.detailValue, { color: colors.text }]}>{item.value}</Text>
                </View>
              </View>
            ))}
          </Card>
        </Animated.View>

        {/* Notes */}
        {deal.notes && (
          <Animated.View entering={FadeInUp.delay(400).duration(500)}>
            <Card variant="elevated" padding="medium" style={styles.notesCard}>
              <View style={styles.noteHeader}>
                <Ionicons name="document-text" size={20} color={colors.primary} />
                <Text style={[styles.sectionTitle, { color: colors.text, marginLeft: 8 }]}>Notes</Text>
              </View>
              <Text style={[styles.notesText, { color: colors.textSecondary }]}>
                {deal.notes}
              </Text>
            </Card>
          </Animated.View>
        )}

        {/* Recent Activity */}
        <Animated.View entering={FadeInUp.delay(500).duration(500)}>
          <Text style={[styles.sectionTitle, { color: colors.text, marginLeft: 4 }]}>
            Recent Activity
          </Text>
          <Card variant="elevated" padding="none">
            {dealActivities.length > 0 ? (
              dealActivities.slice(0, 3).map((activity, index) => (
                <View
                  key={activity.id}
                  style={[
                    styles.activityItem,
                    index < dealActivities.length - 1 && {
                      borderBottomWidth: 1,
                      borderBottomColor: colors.border,
                    },
                  ]}
                >
                  <View style={[styles.activityIcon, { backgroundColor: colors.secondary }]}>
                    <Ionicons
                      name={
                        activity.type === 'call' ? 'call' :
                        activity.type === 'meeting' ? 'people' :
                        activity.type === 'email' ? 'mail' : 'document-text'
                      }
                      size={16}
                      color={colors.primary}
                    />
                  </View>
                  <View style={styles.activityContent}>
                    <Text style={[styles.activityTitle, { color: colors.text }]}>
                      {activity.title}
                    </Text>
                    <Text style={[styles.activityTime, { color: colors.textTertiary }]}>
                      {format(new Date(activity.timestamp), 'MMM d, h:mm a')}
                    </Text>
                  </View>
                </View>
              ))
            ) : (
              <View style={styles.emptyActivity}>
                <Text style={[styles.emptyText, { color: colors.textTertiary }]}>
                  No activities yet
                </Text>
              </View>
            )}
          </Card>
        </Animated.View>

        {/* Action Buttons */}
        <Animated.View
          entering={FadeIn.delay(600).duration(500)}
          style={styles.actions}
        >
          <Button
            title="Log Activity"
            onPress={() => {}}
            variant="outline"
            icon="add-circle-outline"
            fullWidth
            style={{ marginBottom: 12 }}
          />
          <Button
            title="Mark as Won"
            onPress={() => handleStageChange('closed_won')}
            icon="trophy-outline"
            fullWidth
          />
        </Animated.View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    paddingHorizontal: 20,
    paddingBottom: 24,
  },
  headerTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 20,
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: 'rgba(255,255,255,0.2)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  moreButton: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: 'rgba(255,255,255,0.2)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  headerContent: {},
  dealTitle: {
    fontSize: 24,
    fontWeight: '700',
    color: '#ffffff',
    marginBottom: 8,
  },
  dealValue: {
    fontSize: 32,
    fontWeight: '800',
    color: '#ffffff',
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    padding: 16,
    paddingBottom: 40,
  },
  stageCard: {
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '700',
    marginBottom: 16,
  },
  stageContainer: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  stageItem: {
    flex: 1,
    alignItems: 'center',
  },
  stageCircle: {
    width: 28,
    height: 28,
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 1,
  },
  stageLine: {
    position: 'absolute',
    top: 13,
    left: '50%',
    right: '-50%',
    height: 2,
  },
  stageLabel: {
    fontSize: 10,
    marginTop: 8,
    textAlign: 'center',
  },
  detailsCard: {
    marginBottom: 16,
  },
  detailRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
  },
  detailIcon: {
    width: 36,
    height: 36,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
  },
  detailContent: {
    flex: 1,
    marginLeft: 12,
  },
  detailLabel: {
    fontSize: 12,
    fontWeight: '500',
  },
  detailValue: {
    fontSize: 15,
    fontWeight: '600',
    marginTop: 2,
  },
  notesCard: {
    marginBottom: 16,
  },
  noteHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  notesText: {
    fontSize: 14,
    lineHeight: 22,
  },
  activityItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 14,
  },
  activityIcon: {
    width: 36,
    height: 36,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
  },
  activityContent: {
    flex: 1,
    marginLeft: 12,
  },
  activityTitle: {
    fontSize: 14,
    fontWeight: '600',
  },
  activityTime: {
    fontSize: 12,
    marginTop: 2,
  },
  emptyActivity: {
    padding: 24,
    alignItems: 'center',
  },
  emptyText: {
    fontSize: 14,
  },
  actions: {
    marginTop: 24,
  },
});