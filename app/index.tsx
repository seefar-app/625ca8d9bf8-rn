import React, { useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Dimensions,
  ImageBackground,
} from 'react-native';
import { router } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
  withDelay,
  withSequence,
  withTiming,
  FadeInUp,
  FadeIn,
} from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Button } from '@/components/ui/Button';
import { useAuthStore } from '@/store/useAuthStore';

const { width, height } = Dimensions.get('window');

export default function SplashScreen() {
  const insets = useSafeAreaInsets();
  const { isAuthenticated, isOnboarded } = useAuthStore();
  
  const logoScale = useSharedValue(0);
  const logoRotate = useSharedValue(-30);
  const shimmer = useSharedValue(0);

  useEffect(() => {
    logoScale.value = withDelay(300, withSpring(1, { damping: 12 }));
    logoRotate.value = withDelay(300, withSpring(0, { damping: 15 }));
    shimmer.value = withDelay(
      800,
      withSequence(
        withTiming(1, { duration: 600 }),
        withTiming(0.8, { duration: 300 })
      )
    );
  }, []);

  const logoAnimatedStyle = useAnimatedStyle(() => ({
    transform: [
      { scale: logoScale.value },
      { rotate: `${logoRotate.value}deg` },
    ],
    opacity: logoScale.value,
  }));

  const handleGetStarted = () => {
    if (isAuthenticated && isOnboarded) {
      router.replace('/(tabs)');
    } else if (isAuthenticated) {
      router.replace('/(auth)/onboarding');
    } else {
      router.replace('/(auth)/login');
    }
  };

  return (
    <ImageBackground
      source={{ uri: 'https://images.unsplash.com/photo-1557804506-669a67965ba0?w=1200' }}
      style={styles.background}
    >
      <LinearGradient
        colors={['rgba(5, 150, 105, 0.9)', 'rgba(16, 185, 129, 0.85)', 'rgba(0,0,0,0.7)']}
        locations={[0, 0.4, 1]}
        style={styles.gradient}
      >
        <View style={[styles.container, { paddingTop: insets.top + 60 }]}>
          {/* Logo */}
          <Animated.View style={[styles.logoContainer, logoAnimatedStyle]}>
            <LinearGradient
              colors={['#ffffff', '#ecfdf5']}
              style={styles.logoBg}
            >
              <Ionicons name="leaf" size={48} color="#059669" />
            </LinearGradient>
          </Animated.View>

          {/* Title */}
          <Animated.Text
            entering={FadeInUp.delay(500).duration(600)}
            style={styles.title}
          >
            SalesForce Pro
          </Animated.Text>

          <Animated.Text
            entering={FadeInUp.delay(650).duration(600)}
            style={styles.subtitle}
          >
            Forest Dreams Edition
          </Animated.Text>

          {/* Features */}
          <Animated.View
            entering={FadeIn.delay(900).duration(800)}
            style={styles.featuresContainer}
          >
            {[
              { icon: 'analytics-outline', text: 'Real-time Pipeline Tracking' },
              { icon: 'people-outline', text: 'Team Collaboration' },
              { icon: 'trending-up-outline', text: 'Performance Analytics' },
            ].map((feature, index) => (
              <Animated.View
                key={index}
                entering={FadeInUp.delay(1000 + index * 100).duration(400)}
                style={styles.featureItem}
              >
                <View style={styles.featureIcon}>
                  <Ionicons
                    name={feature.icon as any}
                    size={20}
                    color="#ffffff"
                  />
                </View>
                <Text style={styles.featureText}>{feature.text}</Text>
              </Animated.View>
            ))}
          </Animated.View>

          {/* Bottom Section */}
          <View style={[styles.bottomSection, { paddingBottom: insets.bottom + 40 }]}>
            <Animated.View entering={FadeInUp.delay(1300).duration(600)}>
              <Button
                title="Get Started"
                onPress={handleGetStarted}
                size="large"
                fullWidth
                icon="arrow-forward"
                iconPosition="right"
              />
            </Animated.View>

            <Animated.Text
              entering={FadeIn.delay(1500).duration(600)}
              style={styles.footerText}
            >
              Empowering sales teams worldwide
            </Animated.Text>
          </View>
        </View>
      </LinearGradient>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  background: {
    flex: 1,
    width: '100%',
    height: '100%',
  },
  gradient: {
    flex: 1,
  },
  container: {
    flex: 1,
    alignItems: 'center',
    paddingHorizontal: 24,
  },
  logoContainer: {
    marginBottom: 24,
  },
  logoBg: {
    width: 100,
    height: 100,
    borderRadius: 30,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.3,
    shadowRadius: 16,
    elevation: 10,
  },
  title: {
    fontSize: 36,
    fontWeight: '800',
    color: '#ffffff',
    textAlign: 'center',
    letterSpacing: -0.5,
  },
  subtitle: {
    fontSize: 16,
    color: 'rgba(255,255,255,0.8)',
    marginTop: 8,
    fontWeight: '500',
  },
  featuresContainer: {
    marginTop: 60,
    width: '100%',
  },
  featureItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
    backgroundColor: 'rgba(255,255,255,0.1)',
    padding: 16,
    borderRadius: 16,
  },
  featureIcon: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: 'rgba(255,255,255,0.2)',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  featureText: {
    fontSize: 16,
    color: '#ffffff',
    fontWeight: '600',
  },
  bottomSection: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    paddingHorizontal: 24,
  },
  footerText: {
    textAlign: 'center',
    color: 'rgba(255,255,255,0.6)',
    marginTop: 16,
    fontSize: 14,
  },
});