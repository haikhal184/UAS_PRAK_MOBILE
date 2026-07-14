import React from 'react';
import { TouchableOpacity, Text, StyleSheet, ActivityIndicator } from 'react-native';

/**
 * Komponen Tombol Reusable
 * 
 * Props:
 * - title: Teks yang tampil di tombol (String)
 * - onPress: Fungsi ketika tombol ditekan (Function)
 * - variant: 'primary' | 'secondary' | 'outline' (Default: primary)
 * - isLoading: Menampilkan animasi loading (Boolean)
 * - disabled: Menonaktifkan tombol (Boolean)
 */
export default function CustomButton({ 
  title, 
  onPress, 
  variant = 'primary', 
  isLoading = false,
  disabled = false,
  style,
  textStyle
}) {
  
  // Menentukan style background berdasarkan variant prop
  const getButtonStyle = () => {
    switch (variant) {
      case 'outline':
        return styles.buttonOutline;
      case 'secondary':
        return styles.buttonSecondary;
      case 'primary':
      default:
        return styles.buttonPrimary;
    }
  };

  // Menentukan warna teks berdasarkan variant prop
  const getTextStyle = () => {
    switch (variant) {
      case 'outline':
        return styles.textOutline;
      case 'secondary':
        return styles.textSecondary;
      case 'primary':
      default:
        return styles.textPrimary;
    }
  };

  return (
    <TouchableOpacity
      style={[
        styles.button,
        getButtonStyle(),
        (disabled || isLoading) && styles.buttonDisabled,
        style
      ]}
      onPress={onPress}
      disabled={disabled || isLoading}
      activeOpacity={0.8}
    >
      {isLoading ? (
        <ActivityIndicator color={variant === 'outline' ? '#3B82F6' : '#FFFFFF'} />
      ) : (
        <Text style={[styles.text, getTextStyle(), textStyle]}>
          {title}
        </Text>
      )}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    width: '100%',
    paddingVertical: 14,
    paddingHorizontal: 24,
    borderRadius: 12, // Sudut membulat untuk kesan modern
    alignItems: 'center', // Flexbox: posisi konten di tengah vertikal
    justifyContent: 'center', // Flexbox: posisi konten di tengah horizontal
    flexDirection: 'row',
    marginVertical: 8,
  },
  buttonPrimary: {
    backgroundColor: '#3B82F6', // Warna biru bersih
    shadowColor: '#3B82F6',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 3, // Shadow tipis untuk Android
  },
  buttonSecondary: {
    backgroundColor: '#F1F5F9', // Soft gray yang sejuk
  },
  buttonOutline: {
    backgroundColor: 'transparent',
    borderWidth: 1.5,
    borderColor: '#3B82F6',
  },
  buttonDisabled: {
    opacity: 0.6,
  },
  text: {
    fontSize: 16,
    fontWeight: '600',
    letterSpacing: 0.5,
  },
  textPrimary: {
    color: '#FFFFFF',
  },
  textSecondary: {
    color: '#475569',
  },
  textOutline: {
    color: '#3B82F6',
  },
});