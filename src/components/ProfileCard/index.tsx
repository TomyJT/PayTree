import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import React, { ReactNode } from 'react';
import PencilIcon from '@/assets/PencilIcon.svg';
import Ionicons from 'react-native-vector-icons/Ionicons';
import fontSizes from '@/utils/fontSizes';

interface Props {
  icon?: ReactNode;
  label: string;
  sublabel?: string | ReactNode;
  edit?: boolean;
  onPress?: () => void;
  onPressChevron?: boolean;
}

const ProfileCard: React.FC<Props> = ({
  icon,
  label,
  sublabel,
  edit = false,
  onPress,
  onPressChevron,
}) => {
  return (
    <View style={styles.container}>
      <View style={styles.iconContainer}>{icon}</View>
      <View>
        <Text style={styles.label}>{label}</Text>
        {typeof sublabel === 'string' ? (
          <Text style={styles.sublabel}>{sublabel}</Text>
        ) : (
          sublabel
        )}
      </View>
      {edit && (
        <TouchableOpacity
          onPress={onPress}
          style={{ position: 'absolute', right: 10 }}
        >
          {onPressChevron ? (
            <Ionicons name="chevron-forward" size={32} color="black" />
          ) : (
            <PencilIcon width={28} height={28} />
          )}
        </TouchableOpacity>
      )}
    </View>
  );
};

export default ProfileCard;

const styles = StyleSheet.create({
  container: {
    width: '100%',
    flexDirection: 'row',
    gap: 10,
    alignItems: 'center',
    justifyContent: 'flex-start',
    paddingHorizontal: 8,
    position: 'relative',
  },
  iconContainer: {
    marginTop: 8,
    marginRight: 5,
    backgroundColor: '#ECF6FF',
    height: 36,
    width: 36,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 200,
  },

  label: {
    color: '#999999',
    fontSize: fontSizes.lg,
    fontFamily: 'Inter_18pt-Regular',
    letterSpacing: -0.5,
  },
  sublabel: {
    color: 'black',
    fontSize: fontSizes.lg,
    fontWeight: '700',
    fontFamily: 'Inter_18pt-Regular',
    letterSpacing: -0.5,
  },
  buttonContainer: {
    position: 'absolute',
    right: 40,
    top: 0,
  },
});
