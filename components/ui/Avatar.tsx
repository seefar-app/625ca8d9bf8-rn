import React from 'react';
import { View, Text, StyleSheet, ViewStyle } from 'react-native';
import { Image } from 'expo-image';
import { useTheme } from '@/hooks/useTheme';

interface AvatarProps {
  source?: string;
  name?: string;
  size?: 'small' | 'medium' | 'large' | 'xlarge';
  showStatus?: boolean;
  isOnline?: boolean;
  style?: ViewStyle;
}

export function Avatar({
  source,
  name,
  size = 'medium',
  showStatus = false,
  isOnline = false,
  style,
}: AvatarProps) {
  const { colors } = useTheme();

  const sizes = {
    small: { container: 32, text: 12, status: 10 },
    medium: { container: 48, text: 16, status: 12 },
    large: { container: 64, text: 20, status: 14 },
    xlarge: { container: 96, text: 32, status: 18 },
  };

  const sizeConfig = sizes[size];

  const getInitials = (name: string) => {
    const parts = name.split(' ');
    if (parts.length >= 2) {
      return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
    }
    return name.substring(0, 2).toUpperCase();
  };

  return (
    <View
      style={[
        styles.container,
        {
          width: sizeConfig.container,
          height: sizeConfig.container,
          borderRadius: sizeConfig.container / 2,
          backgroundColor: colors.secondary,
        },
        style,
      ]}
    >
      {source ? (
        <Image
          source={{ uri: source }}
          style={[
            styles.image,
            {
              width: sizeConfig.container,
              height: sizeConfig.container,
              borderRadius: sizeConfig.container / 2,
            },
          ]}
          contentFit="cover"
        />
      ) : name ? (
        <Text
          style={[
            styles.initials,
            { fontSize: sizeConfig.text, color: colors.primary },
          ]}
        >
          {getInitials(name)}
        </Text>
      ) : null}
      {showStatus && (
        <View
          style={[
            styles.status,
            {
              width: sizeConfig.status,
              height: sizeConfig.status,
              borderRadius: sizeConfig.status / 2,
              backgroundColor: isOnline ? colors.success : colors.textTertiary,
              borderColor: colors.background,
            },
          ]}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    justifyContent: 'center',
    alignItems: 'center',
    overflow: 'hidden',
  },
  image: {
    position: 'absolute',
  },
  initials: {
    fontWeight: '600',
  },
  status: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    borderWidth: 2,
  },
});