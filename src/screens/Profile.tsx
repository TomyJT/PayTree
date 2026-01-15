import ProfileCard from '@/components/ProfileCard';
import {
  ActivityIndicator,
  Alert,
  FlatList,
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import ScreenWrapper from '@/components/ScreenWrapper';

import PhoneIcon from '@/assets/PhoneIcon.svg';
import ProfileIcon from '@/assets/ProfileIcon.svg';
import PencilProfileIcon from '@/assets/PencilProfileIcon.svg';
import MailIcon from 'react-native-vector-icons/Feather';
import fontSizes from '@/utils/fontSizes';
import { useEffect, useState } from 'react';
import Input from '@/components/Input';
import Button from '@/components/Button';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { AppStackParamList } from './HomeLayout';
import colors from '@/utils/colors';
import { resetAllStores } from '@/store/resetAllStores';
import {
  showError,
  showInfo,
  ToastProvider,
} from '@/components/ToastProvider.tsx';
import { pick } from '@react-native-documents/picker';
import { clearTokens } from '@/api/auth';
import { API_BASE_URL } from '@env';
import ProfilePlaceholder from '@/assets/ProfilePlaceholder.svg';
import StockImage from '@/assets/stockimage.png';
import ArrowRight from 'react-native-vector-icons/Feather';
import { useAuth } from '../../App';
import Header from '@/components/Header';
import BottomModal from '@/components/BottomModal';

function Profile() {
  const navigation =
    useNavigation<NativeStackNavigationProp<AppStackParamList>>();

  const { setAuthenticated } = useAuth();

  const handleLogout = async () => {
    await clearTokens();
    resetAllStores();

    setTimeout(() => {
      setAuthenticated(false);
      showInfo('Sesión cerrada', 'Cerraste sesión correctamente');
    }, 100);
  };

  // const [profileImage, setProfileImage] = useState(
  //   user?.profileImage?.url ? `${API_BASE_URL}${user.profileImage.url}` : '',
  // );
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [nameModal, setNameModal] = useState(false);
  const [nameValue, setNameValue] = useState<string>('');

  const [mailModal, setMailModal] = useState(false);
  const [mailValue, setMailValue] = useState<string>('');

  const [phoneModal, setPhoneModal] = useState(false);
  const [phoneValue, setPhoneValue] = useState<string>('');

  const [selectedField, setSelectedField] = useState<string>('');

  // const handleSelectProfileImage = async () => {
  //   try {
  //     const [result] = await pick({
  //       mode: 'open',
  //       type: ['image/*'],
  //       allowMultiSelection: false,
  //     });

  //     if (result?.uri) {
  //       setIsSubmitting(true);

  //       await updateProfilePicture({ file: result.uri });
  //       await getUserInfo(true);
  //       const updatedUser = useUserStore.getState().user;
  //       setProfileImage(
  //         updatedUser?.profileImage?.url
  //           ? `${API_BASE_URL}${updatedUser.profileImage.url}`
  //           : '',
  //       );

  //       showInfo('Éxito', 'Imagen de perfil actualizada');
  //     }
  //   } catch (err: any) {
  //     if (err?.message?.includes('canceled')) {
  //       console.log('Selección cancelada');
  //     } else {
  //       console.error('Error al subir imagen de perfil:', err);
  //       showError('Error', 'No se pudo subir la imagen de perfil');
  //     }
  //   } finally {
  //     setIsSubmitting(false);
  //   }
  // };

  const openNameModal = (value: string) => {
    setNameModal(true);
    setNameValue(value);
  };

  const openMailModal = (value: string) => {
    setMailModal(true);
    setMailValue(value);
  };
  const openPhoneModal = (value: string) => {
    setPhoneModal(true);
    setPhoneValue(value);
  };

  const closeNameModal = () => setNameModal(false);
  const closeMailModal = () => setMailModal(false);
  const closePhoneModal = () => setPhoneModal(false);

  const CARDS = [
    {
      icon: <ProfileIcon width={28} height={28} />,
      label: 'Nombre',
      sublabel: 'Ivan Tree',
      edit: true,
      onPress: () => {
        setSelectedField('Nombre'), openNameModal('Ivan Tree');
      },
    },
    {
      icon: <MailIcon size={24} name="mail" color={'black'} />,
      label: 'Mail',
      sublabel: 'vano.veron@gmail.com',
      edit: true,
      onPress: () => {
        setSelectedField('Mail'), openMailModal('vano.veron@gmail.com');
      },
    },
    {
      icon: <PhoneIcon width={28} height={28} />,
      label: 'Teléfono',
      sublabel: '011- 366887628',
      edit: true,
      onPress: () => {
        setSelectedField('Teléfono'), openPhoneModal('011- 366887628');
      },
      onPressChevron: false,
    },
  ];

  // const handleUpdateUser = async () => {
  //   try {
  //     setIsSubmitting(true);
  //     await updateUser({
  //       name: selectedField === 'Nombre' ? nameValue : user?.name!,
  //       email: selectedField === 'Mail' ? mailValue : user?.email!,
  //       phone: selectedField === 'Teléfono' ? phoneValue : user?.phone!,
  //     });
  //     await getUserInfo(true);
  //     setIsSubmitting(false);
  //     if (selectedField === 'Nombre') closeNameModal();
  //     if (selectedField === 'Mail') closeMailModal();
  //     if (selectedField === 'Teléfono') closePhoneModal();
  //   } catch (error) {
  //     console.error('Error al actualizar usuario:', error);
  //     showError('Error', 'No se pudo actualizar el perfil');
  //     setIsSubmitting(false);
  //   }
  // };

  return (
    <ScreenWrapper padding={16}>
      <Header
        title="Mi Perfil"
        onPress={() => navigation.goBack()}
        onBack={true}
      />
      <Text
        style={{
          fontSize: 32,
          fontWeight: '700',
          marginBottom: 20,
          marginTop: 30,
          color: 'black',
          fontFamily: 'Inter_18pt-Regular',
          letterSpacing: -1,
        }}
      >
        Perfil
      </Text>
      <TouchableOpacity
        style={{
          position: 'relative',
          width: 80,
          height: 80,
        }}
        onPress={() => {}}
      >
        <PencilProfileIcon
          width={28}
          height={28}
          style={{ position: 'absolute', zIndex: 20, right: 0, top: 0 }}
        />
      </TouchableOpacity>
      <Text style={styles.title}>Usuario</Text>
      <View style={styles.cardContainer}>
        {CARDS.map((card, index) => (
          <ProfileCard
            key={card.label + index}
            label={card.label}
            sublabel={card.sublabel}
            icon={card.icon}
            edit={card.edit}
            onPress={card.onPress}
            onPressChevron={card.onPressChevron}
          />
        ))}
      </View>
      <Button
        variant="primary"
        label="Cerrar sesión"
        onPress={handleLogout}
        style={{ marginVertical: 20 }}
      />
      <BottomModal visible={nameModal} onClose={closeNameModal}>
        <Text style={styles.modalTitle}>Editar</Text>
        <Text style={styles.modalSubtitle}>{selectedField}</Text>
        <Input
          value={nameValue}
          onChangeText={setNameValue}
          placeholder="Escriba el nuevo valor"
        />
        <View style={styles.buttonRow}>
          {isSubmitting === true ? (
            <ActivityIndicator size={30} color={colors.primary} />
          ) : (
            <>
              <Button
                variant="gray"
                label="Cancelar"
                width="48%"
                onPress={closeNameModal}
              />
              <Button
                variant="primary"
                label="Guardar"
                width="48%"
                onPress={closeNameModal}
              />
            </>
          )}
        </View>
      </BottomModal>

      <BottomModal visible={mailModal} onClose={closeMailModal}>
        <Text style={styles.modalTitle}>Editar</Text>
        <Text style={styles.modalSubtitle}>{selectedField}</Text>
        <Input
          value={mailValue}
          onChangeText={setMailValue}
          placeholder="Escriba el nuevo valor"
        />
        <View style={styles.buttonRow}>
          {isSubmitting === true ? (
            <ActivityIndicator size={30} color={colors.primary} />
          ) : (
            <>
              <Button
                variant="gray"
                label="Cancelar"
                width="48%"
                onPress={closeMailModal}
              />
              <Button
                variant="primary"
                label="Guardar"
                width="48%"
                onPress={closeMailModal}
              />
            </>
          )}
        </View>
      </BottomModal>
      <BottomModal visible={phoneModal} onClose={closePhoneModal}>
        <Text style={styles.modalTitle}>Editar</Text>
        <Text style={styles.modalSubtitle}>{selectedField}</Text>
        <Input
          value={phoneValue}
          onChangeText={setPhoneValue}
          placeholder="Escriba el nuevo valor"
        />
        <View style={styles.buttonRow}>
          {isSubmitting === true ? (
            <ActivityIndicator
              size={40}
              style={{ alignSelf: 'center' }}
              color={colors.primary}
            />
          ) : (
            <>
              <Button
                variant="gray"
                label="Cancelar"
                width="48%"
                onPress={closePhoneModal}
              />
              <Button
                variant="primary"
                label="Guardar"
                width="48%"
                onPress={closePhoneModal}
              />
            </>
          )}
        </View>
      </BottomModal>

      <ToastProvider />
    </ScreenWrapper>
  );
}

export default Profile;

const styles = StyleSheet.create({
  cardContainer: {
    gap: 15,
    marginBottom: 20,
  },
  title: {
    fontSize: fontSizes.xxl,
    fontWeight: '700',
    color: 'black',
    fontFamily: 'Inter_18pt-Regular',
    letterSpacing: -1,
  },
  img: {
    position: 'relative',
    elevation: 1,
    width: 80,
    height: 80,
    objectFit: 'cover',
    borderRadius: 200,
  },
  placeholder: {
    position: 'relative',
    elevation: 1,
    width: 80,
    height: 80,
    objectFit: 'cover',
    borderRadius: 200,
    backgroundColor: '#E4F5FF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  centered: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  iconContainer: {
    backgroundColor: '#ECF6FF',
    height: 36,
    width: 36,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 200,
    marginRight: 10,
  },
  titleIcon: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  modalTitle: {
    fontSize: fontSizes.xl,
    color: 'black',
  },
  modalSubtitle: {
    marginVertical: 8,
    fontSize: fontSizes.base,
    fontWeight: '600',
    color: 'black',
  },
  buttonRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 24,
    width: '100%',
    gap: 10,
  },
  label: {
    fontSize: 18,
    fontWeight: '600',
    marginTop: 30,
    color: 'black',
    textDecorationLine: 'underline',
    fontFamily: 'Inter_18pt-Regular',
    letterSpacing: -1,
  },
});
