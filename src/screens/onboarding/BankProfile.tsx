import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Pressable,
  TextInput,
  Image,
  Modal,
} from 'react-native';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { launchImageLibrary, launchCamera } from 'react-native-image-picker';
import Button from '@/components/Button';
import Header from '@/components/Header';
import ScreenWrapper from '@/components/ScreenWrapper';
import { AppStackParamList } from '../HomeLayout';
import ArrowRight from 'react-native-vector-icons/Feather';
import PlusIcon from 'react-native-vector-icons/Feather';
import CloseIcon from 'react-native-vector-icons/Feather';
import colors from '@/utils/colors';
import ProfilePictureIcon from '@/assets/ProfilePictureIcon.svg';
import { showSuccess, showError } from '@/components/ToastProvider';
import { updateProfilePicture } from '@/api/services';
import { useOnboardingStore } from '@/store/useOnboardingStore';

export default function BankProfile() {
  const navigation =
    useNavigation<NativeStackNavigationProp<AppStackParamList>>();
  const { setStoreBankInfo, setStoreProfileImage } = useOnboardingStore(
    state => ({
      setStoreBankInfo: state.setBankInfo,
      setStoreProfileImage: state.setProfileImage,
    }),
  );
  const [userName, setUserName] = useState('JohnDoe');
  const [bankInfo, setBankInfo] = useState('');
  const [profileImage, setProfileImage] = useState<string | null>(null);
  const [showImageModal, setShowImageModal] = useState(false);

  const handlePickImage = () => {
    setShowImageModal(true);
  };

  const handleCameraSelect = () => {
    setShowImageModal(false);
    launchCamera(
      {
        mediaType: 'photo',
        maxWidth: 800,
        maxHeight: 800,
        quality: 0.8,
      },
      response => {
        if (response.assets && response.assets[0]?.uri) {
          const uri = response.assets[0].uri;
          setProfileImage(uri);
        }
      },
    );
  };

  const handleGallerySelect = () => {
    setShowImageModal(false);
    launchImageLibrary(
      {
        mediaType: 'photo',
        maxWidth: 800,
        maxHeight: 800,
        quality: 0.8,
      },
      response => {
        if (response.assets && response.assets[0]?.uri) {
          const uri = response.assets[0].uri;
          setProfileImage(uri);
        }
      },
    );
  };

  return (
    <ScreenWrapper padding={16}>
      <Header onBack title="" onPress={() => navigation.goBack()} />
      <KeyboardAwareScrollView
        contentContainerStyle={{
          gap: 12,
          alignItems: 'center',
          paddingBottom: 40,
        }}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
        extraScrollHeight={20}
        enableOnAndroid={true}
      >
        <View style={{ width: '100%', alignItems: 'center' }}>
          <Text style={styles.title}>Completá tu perfil</Text>
          <Text style={styles.subtitle}>
            Completa toda la información requerida brinda confiabilidad a tu
            pay-tree
          </Text>
        </View>
        <Pressable style={styles.avatarWrapper} onPress={handlePickImage}>
          <View style={styles.avatarContainer}>
            {profileImage ? (
              <Image
                source={{ uri: profileImage }}
                style={styles.avatarImage}
              />
            ) : (
              <ProfilePictureIcon width={40} height={40} />
            )}
          </View>
          <View style={styles.plusButton}>
            <PlusIcon name="plus" size={16} color="white" />
          </View>
        </Pressable>
        <View style={{ width: '100%', position: 'relative' }}>
          <Text
            style={{
              fontSize: 18,
              marginVertical: 16,
              fontWeight: '700',
              color: 'black',
              fontFamily: 'Inter_18pt-Regular',
              letterSpacing: -1,
              textAlign: 'left',
            }}
          >
            Cuenta para recibir mis pagos
          </Text>
          <TextInput
            style={styles.textArea}
            placeholder="CBU, Alias, Banco, Titular de la cuenta"
            placeholderTextColor="#999999"
            value={bankInfo}
            onChangeText={setBankInfo}
            multiline
            numberOfLines={6}
            textAlignVertical="top"
          />
        </View>
        <Button
          label="Ingresar"
          onPress={() => {
            setStoreBankInfo(bankInfo);
            setStoreProfileImage(profileImage);
            navigation.navigate('UserEnding');
          }}
          variant="primary"
          style={{ marginTop: 10 }}
          icon={<ArrowRight size={24} name="arrow-right" color="white" />}
          direction="reverse"
        />
      </KeyboardAwareScrollView>

      <Modal
        visible={showImageModal}
        transparent
        animationType="fade"
        onRequestClose={() => setShowImageModal(false)}
      >
        <Pressable
          style={styles.modalOverlay}
          onPress={() => setShowImageModal(false)}
        >
          <Pressable
            style={styles.modalContent}
            onPress={e => e.stopPropagation()}
          >
            <Pressable
              style={styles.modalCloseButton}
              onPress={() => setShowImageModal(false)}
              hitSlop={10}
            >
              <CloseIcon name="x" size={24} color="black" />
            </Pressable>
            <View
              style={{
                width: '100%',
                marginBottom: 24,
              }}
            >
              <Text
                style={{
                  fontSize: 18,
                  marginVertical: 16,
                  fontWeight: '700',
                  color: 'black',
                  fontFamily: 'Inter_18pt-Regular',
                  letterSpacing: -1,
                  textAlign: 'left',
                }}
              >
                Selecciona una foto de perfil
              </Text>
            </View>
            <View style={styles.modalButtons}>
              <Button
                label="Cámara"
                onPress={handleCameraSelect}
                variant="secondary"
                border="square"
                style={{ flex: 1 }}
              />
              <Button
                label="Galería"
                onPress={handleGallerySelect}
                variant="primary"
                border="square"
                style={{ flex: 1 }}
              />
            </View>
          </Pressable>
        </Pressable>
      </Modal>
    </ScreenWrapper>
  );
}

