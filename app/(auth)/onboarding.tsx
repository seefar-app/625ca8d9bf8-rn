import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Dimensions,
  Pressable,
  ImageBackground,
} from 'react-native';
import { router } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import Animated, {
  FadeIn,
  FadeInRight,
  FadeOutLeft,
  SlideInRight,
  SlideOutLeft,
} from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import * as Haptics from 'expo-haptics';
import { useTheme } from '@/hooks/useTheme';
import { useAuthStore } from '@/store/useAuthStore';
import { Button } from '@/components/ui/Button';

const { width } = Dimensions.get('window');

interface OnboardingStep {
  id: number;
  title: string;
  description: string;
  icon: keyof typeof Ionicons.glyphMap;
  image: string;
}

const steps: OnboardingStep[] = [
  {
    id: 1,
    title: 'Track Your Pipeline',
    description: 'Monitor deals in real-time, from prospecting to closing. Stay on top of every opportunity.',
    icon: 'analytics',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800',
  },
  {
    id: 2,
    title: 'Manage Leads',
    description: 'Capture, organize, and nurture leads efficiently. Never miss a potential customer.',
    icon: 'people',
    image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=800',
  },
  {
    id: 3,
    title: 'Boost Performance',
    description: 'Access insights, track metrics, and achieve your sales goals with powerful analytics.',
    icon: 'trending-up',
    image: 'https://images.unsplash.com/photo-1542744173-8e7e53415bb0?w=800',
  },
];

export default function OnboardingScreen() {
  const { colors } = useTheme();
  const insets = useSafeAreaInsets();
  const { setOnboarded } = useAuthStore();
  const [currentStep, setCurrentStep] = useState(0);

  const step = steps[currentStep];
  const isLastStep = currentStep === steps.length - 1;

  const handleNext = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    if (isLastStep) {
      setOnboarded(true);
      router.replace('/(tabs)');
    } else {
      setCurrentStep((prev) => prev + 1);
    }
  };

  const handleSkip = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    setOnboarded(true);
    router.replace('/(tabs)');
  };

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <ImageBackground
        source={{ uri: step.image }}
        style={styles.imageContainer}
      >
        <LinearGradient
          colors={['transparent', 'rgba(0,0,0,0.3)', 'rgba(0,0,0,0.8)']}
          style={styles.imageGradient}
        >
          <View style={[styles.header, { paddingTop: insets.top + 16 }]}>
            <Pressable onPress={handleSkip}>
              <Text style={styles.skipText}>Skip</Text>
            </Pressable>
          </View>

          <View style={styles.iconWrapper}>
            <Animated.View
              key={`icon-${step.id}`}
              entering={FadeIn.duration(400)}
              style={styles.iconContainer}
            >
              <Ionicons name={step.icon} size={48} color="#ffffff" />
            </Animated.View>
          </View>
        </LinearGradient>
      </ImageBackground>

      <View style={styles.contentContainer}>
        <Animated.View
          key={`content-${step.id}`}
          entering={SlideInRight.duration(400)}
          exiting={SlideOutLeft.duration(400)}
          style={styles.textContent}
        >
          <Text style={[styles.title, { color: colors.text }]}>{step.title}</Text>
          <Text style={[styles.description, { color: colors.textSecondary }]}>
            {step.description}
          </Text>
        </Animated.View>

        <View style={styles.pagination}>
          {steps.map((_, index) => (
            <View
              key={index}
              style={[
                styles.dot,
                {
                  backgroundColor:
                    index === currentStep ? colors.primary : colors.border,
                  width: index === currentStep ? 24 : 8,
                },
              ]}
            />
          ))}
        </View>

        <View style={[styles.footer, { paddingBottom: insets.bottom + 24 }]}>
          <Button
            title={isLastStep ? "Let's Go!" : 'Continue'}
            onPress={handleNext}
            fullWidth
            size="large"
            icon={isLastStep ? 'rocket' : 'arrow-forward'}
            iconPosition="right"
          />
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  imageContainer: {
    height: '55%',
  },
  imageGradient: {
    flex: 1,
  },
  header: {
    paddingHorizontal: 24,
    alignItems: 'flex-end',
  },
  skipText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '600',
  },
  iconWrapper: {
    flex: 1,
    justifyContent: 'flex-end',
    alignItems: 'center',
    paddingBottom: 40,
  },
  iconContainer: {
    width: 100,
    height: 100,
    borderRadius: 30,
    backgroundColor: 'rgba(255,255,255,0.15)',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: 'rgba(255,255,255,0.2)',
  },
  contentContainer: {
    flex: 1,
    paddingHorizontal: 24,
    paddingTop: 32,
  },
  textContent: {
    flex: 1,
  },
  title: {
    fontSize: 28,
    fontWeight: '800',
    textAlign: 'center',
    marginBottom: 12,
  },
  description: {
    fontSize: 16,
    lineHeight: 24,
    textAlign: 'center',
    paddingHorizontal: 16,
  },
  pagination: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginVertical: 24,
    gap: 8,
  },
  dot: {
    height: 8,
    borderRadius: 4,
  },
  footer: {
    paddingTop: 8,
  },
});