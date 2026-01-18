import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SectionList,
  RefreshControl,
  Pressable,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import Animated, { FadeInDown, FadeInUp } from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import * as Haptics from 'expo-haptics';
import { useTheme } from '@/hooks/useTheme';
import { useStore } from '@/store/useStore';
import { Activity } from '@/types';
import { ActivityItem } from '@/components/shared/ActivityItem';
import { Card } from '@/components/ui/Card';
import { format, isToday, isYesterday, isThisWeek, parseISO } from 'date-fns';

interface Section {
  title: string;
  data: Activity[];
}

export default function ActivityScreen() {
  const { colors } = useTheme();
  const insets = useSafeAreaInsets();
  const { activities, fetchActivities, dashboardStats, isLoading } = useStore();
  const [refreshing, setRefreshing] = useState(false);
  const [selectedType, setSelectedType] = useState<Activity['type'] | 'all'>('all');

  useEffect(() => {
    fetchActivities();
  }, []);

  const onRefresh = async () => {
    setRefreshing(true);
    await fetchActivities();
    setRefreshing(false);
  };

  const typeFilters: { value: Activity['type'] | 'all'; label: string; icon: keyof typeof Ionicons.glyphMap }[] = [
    { value: 'all', label: 'All', icon: 'apps' },
    { value: 'call', label: 'Calls', icon: 'call' },
    { value: 'meeting', label: 'Meetings', icon: 'people' },
    { value: 'email', label: 'Emails', icon: 'mail' },
    { value: 'task', label: 'Tasks', icon: 'checkbox' },
  ];

  const filteredActivities = selectedType === 'all'
    ? activities
    : activities.filter((a) => a.type === selectedType);

  const groupActivitiesByDate = (): Section[] => {
    const groups: Record<string, Activity[]> = {};

    filteredActivities.forEach((activity) => {
      const date = new Date(activity.timestamp);
      let key: string;

      if (isToday(date)) {
        key = 'Today';
      } else if (isYesterday(date)) {
        key = 'Yesterday';
      } else if (isThisWeek(date)) {
        key = format(date, 'EEEE');
      } else {
        key = format(date, 'MMM d, yyyy');
      }

      if (!groups[key]) {
        groups[key] = [];
      }
      groups[key].push(activity);
    });

    return Object.entries(groups).map(([title, data]) => ({
      title,
      data: data.sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime()),
    }));
  };

  const sections = groupActivitiesByDate();

  const renderHeader = () => (
    <>
      <LinearGradient
        colors={['#059669', '#10b981']}
        style={[styles.header, { paddingTop: insets.top + 16 }]}
      >
        <Animated.View entering={FadeInDown.duration(500)}>
          <Text style={styles.headerTitle}>Activity</Text>
          <Text style={styles.headerSubtitle}>
            {dashboardStats.activitiesThisWeek} activities this week
          </Text>
        </Animated.View>
      </LinearGradient>

      {/* Stats Cards */}
      <Animated.View
        entering={FadeInUp.delay(200).duration(500)}
        style={styles.statsContainer}
      >
        <Card variant="elevated" padding="medium" style={styles.statsCard}>
          <View style={styles.statsRow}>
            {[
              { icon: 'call', label: 'Calls', value: 12, color: colors.success },
              { icon: 'people', label: 'Meetings', value: 8, color: colors.info },
              { icon: 'mail', label: 'Emails', value: 15, color: colors.warning },
              { icon: 'checkbox', label: 'Tasks', value: 7, color: colors.primary },
            ].map((stat, index) => (
              <View key={stat.label} style={styles.statItem}>
                <View style={[styles.statIcon, { backgroundColor: `${stat.color}20` }]}>
                  <Ionicons name={stat.icon as any} size={18} color={stat.color} />
                </View>
                <Text style={[styles.statValue, { color: colors.text }]}>{stat.value}</Text>
                <Text style={[styles.statLabel, { color: colors.textTertiary }]}>{stat.label}</Text>
              </View>
            ))}
          </View>
        </Card>
      </Animated.View>

      {/* Type Filters */}
      <Animated.View
        entering={FadeInUp.delay(300).duration(500)}
        style={styles.filtersContainer}
      >
        <View style={styles.filtersList}>
          {typeFilters.map((filter) => (
            <Pressable
              key={filter.value}
              onPress={() => {
                Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
                setSelectedType(filter.value);
              }}
              style={[
                styles.filterButton,
                {
                  backgroundColor:
                    selectedType === filter.value ? colors.primary : colors.backgroundSecondary,
                },
              ]}
            >
              <Ionicons
                name={filter.icon}
                size={16}
                color={selectedType === filter.value ? '#ffffff' : colors.textSecondary}
              />
              <Text
                style={[
                  styles.filterText,
                  {
                    color: selectedType === filter.value ? '#ffffff' : colors.textSecondary,
                  },
                ]}
              >
                {filter.label}
              </Text>
            </Pressable>
          ))}
        </View>
      </Animated.View>
    </>
  );

  const renderSectionHeader = ({ section }: { section: Section }) => (
    <View style={[styles.sectionHeader, { backgroundColor: colors.background }]}>
      <Text style={[styles.sectionTitle, { color: colors.text }]}>{section.title}</Text>
    </View>
  );

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <SectionList
        sections={sections}
        keyExtractor={(item) => item.id}
        ListHeaderComponent={renderHeader}
        renderSectionHeader={renderSectionHeader}
        renderItem={({ item, index }) => (
          <View style={{ backgroundColor: colors.card, marginHorizontal: 16, borderRadius: 16 }}>
            <ActivityItem activity={item} index={index} />
          </View>
        )}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
        contentContainerStyle={styles.listContent}
        stickySectionHeadersEnabled={false}
        showsVerticalScrollIndicator={false}
        ItemSeparatorComponent={() => <View style={{ height: 8 }} />}
        SectionSeparatorComponent={() => <View style={{ height: 8 }} />}
      />

      {/* FAB for logging activity */}
      <Pressable
        onPress={() => {
          Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
        }}
        style={[styles.fab, { bottom: insets.bottom + 90 }]}
      >
        <LinearGradient
          colors={['#059669', '#10b981']}
          style={styles.fabGradient}
        >
          <Ionicons name="add" size={28} color="#ffffff" />
        </LinearGradient>
      </Pressable>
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
  headerTitle: {
    fontSize: 32,
    fontWeight: '800',
    color: '#ffffff',
  },
  headerSubtitle: {
    fontSize: 14,
    color: 'rgba(255,255,255,0.8)',
    marginTop: 4,
  },
  statsContainer: {
    paddingHorizontal: 16,
    marginTop: -12,
  },
  statsCard: {
    borderRadius: 20,
  },
  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  statItem: {
    alignItems: 'center',
    flex: 1,
  },
  statIcon: {
    width: 40,
    height: 40,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
  },
  statValue: {
    fontSize: 18,
    fontWeight: '700',
  },
  statLabel: {
    fontSize: 11,
    fontWeight: '500',
    marginTop: 2,
  },
  filtersContainer: {
    marginTop: 20,
    paddingHorizontal: 16,
  },
  filtersList: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  filterButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 8,
    paddingHorizontal: 14,
    borderRadius: 20,
    gap: 6,
  },
  filterText: {
    fontSize: 13,
    fontWeight: '600',
  },
  sectionHeader: {
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  sectionTitle: {
    fontSize: 15,
    fontWeight: '700',
  },
  listContent: {
    paddingBottom: 120,
  },
  fab: {
    position: 'absolute',
    right: 20,
    shadowColor: '#059669',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 5,
  },
  fabGradient: {
    width: 56,
    height: 56,
    borderRadius: 28,
    justifyContent: 'center',
    alignItems: 'center',
  },
});