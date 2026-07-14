import React, { useState } from 'react';
import { View, TextInput, Text, StyleSheet, TouchableOpacity } from 'react-native';

/**
 * Komponen Input Reusable
 * 
 * Props:
 * - label: Teks judul di atas input (String)
 * - error: Pesan error yang muncul di bawah input (String)
 * - password: Jika true, input akan disamarkan dan ada tombol Lihat/Tutup (Boolean)
 * - ...props: Mendukung semua properti bawaan TextInput (onChangeText, value, keyboardType, dll)
 */
export default function InputField({
  label,
  error,
  password = false,
  ...props
}) {
  const [isFocused, setIsFocused] = useState(false);
  const [hidePassword, setHidePassword] = useState(password);

  return (
    <View style={styles.container}>
      {/* Label Input */}
      {label && <Text style={styles.label}>{label}</Text>}
      
      {/* Container untuk TextInput dan Icon/Tombol */}
      <View
        style={[
          styles.inputContainer,
          isFocused && styles.inputFocused, // Berubah biru saat diketik
          error && styles.inputError,       // Berubah merah jika ada error
        ]}
      >
        <TextInput
          style={styles.input}
          autoCorrect={false}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          secureTextEntry={hidePassword}
          placeholderTextColor="#94A3B8" // Abu-abu terang untuk placeholder
          {...props}
        />
        
        {/* Tombol toggle (mata) untuk password */}
        {password && (
          <TouchableOpacity 
            onPress={() => setHidePassword(!hidePassword)}
            style={styles.toggleButton}
          >
            <Text style={styles.toggleText}>
              {hidePassword ? 'Lihat' : 'Tutup'}
            </Text>
          </TouchableOpacity>
        )}
      </View>

      {/* Pesan Error */}
      {error ? <Text style={styles.errorText}>{error}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: 16,
    width: '100%',
  },
  label: {
    fontSize: 14,
    fontWeight: '500',
    color: '#334155', // Warna teks gelap yang lembut
    marginBottom: 6,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F8FAFC', // Latar belakang abu-abu sangat muda (minimalist)
    borderWidth: 1.5,
    borderColor: '#E2E8F0',
    borderRadius: 12, // Sudut membulat
    paddingHorizontal: 16,
    height: 52,
  },
  inputFocused: {
    borderColor: '#3B82F6', // Border biru saat sedang diketik
    backgroundColor: '#FFFFFF',
  },
  inputError: {
    borderColor: '#EF4444', // Border merah jika ada error
  },
  input: {
    flex: 1, // Memenuhi ruang yang tersisa
    height: '100%',
    fontSize: 15,
    color: '#0F172A',
  },
  toggleButton: {
    paddingLeft: 12,
  },
  toggleText: {
    color: '#3B82F6',
    fontSize: 13,
    fontWeight: '600',
  },
  errorText: {
    color: '#EF4444',
    fontSize: 12,
    marginTop: 6,
    marginLeft: 4,
  },
});