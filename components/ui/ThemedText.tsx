import { Text, TextProps, StyleSheet } from 'react-native';
import { useTheme } from '@/hooks/useTheme';

interface ThemedTextProps extends TextProps {
  variant?: 'default' | 'secondary' | 'tertiary' | 'heading' | 'title' | 'caption';
  weight?: 'normal' | 'medium' | 'semibold' | 'bold';
}

export function ThemedText({
  style,
  variant = 'default',
  weight = 'normal',
  ...props
}: ThemedTextProps) {
  const { colors } = useTheme();

  const textColors = {
    default: colors.text,
    secondary: colors.textSecondary,
    tertiary: colors.textTertiary,
    heading: colors.text,
    title: colors.text,
    caption: colors.textTertiary,
  };

  const fontWeights = {
    normal: '400' as const,
    medium: '500' as const,
    semibold: '600' as const,
    bold: '700' as const,
  };

  const fontSizes = {
    default: 16,
    secondary: 14,
    tertiary: 14,
    heading: 28,
    title: 20,
    caption: 12,
  };

  return (
    <Text
      style={[
        {
          color: textColors[variant],
          fontWeight: variant === 'heading' ? '700' : variant === 'title' ? '600' : fontWeights[weight],
          fontSize: fontSizes[variant],
        },
        style,
      ]}
      {...props}
    />
  );
}