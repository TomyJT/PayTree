import React, { useState } from 'react';
import {
  FlatList,
  Image,
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  Modal,
  Dimensions,
  Platform,
  PermissionsAndroid,
  Alert,
} from 'react-native';
import ScreenWrapper from '@/components/ScreenWrapper';
import Header from '@/components/Header';
import { useNavigation } from '@react-navigation/native';
import { AppStackParamList } from './HomeLayout';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import colors from '@/utils/colors';
import Comprobante from '@/assets/comprobante.png';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import RNFS from 'react-native-fs';

const DUMMY2 = [
  {
    name: 'Robert Daniel Jr',
    company: 'Francisco Abello y Asociados',
    date: '15 sep 2025',
    movement: 1500,
  },
  {
    name: 'Freentercambios',
    company: 'Francisco Abello y Asociados',
    date: '15 sep 2025',
    movement: 200,
  },
];

const PaymentDetail = () => {
  const navigation =
    useNavigation<NativeStackNavigationProp<AppStackParamList>>();
  const [isFullscreenVisible, setIsFullscreenVisible] = useState(false);

  const requestStoragePermission = async () => {
    if (Platform.OS === 'android') {
      try {
        const granted = await PermissionsAndroid.request(
          PermissionsAndroid.PERMISSIONS.WRITE_EXTERNAL_STORAGE,
          {
            title: 'Permiso de almacenamiento',
            message: 'La aplicación necesita acceso al almacenamiento para guardar la imagen',
            buttonNeutral: 'Preguntar luego',
            buttonNegative: 'Cancelar',
            buttonPositive: 'OK',
          }
        );
        return granted === PermissionsAndroid.RESULTS.GRANTED;
      } catch (err) {
        console.warn(err);
        return false;
      }
    }
    return true;
  };

  const handleDownload = async () => {
    try {
      const hasPermission = await requestStoragePermission();
      if (!hasPermission) {
        Alert.alert('Permiso denegado', 'Se necesita permiso para guardar la imagen');
        return;
      }

      const timestamp = new Date().getTime();
      const fileName = `comprobante_${timestamp}.png`;
      const destPath = `${RNFS.DownloadDirectoryPath}/${fileName}`;

      // Resolve the local asset path
      const assetPath = Image.resolveAssetSource(Comprobante).uri;

      await RNFS.copyFile(assetPath, destPath);

      Alert.alert('Descarga exitosa', `La imagen se guardó en Descargas/${fileName}`);
    } catch (error) {
      console.error('Error downloading image:', error);
      Alert.alert('Error', 'Hubo un problema al descargar la imagen');
    }
  };

  return (
    <ScreenWrapper backgroundColor="#fff">
      <Header
        title="Pago realizado"
        onPress={() => navigation.goBack()}
        onBack={true}
      />
      <View style={styles.paymentContainer}>
        <View
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <Text style={styles.name} numberOfLines={1} ellipsizeMode="tail">
            Robert Daniel Jr
          </Text>
          <Text
            style={[styles.bankInfo, { color: '#ACACAC' }]}
            numberOfLines={1}
            ellipsizeMode="tail"
          >
            15 sep 2025
          </Text>
        </View>
        <Text style={styles.bankInfo}>Cuenta 9820039-2</Text>
        <Text style={styles.bankInfo}>Banco GALICIA SA</Text>
        <Text style={styles.movement}>{`+ ARS 64.000`}</Text>

        <View style={styles.imageContainer}>
          <Image
            source={Comprobante}
            style={styles.receiptImage}
            resizeMode="contain"
          />

          <View style={styles.actionButtons}>
            <TouchableOpacity
              style={styles.actionButton}
              onPress={() => setIsFullscreenVisible(true)}
            >
              <Icon name="fullscreen" size={24} color="#fff" />
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.actionButton}
              onPress={handleDownload}
            >
              <Icon name="download" size={24} color="#fff" />
            </TouchableOpacity>
          </View>
        </View>
      </View>

      <Modal
        visible={isFullscreenVisible}
        transparent={true}
        animationType="fade"
        onRequestClose={() => setIsFullscreenVisible(false)}
      >
        <View style={styles.fullscreenContainer}>
          <TouchableOpacity
            style={styles.closeButton}
            onPress={() => setIsFullscreenVisible(false)}
          >
            <Icon name="close" size={32} color="#fff" />
          </TouchableOpacity>

          <Image
            source={Comprobante}
            style={styles.fullscreenImage}
            resizeMode="contain"
          />
        </View>
      </Modal>
    </ScreenWrapper>
  );
};

export default PaymentDetail;

const styles = StyleSheet.create({
  paymentContainer: {
    padding: 16,
    marginHorizontal: 16,
    borderWidth: 1,
    borderColor: colors.grayBorderLight,
    borderRadius: 8,
  },
  name: {
    fontSize: 18,
    fontWeight: '700',
    color: colors.blackText,
    fontFamily: 'Inter_18pt-Regular',
    marginBottom: 4,
    maxWidth: '60%',
  },
  bankInfo: {
    fontSize: 18,
    fontWeight: '700',
    color: '#838383',
    fontFamily: 'Inter_18pt-Regular',
    marginBottom: 4,
  },
  movement: {
    fontSize: 18,
    color: colors.success,
    fontWeight: '700',
    fontFamily: 'Inter_18pt-Regular',
  },
  imageContainer: {
    marginTop: 16,
    position: 'relative',
  },
  receiptImage: {
    width: '100%',
    height: 300,
  },
  actionButtons: {
    position: 'absolute',
    bottom: 12,
    right: 12,
    flexDirection: 'row',
    gap: 8,
  },
  actionButton: {
    backgroundColor: '#0066CC',
    borderRadius: 8,
    padding: 12,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
  },
  fullscreenContainer: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.95)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  fullscreenImage: {
    width: Dimensions.get('window').width,
    height: Dimensions.get('window').height,
  },
  closeButton: {
    position: 'absolute',
    top: 40,
    right: 20,
    zIndex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    borderRadius: 20,
    padding: 8,
  },
});
