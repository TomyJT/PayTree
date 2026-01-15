import React from 'react';
import Toast from 'react-native-toast-message';

export const ToastProvider = () => {
  return <Toast position="top" topOffset={10} />;
};

export const showSuccess = (text1: string, text2?: string) => {
  Toast.show({
    type: 'success',
    text1,
    text2,
  });
};

export const showError = (text1: string, text2?: string) => {
  Toast.show({
    type: 'error',
    text1,
    text2,
  });
};

export const showInfo = (text1: string, text2?: string) => {
  Toast.show({
    type: 'info',
    text1,
    text2,
  });
};
