import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  RefreshControl,
  Pressable,
} from 'react-native';
import { router } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import Animated, { FadeInDown, FadeInUp } from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import * as Haptics from 'expo-haptics';
import { useTheme } from '@/hooks/useTheme';
import { useAuthStore } from '@/store/useAuthStore';
import { useStore } from '@/store/useStore';
import { Avatar } from '@/components/ui/Avatar';
import { Card } from '@/components/ui/Card';
import { StatCard } from '@/components/shared/StatCard';
import { DealCard } from '@/components/shared/DealCard';
import { QuickAction } from '@/components/shared/QuickAction';
import { SkeletonListItem } from '@/components/ui/Skeleton';

export default function HomeScreen() {
  const { colors } = useTheme();
  const insets = useSafeAreaInsets();
  const { user } = useAuthStore();
  const { deals, dashboardStats, fetchDeals, isLoading } = useStore();
  const [refreshing, setRefreshing] = useState(false);

  useEffect(() => {
    fetchDeals();
  }, []);

  const onRefresh = async () => {
    setRefreshing(true);
    await fetchDeals();
    setRefreshing(false);
  };

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good morning';
    if (hour < 17) return 'Good afternoon';
    return 'Good evening';
  };

  const quotaPercentage = user ? Math.round((user.quotaProgress / user.quota) * 100) : 0;

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      {/* Header */}
      <LinearGradient
        colors={['#059669', '#10b981', '#34d399']}
        style={[styles.header, { paddingTop: insets.top + 16 }]}
      >
        <Animated.View entering={FadeInDown.duration(500)} style={styles.headerContent}>
          <View style={styles.headerTop}>
            <View>
              <Text style={styles.greeting}>{getGreeting()}</Text>
              <Text style={styles.userName}>{user?.name || 'Sales Pro'}</Text>
            </View>
            <Pressable onPress={() => router.push('/(tabs)/profile')}>
              <Avatar
                source={user?.avatar}
                name={user?.name}
                size="medium"
                showStatus
                isOnline
              />
            </Pressable>
          </View>

          {/* Quota Progress Card */}
          <Card variant="elevated" padding="medium" style={styles.quotaCard}>
            <View style={styles.quotaHeader}>
              <View style={styles.quotaIconContainer}>
                <Ionicons name="trophy" size={20} color="#f59e0b" />
              </View>
              <View style={styles.quotaInfo}>
                <Text style={[styles.quotaLabel, { color: colors.textSecondary }]}>
                  Monthly Quota
                </Text>
                <Text style={[styles.quotaValue, { color: colors.text }]}>
                  ${user?.quotaProgress?.toLocaleString() || 0} / ${user?.quota?.toLocaleString() || 0}
                </Text>
              </View>
              <Text style={[styles.quotaPercentage, { color: colors.primary }]}>
                {quotaPercentage}%
              </Text>
            </View>
            <View style={[styles.quotaBar, { backgroundColor: colors.backgroundTertiary }]}>
              <LinearGradient
                colors={['#059669', '#10b981']}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 0 }}
                style={[styles.quotaFill, { width: `${Math.min(quotaPercentage, 100)}%` }]}
              />
            </View>
          </Card>
        </Animated.View>
      </LinearGradient>

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
      >
        {/* Quick Actions */}
        <Animated.View entering={FadeInUp.delay(200).duration(500)}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>Quick Actions</Text>
          <View style={styles.quickActions}>
            <QuickAction
              icon="add-circle"
              label="New Lead"
              onPress={() => {
                Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
                router.push('/(tabs)/leads');
              }}
              gradient
              index={0}
            />
            <QuickAction
              icon="call"
              label="Log Call"
              onPress={() => {
                Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
                router.push('/(tabs)/activity');
              }}
              index={1}
            />
            <QuickAction
              icon="calendar"
              label="Schedule"
              onPress={() => {
                Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
                router.push('/(tabs)/activity');
              }}
              index={2}
            />
          </View>
        </Animated.View>

        {/* Stats Grid */}
        <Animated.View entering={FadeInUp.delay(300).duration(500)}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>Performance</Text>
          <View style={styles.statsGrid}>
            <View style={styles.statsRow}>
              <StatCard
                title="Revenue"
                value={`$${(dashboardStats.totalRevenue / 1000).toFixed(0)}K`}
                change={dashboardStats.revenueChange}
                icon="cash"
                gradient
                index={0}
              />
              <StatCard
                title="Deals Won"
                value={dashboardStats.dealsWon}
                change={dashboardStats.dealsWonChange}
                icon="checkmark-circle"
                index={1}
              />
            </View>
            <View style={styles.statsRow}>
              <StatCard
                title="New Leads"
                value={dashboardStats.newLeads}
                change={dashboardStats.newLeadsChange}
                icon="people"
                index={2}
              />
              <StatCard
                title="Conversion"
                value={`${dashboardStats.conversionRate}%`}
                change={dashboardStats.conversionRateChange}
                icon="trending-up"
                index={3}
              />
            </View>
          </View>
        </Animated.View>

        {/* Active Deals */}
        <Animated.View entering={FadeInUp.delay(400).duration(500)}>
          <View style={styles.sectionHeader}>
            <Text style={[styles.sectionTitle, { color: colors.text }]}>Active Deals</Text>
            <Pressable
              onPress={() => router.push('/(tabs)/leads')}
              style={styles.seeAllButton}
            >
              <Text style={[styles.seeAllText, { color: colors.primary }]}>See All</Text>
              <Ionicons name="chevron-forward" size={16} color={colors.primary} />
            </Pressable>
          </View>

          {isLoading ? (
            <View style={styles.dealsContainer}>
              {[1, 2].map((i) => (
                <Card key={i} variant="elevated" padding="medium" style={{ marginBottom: 12 }}>
                  <SkeletonListItem />
                </Card>
              ))}
            </View>
          ) : (
            <View style={styles.dealsContainer}>
              {deals.slice(0, 3).map((deal, index) => (
                <DealCard
                  key={deal.id}
                  deal={deal}
                  onPress={() => router.push(`/deal/${deal.id}`)}
                  index={index}
                />
              ))}
            </View>
          )}
        </Animated.View>

        {/* Pipeline Summary */}
        <Animated.View entering={FadeInUp.delay(500).duration(500)}>
          <Card variant="elevated" padding="medium" style={styles.pipelineCard}>
            <View style={styles.pipelineHeader}>
              <View style={[styles.pipelineIcon, { backgroundColor: colors.secondary }]}>
                <Ionicons name="git-branch" size={20} color={colors.primary} />
              </View>
              <View style={styles.pipelineInfo}>
                <Text style={[styles.pipelineLabel, { color: colors.textSecondary }]}>
                  Total Pipeline Value
                </Text>
                <Text style={[styles.pipelineValue, { color: colors.text }]}>
                  ${dashboardStats.pipelineValue.toLocaleString()}
                </Text>
              </View>
              <Ionicons name="chevron-forward" size={20} color={colors.textTertiary} />
            </View>
          </Card>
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
    paddingBottom: 80,
  },
  headerContent: {},
  headerTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 24,
  },
  greeting: {
    fontSize: 14,
    color: 'rgba(255,255,255,0.8)',
    fontWeight: '500',
  },
  userName: {
    fontSize: 24,
    fontWeight: '700',
    color: '#ffffff',
    marginTop: 4,
  },
  quotaCard: {
    marginTop: 8,
  },
  quotaHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  quotaIconContainer: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: '#fef3c7',
    justifyContent: 'center',
    alignItems: 'center',
  },
  quotaInfo: {
    flex: 1,
    marginLeft: 12,
  },
  quotaLabel: {
    fontSize: 12,
    fontWeight: '500',
  },
  quotaValue: {
    fontSize: 16,
    fontWeight: '700',
    marginTop: 2,
  },
  quotaPercentage: {
    fontSize: 20,
    fontWeight: '800',
  },
  quotaBar: {
    height: 8,
    borderRadius: 4,
    overflow: 'hidden',
  },
  quotaFill: {
    height: '100%',
    borderRadius: 4,
  },
  scrollView: {
    flex: 1,
    marginTop: -50,
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingBottom: 100,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 16,
    marginTop: 24,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 24,
    marginBottom: 16,
  },
  seeAllButton: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  seeAllText: {
    fontSize: 14,
    fontWeight: '600',
  },
  quickActions: {
    flexDirection: 'row',
  },
  statsGrid: {
    gap: 12,
  },
  statsRow: {
    flexDirection: 'row',
    gap: 12,
  },
  dealsContainer: {},
  pipelineCard: {
    marginTop: 24,
  },
  pipelineHeader: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  pipelineIcon: {
    width: 44,
    height: 44,
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
  },
  pipelineInfo: {
    flex: 1,
    marginLeft: 12,
  },
  pipelineLabel: {
    fontSize: 13,
    fontWeight: '500',
  },
  pipelineValue: {
    fontSize: 20,
    fontWeight: '700',
    marginTop: 2,
  },
});