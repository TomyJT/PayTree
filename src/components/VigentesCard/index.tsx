import colors from '@/utils/colors';
import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import Svg, { Circle } from 'react-native-svg';

interface Props {
  percentaje: number;
  title?: string;
  subtitle?: string;
}

const VigentesCard: React.FC<Props> = ({ percentaje, title, subtitle }) => {
  const size = 70;
  const strokeWidth = 4;
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const progress = (percentaje / 100) * circumference;

  return (
    <View style={styles.container}>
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
          <Text style={styles.percentageText}>{percentaje}%</Text>
        </View>
      </View>

      {title && <Text style={styles.title}>{title}</Text>}
      {subtitle && <Text style={styles.subtitle}>{subtitle}</Text>}
    </View>
  );
};

export default VigentesCard;

const styles = StyleSheet.create({
  container: {
    backgroundColor: 'white',
    borderRadius: 8,
    padding: 16,
    alignItems: 'flex-start',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 3,
    marginLeft: 8,
    width: 160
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
    fontSize: 14,
    fontWeight: '600',
    color: colors.blackText,
    fontFamily: 'Inter_18pt-Regular',
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 12,
    color: colors.grayText,
    fontFamily: 'Inter_18pt-Regular',
  },
});
