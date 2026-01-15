import React, { createContext, useContext, useState, ReactNode } from 'react';

export interface PayFlowData {
  // Step 1: Create Pay
  payName?: string;
  payDescription?: string;

  // Step 2: Declare Amount
  amount?: number;
  selectedContacts?: string[];
  contactAmounts?: { [contactId: string]: number };

  // Add any other fields you need
}

interface PayFlowContextType {
  currentStep: number;
  payData: PayFlowData;
  nextStep: () => void;
  previousStep: () => void;
  updatePayData: (data: Partial<PayFlowData>) => void;
  updateContactAmount: (contactId: string, amount: number) => void;
  resetFlow: () => void;
}

const PayFlowContext = createContext<PayFlowContextType | undefined>(undefined);

export const PayFlowProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [currentStep, setCurrentStep] = useState(1);
  const [payData, setPayData] = useState<PayFlowData>({});

  const nextStep = () => {
    if (currentStep < 3) {
      setCurrentStep(prev => prev + 1);
    }
  };

  const previousStep = () => {
    if (currentStep > 1) {
      setCurrentStep(prev => prev - 1);
    }
  };

  const updatePayData = (data: Partial<PayFlowData>) => {
    setPayData(prev => ({ ...prev, ...data }));
  };

  const updateContactAmount = (contactId: string, amount: number) => {
    setPayData(prev => ({
      ...prev,
      contactAmounts: {
        ...(prev.contactAmounts || {}),
        [contactId]: amount,
      },
    }));
  };

  const resetFlow = () => {
    setCurrentStep(1);
    setPayData({});
  };

  return (
    <PayFlowContext.Provider
      value={{
        currentStep,
        payData,
        nextStep,
        previousStep,
        updatePayData,
        updateContactAmount,
        resetFlow,
      }}
    >
      {children}
    </PayFlowContext.Provider>
  );
};

export const usePayFlow = () => {
  const context = useContext(PayFlowContext);
  if (!context) {
    throw new Error('usePayFlow must be used within PayFlowProvider');
  }
  return context;
};