const styles = StyleSheet.create({
  textArea: {
    width: '100%',
    minHeight: 160,
    borderWidth: 1,
    borderColor: colors.grayBorderLight,
    borderRadius: 12,
    padding: 16,
    fontSize: 16,
    fontFamily: 'Inter_18pt-Regular',
    color: 'black',
    backgroundColor: 'white',
  },
  title: {
    fontSize: 42,
    marginVertical: 16,
    fontWeight: '700',
    color: 'black',
    fontFamily: 'Inter_18pt-Regular',
    letterSpacing: -1,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#999999',
    fontFamily: 'Inter_18pt-Regular',
    letterSpacing: -1,
    textAlign: 'center',
    lineHeight: 20,
    width: '70%',
  },
  cardContainer: {
    width: '100%',
    backgroundColor: 'white',
    flexDirection: 'row',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: colors.grayBorderLight,
    alignItems: 'center',
  },
  listContainer: {
    width: '100%',
    gap: 16,
    marginTop: 24,
  },
  itemContainer: {
    width: '100%',
    backgroundColor: 'white',
    flexDirection: 'row',
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  itemContent: {
    justifyContent: 'center',
    flex: 1,
  },
  itemIcon: {
    alignItems: 'center',
    marginTop: 6,
    marginRight: 12,
  },
  itemTitle: {
    fontSize: 22,
    fontWeight: '700',
    color: 'black',
    fontFamily: 'Inter_18pt-Regular',
    letterSpacing: -1,
    marginBottom: 8,
  },
  itemSubtitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#999999',
    fontFamily: 'Inter_18pt-Regular',
    letterSpacing: -1,
  },
  avatarWrapper: {
    width: 120,
    height: 120,
    position: 'relative',
  },
  avatarContainer: {
    width: 120,
    height: 120,
    backgroundColor: '#E3ECFE',
    borderRadius: 60,
    justifyContent: 'center',
    alignItems: 'center',
    overflow: 'hidden',
  },
  avatarImage: {
    width: 120,
    height: 120,
    borderRadius: 60,
  },
  plusButton: {
    position: 'absolute',
    bottom: 5,
    right: 5,
    width: 28,
    height: 28,
    borderRadius: 16,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 10,
  },
  avatarText: {
    fontSize: 48,
    fontWeight: '700',
    color: 'white',
    fontFamily: 'Inter_18pt-Regular',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
  },
  modalContent: {
    backgroundColor: 'white',
    borderRadius: 16,
    padding: 24,
    paddingTop: 48,
    width: '100%',
    maxWidth: 340,
  },
  modalCloseButton: {
    position: 'absolute',
    top: 16,
    left: 16,
  },
  modalButtons: {
    flexDirection: 'row',
    gap: 12,
  },
});
