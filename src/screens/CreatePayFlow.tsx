import React, { useEffect } from 'react';
import { StyleSheet, View } from 'react-native';
import ScreenWrapper from '@/components/ScreenWrapper';
import Header from '@/components/Header';
import Step1CreatePay from '@/screens/payflow/Step1CreatePay';
import Step2DeclareAmount from '@/screens/payflow/Step2DeclareAmount';
import Step3Review from '@/screens/payflow/Step3Review';
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native';
import { usePayFlow } from '../contexts/PayFlowContext';
import { AppStackParamList } from './HomeLayout';

type CreatePayFlowRouteProp = RouteProp<AppStackParamList, 'CreatePayFlow'>;

const CreatePayFlow = () => {
  const { currentStep, updatePayData } = usePayFlow();
  const navigation = useNavigation();
  const route = useRoute<CreatePayFlowRouteProp>();

  // Sync selected contacts from navigation params to context
  useEffect(() => {
    if (route.params?.selectedContacts) {
      updatePayData({ selectedContacts: route.params.selectedContacts });
    }
  }, [route.params?.selectedContacts]);

  const renderStep = () => {
    switch (currentStep) {
      case 1:
        return <Step1CreatePay />;
      case 2:
        return <Step2DeclareAmount />;
      case 3:
        return <Step3Review />;
      default:
        return <Step1CreatePay />;
    }
  };

  return (
    <ScreenWrapper backgroundColor="#fff">
      <Header
        title="Crear nuevo Pay"
        onPress={() => navigation.goBack()}
        onBack={true}
      />
      <View style={styles.container}>
        {/* Step Indicator */}
        <View style={styles.stepIndicator}>
          {[1, 2, 3].map(step => (
            <View
              key={step}
              style={[
                styles.stepDot,
                currentStep === step && styles.stepDotActive,
                currentStep > step && styles.stepDotCompleted,
              ]}
            />
          ))}
        </View>

        {/* Render Current Step */}
        {renderStep()}
      </View>
    </ScreenWrapper>
  );
};

export default CreatePayFlow;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 16,
  },
  stepIndicator: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 12,
    marginVertical: 24,
  },
  stepDot: {
    width: '30%',
    height: 3,
    borderRadius: 6,
    backgroundColor: '#E0E0E0',
  },
  stepDotActive: {
    backgroundColor: '#003D82',
    width: '30%',
    borderRadius: 6,
  },
  stepDotCompleted: {
    backgroundColor: '#003D82',
  },
});
