import { useState, useEffect } from 'react';

export function usePaymentForm() {
  const [name, setName] = useState('');
  const [number, setNumber] = useState('');
  const [expiry, setExpiry] = useState('');
  const [cvv, setCvv] = useState('');
  const [cardBrand, setCardBrand] = useState('unknown');
  const [isValid, setIsValid] = useState(false);

  // Formatting Card Number
  const handleNumberChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let value = e.target.value.replace(/\D/g, '');
    
    // Detect brand
    if (value.startsWith('4')) {
      setCardBrand('visa');
    } else if (/^5[1-5]/.test(value)) {
      setCardBrand('mastercard');
    } else if (/^3[47]/.test(value)) {
      setCardBrand('amex');
    } else {
      setCardBrand('unknown');
    }

    // Format grouping
    const amexPattern = /^(\d{0,4})(\d{0,6})(\d{0,5})$/g;
    const defaultPattern = /^(\d{0,4})(\d{0,4})(\d{0,4})(\d{0,4})$/g;

    let formattedValue = '';
    if (cardBrand === 'amex') {
      const match = amexPattern.exec(value);
      if (match) {
        formattedValue = [match[1], match[2], match[3]].filter(x => x).join(' ');
      }
    } else {
      const match = defaultPattern.exec(value);
      if (match) {
        formattedValue = [match[1], match[2], match[3], match[4]].filter(x => x).join(' ');
      } else if (value.length > 16) {
        value = value.substring(0, 16);
        const match2 = defaultPattern.exec(value);
        if (match2) {
            formattedValue = [match2[1], match2[2], match2[3], match2[4]].filter(x => x).join(' ');
        }
      }
    }
    
    if (!formattedValue) formattedValue = value;
    setNumber(formattedValue);
  };

  // Formatting Expiry
  const handleExpiryChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let value = e.target.value.replace(/\D/g, '');
    if (value.length >= 2) {
      value = value.substring(0, 2) + '/' + value.substring(2, 4);
    }
    setExpiry(value);
  };

  // Formatting CVV
  const handleCvvChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let value = e.target.value.replace(/\D/g, '');
    const maxLength = cardBrand === 'amex' ? 4 : 3;
    if (value.length > maxLength) {
      value = value.substring(0, maxLength);
    }
    setCvv(value);
  };

  // Validation
  const [errors, setErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    const newErrors: Record<string, string> = {};
    
    const isNameValid = name.trim().length > 0 && !/\d/.test(name);
    if (name.trim().length > 0 && /\d/.test(name)) {
      newErrors.name = 'Name should not contain numbers';
    } else if (name.trim().length === 0) {
      newErrors.name = 'Name is required';
    }

    const cleanNumber = number.replace(/\s/g, '');
    const isNumberValid = cardBrand === 'amex' ? cleanNumber.length === 15 : cleanNumber.length === 16;
    if (cleanNumber.length > 0 && !isNumberValid) {
      newErrors.number = `Card number must be ${cardBrand === 'amex' ? '15' : '16'} digits`;
    }

    const isExpiryValid = /^(0[1-9]|1[0-2])\/\d{2}$/.test(expiry);
    if (expiry.length > 0 && !isExpiryValid) {
      if (!/^\d{2}\/\d{2}$/.test(expiry)) {
        newErrors.expiry = 'Format must be MM/YY';
      } else {
        const month = parseInt(expiry.split('/')[0]);
        if (month < 1 || month > 12) {
          newErrors.expiry = 'Month must be 01-12';
        }
      }
    }

    const isCvvValid = cardBrand === 'amex' ? cvv.length === 4 : cvv.length === 3;
    if (cvv.length > 0 && !isCvvValid) {
      newErrors.cvv = `CVV must be ${cardBrand === 'amex' ? '4' : '3'} digits`;
    }

    setErrors(newErrors);
    setIsValid(isNameValid && isNumberValid && isExpiryValid && isCvvValid);
  }, [name, number, expiry, cvv, cardBrand]);

  return {
    name, setName,
    number, handleNumberChange,
    expiry, handleExpiryChange,
    cvv, handleCvvChange,
    cardBrand,
    isValid,
    errors
  };
}
