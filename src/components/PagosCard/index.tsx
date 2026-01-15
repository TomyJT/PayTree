import colors from '@/utils/colors';
import { getPercentage } from '@/utils/percentage';
import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import Svg, { Circle } from 'react-native-svg';

interface Props {
  title?: string;
  subtitle?: string;
  paidNumber: number;
  owedNumber: number;
  onPress: () => void;
}

const PagosCard: React.FC<Props> = ({
  title,
  subtitle,
  paidNumber,
  owedNumber,
  onPress,
}) => {
  const size = 70;
  const strokeWidth = 4;
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const percentage = getPercentage(paidNumber, owedNumber);
  const progress = (percentage / 100) * circumference;

  return (
    <Pressable
      android_ripple={{
        color: 'rgba(255, 255, 255, 0.3)',
        borderless: false,
      }}
      style={({ pressed }) => [
        styles.container,
        {
          opacity: pressed ? 0.85 : 1,
          transform: [{ scale: pressed ? 0.98 : 1 }],
        },
      ]}
      onPress={onPress}
    >
      <View style={styles.circleContainer}>
        <Svg width={size} height={size} style={styles.svg}>
          {/* Background circle */}
          <Circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            stroke={colors.grayBorderLight}
            strokeWidth={strokeWidth}
            fill="none"
          />
          {/* Progress circle */}
          <Circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            stroke={colors.primary}
            strokeWidth={strokeWidth}
            fill="none"
            strokeDasharray={circumference}
            strokeDashoffset={circumference - progress}
            strokeLinecap="round"
            transform={`rotate(-90 ${size / 2} ${size / 2})`}
          />
        </Svg>
        <View style={styles.percentageContainer}>
          <Text style={styles.percentageText}>{percentage}%</Text>
        </View>
      </View>
      <View
        style={{
          alignItems: 'center',
          justifyContent: 'space-between',
          height: 70,
        }}
      >
        {title && <Text style={styles.title}>{title}</Text>}
        {subtitle && (
          <Text style={styles.subtitle}>
            <Text style={{ color: colors.primary, fontWeight: '700' }}>
              ${paidNumber}
            </Text>{' '}
            de ${owedNumber}
          </Text>
        )}
      </View>
    </Pressable>
  );
};

export default PagosCard;

const styles = StyleSheet.create({
  container: {
    backgroundColor: 'white',
    borderRadius: 8,
    padding: 16,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 3,
    marginLeft: 8,
    width: 200,
    justifyContent: 'space-evenly',
  },
  circleContainer: {
    position: 'relative',
    marginBottom: 12,
  },
  svg: {
    transform: [{ scaleX: -1 }],
  },
  percentageContainer: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    justifyContent: 'center',
    alignItems: 'center',
  },
  percentageText: {
    fontSize: 18,
    fontWeight: '700',
    color: colors.primary,
    fontFamily: 'Inter_18pt-Regular',
  },
  title: {
    fontSize: 16,
    fontWeight: '700',
    color: colors.blackText,
    fontFamily: 'Inter_18pt-Regular',
    marginBottom: 4,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 16,
    color: '#585858',
    fontFamily: 'Inter_18pt-Regular',
    fontWeight: '500',
  },
});
