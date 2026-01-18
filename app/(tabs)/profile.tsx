import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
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
import { Avatar } from '@/components/ui/Avatar';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';

interface MenuItem {
  icon: keyof typeof Ionicons.glyphMap;
  label: string;
  subtitle?: string;
  onPress: () => void;
  badge?: string;
  destructive?: boolean;
}

export default function ProfileScreen() {
  const { colors } = useTheme();
  const insets = useSafeAreaInsets();
  const { user, logout } = useAuthStore();

  const quotaPercentage = user ? Math.round((user.quotaProgress / user.quota) * 100) : 0;

  const menuSections: { title: string; items: MenuItem[] }[] = [
    {
      title: 'Account',
      items: [
        {
          icon: 'person-outline',
          label: 'Personal Information',
          subtitle: 'Name, email, phone',
          onPress: () => {},
        },
        {
          icon: 'shield-checkmark-outline',
          label: 'Security',
          subtitle: 'Password, 2FA',
          onPress: () => {},
        },
        {
          icon: 'notifications-outline',
          label: 'Notifications',
          subtitle: 'Push, email preferences',
          onPress: () => {},
          badge: '3 new',
        },
      ],
    },
    {
      title: 'Sales',
      items: [
        {
          icon: 'analytics-outline',
          label: 'Performance Reports',
          subtitle: 'View your sales metrics',
          onPress: () => {},
        },
        {
          icon: 'people-outline',
          label: 'Team',
          subtitle: 'View team members',
          onPress: () => {},
        },
        {
          icon: 'trophy-outline',
          label: 'Achievements',
          subtitle: '8 badges earned',
          onPress: () => {},
        },
      ],
    },
    {
      title: 'App',
      items: [
        {
          icon: 'moon-outline',
          label: 'Appearance',
          subtitle: 'Theme, display settings',
          onPress: () => {},
        },
        {
          icon: 'help-circle-outline',
          label: 'Help & Support',
          subtitle: 'FAQ, contact us',
          onPress: () => {},
        },
        {
          icon: 'information-circle-outline',
          label: 'About',
          subtitle: 'Version 1.0.0',
          onPress: () => {},
        },
      ],
    },
    {
      title: '',
      items: [
        {
          icon: 'log-out-outline',
          label: 'Sign Out',
          onPress: () => {
            Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning);
            logout();
            router.replace('/');
          },
          destructive: true,
        },
      ],
    },
  ];

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Header */}
        <LinearGradient
          colors={['#059669', '#10b981', '#34d399']}
          style={[styles.header, { paddingTop: insets.top + 20 }]}
        >
          <Animated.View entering={FadeInDown.duration(500)} style={styles.profileSection}>
            <Avatar
              source={user?.avatar}
              name={user?.name}
              size="xlarge"
              showStatus
              isOnline
            />
            <Text style={styles.userName}>{user?.name || 'Sales Pro'}</Text>
            <Text style={styles.userEmail}>{user?.email}</Text>
            <Badge
              label={user?.role === 'manager' ? 'Manager' : 'Sales Rep'}
              variant="primary"
              style={styles.roleBadge}
            />
          </Animated.View>
        </LinearGradient>

        {/* Quota Card */}
        <Animated.View
          entering={FadeInUp.delay(200).duration(500)}
          style={styles.quotaContainer}
        >
          <Card variant="elevated" padding="medium">
            <View style={styles.quotaHeader}>
              <View>
                <Text style={[styles.quotaLabel, { color: colors.textSecondary }]}>
                  Monthly Quota Progress
                </Text>
                <Text style={[styles.quotaValue, { color: colors.text }]}>
                  ${user?.quotaProgress?.toLocaleString() || 0}
                  <Text style={[styles.quotaTotal, { color: colors.textTertiary }]}>
                    {' '}/ ${user?.quota?.toLocaleString() || 0}
                  </Text>
                </Text>
              </View>
              <View style={[styles.quotaCircle, { borderColor: colors.primary }]}>
                <Text style={[styles.quotaPercent, { color: colors.primary }]}>
                  {quotaPercentage}%
                </Text>
              </View>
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

        {/* Menu Sections */}
        {menuSections.map((section, sectionIndex) => (
          <Animated.View
            key={sectionIndex}
            entering={FadeInUp.delay(300 + sectionIndex * 100).duration(500)}
            style={styles.menuSection}
          >
            {section.title && (
              <Text style={[styles.sectionTitle, { color: colors.textSecondary }]}>
                {section.title}
              </Text>
            )}
            <Card variant="elevated" padding="none">
              {section.items.map((item, index) => (
                <Pressable
                  key={index}
                  onPress={() => {
                    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
                    item.onPress();
                  }}
                  style={[
                    styles.menuItem,
                    index < section.items.length - 1 && {
                      borderBottomWidth: 1,
                      borderBottomColor: colors.border,
                    },
                  ]}
                >
                  <View
                    style={[
                      styles.menuIconContainer,
                      {
                        backgroundColor: item.destructive
                          ? colors.errorLight
                          : colors.secondary,
                      },
                    ]}
                  >
                    <Ionicons
                      name={item.icon}
                      size={20}
                      color={item.destructive ? colors.error : colors.primary}
                    />
                  </View>
                  <View style={styles.menuContent}>
                    <Text
                      style={[
                        styles.menuLabel,
                        { color: item.destructive ? colors.error : colors.text },
                      ]}
                    >
                      {item.label}
                    </Text>
                    {item.subtitle && (
                      <Text style={[styles.menuSubtitle, { color: colors.textTertiary }]}>
                        {item.subtitle}
                      </Text>
                    )}
                  </View>
                  {item.badge && (
                    <Badge label={item.badge} variant="primary" size="small" />
                  )}
                  {!item.destructive && (
                    <Ionicons name="chevron-forward" size={18} color={colors.textTertiary} />
                  )}
                </Pressable>
              ))}
            </Card>
          </Animated.View>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: 120,
  },
  header: {
    alignItems: 'center',
    paddingBottom: 40,
    paddingHorizontal: 20,
  },
  profileSection: {
    alignItems: 'center',
  },
  userName: {
    fontSize: 24,
    fontWeight: '700',
    color: '#ffffff',
    marginTop: 16,
  },
  userEmail: {
    fontSize: 14,
    color: 'rgba(255,255,255,0.8)',
    marginTop: 4,
  },
  roleBadge: {
    marginTop: 12,
    backgroundColor: 'rgba(255,255,255,0.2)',
  },
  quotaContainer: {
    marginTop: -20,
    marginHorizontal: 16,
  },
  quotaHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  quotaLabel: {
    fontSize: 13,
    fontWeight: '500',
  },
  quotaValue: {
    fontSize: 22,
    fontWeight: '700',
    marginTop: 4,
  },
  quotaTotal: {
    fontSize: 14,
    fontWeight: '500',
  },
  quotaCircle: {
    width: 56,
    height: 56,
    borderRadius: 28,
    borderWidth: 3,
    justifyContent: 'center',
    alignItems: 'center',
  },
  quotaPercent: {
    fontSize: 14,
    fontWeight: '700',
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
  menuSection: {
    marginTop: 24,
    marginHorizontal: 16,
  },
  sectionTitle: {
    fontSize: 13,
    fontWeight: '600',
    marginBottom: 8,
    marginLeft: 4,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 14,
  },
  menuIconContainer: {
    width: 40,
    height: 40,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  menuContent: {
    flex: 1,
    marginLeft: 12,
  },
  menuLabel: {
    fontSize: 15,
    fontWeight: '600',
  },
  menuSubtitle: {
    fontSize: 13,
    marginTop: 2,
  },
});