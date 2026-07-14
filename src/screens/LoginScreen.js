import React, { useState } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  KeyboardAvoidingView, 
  Platform, 
  TouchableWithoutFeedback, 
  Keyboard,
  Image
} from 'react-native';
import InputField from '../components/InputField';
import CustomButton from '../components/CustomButton';

export default function LoginScreen({ navigation }) {
  const [isLogin, setIsLogin] = useState(true); // Toggle antara Login dan Daftar
  const [isLoading, setIsLoading] = useState(false);

  // State untuk Input
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  // State untuk Error
  const [nameError, setNameError] = useState('');
  const [emailError, setEmailError] = useState('');
  const [passwordError, setPasswordError] = useState('');

  // Fungsi Validasi menggunakan Regex
  const validate = () => {
    let isValid = true;

    // Reset error
    setNameError('');
    setEmailError('');
    setPasswordError('');

    // Validasi Nama (Hanya jika sedang mode Daftar)
    if (!isLogin && name.trim() === '') {
      setNameError('Nama lengkap tidak boleh kosong');
      isValid = false;
    }

    // Validasi Email (Regex standar)
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      setEmailError('Format email tidak valid (contoh: budi@student.uir.ac.id)');
      isValid = false;
    }

    // Validasi Password
    if (password.length < 6) {
      setPasswordError('Password minimal terdiri dari 6 karakter');
      isValid = false;
    }

    return isValid;
  };

  const handleAuth = () => {
    if (validate()) {
      setIsLoading(true);
      
      // Simulasi proses API Login/Register selama 1.5 detik
      setTimeout(() => {
        setIsLoading(false);
        // Setelah berhasil, arahkan ke Menu Utama (Bottom Tabs)
        // menggunakan replace agar user tidak bisa 'back' ke halaman login
        navigation.replace('MainTabs'); 
      }, 1500);
    }
  };

  const toggleMode = () => {
    setIsLogin(!isLogin);
    // Bersihkan form saat ganti mode
    setName('');
    setEmail('');
    setPassword('');
    setNameError('');
    setEmailError('');
    setPasswordError('');
  };

  return (
    <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
      <KeyboardAvoidingView 
        style={styles.container} 
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      >
        <View style={styles.content}>
          
          {/* Bagian Header / Logo */}
          <View style={styles.headerContainer}>
            <View style={styles.logoPlaceholder}>
              <Text style={styles.logoText}>KM</Text>
            </View>
            <Text style={styles.title}>KampusMarket</Text>
            <Text style={styles.subtitle}>
              {isLogin ? 'Masuk untuk mulai mencari barang bekas' : 'Buat akun mahasiswa baru'}
            </Text>
          </View>

          {/* Form Input (Menggunakan Reusable Component) */}
          <View style={styles.formContainer}>
            {!isLogin && (
              <InputField 
                label="Nama Lengkap" 
                placeholder="Masukkan nama lengkapmu"
                value={name}
                onChangeText={setName}
                error={nameError}
              />
            )}

            <InputField 
              label="Email Mahasiswa" 
              placeholder="contoh@student.uir.ac.id"
              keyboardType="email-address"
              autoCapitalize="none"
              value={email}
              onChangeText={setEmail}
              error={emailError}
            />

            <InputField 
              label="Password" 
              placeholder="Minimal 6 karakter"
              password={true}
              value={password}
              onChangeText={setPassword}
              error={passwordError}
            />
          </View>

          {/* Tombol Aksi */}
          <CustomButton 
            title={isLogin ? 'Masuk' : 'Daftar Akun'} 
            onPress={handleAuth}
            isLoading={isLoading}
          />

          {/* Toggle Login/Register */}
          <View style={styles.toggleContainer}>
            <Text style={styles.toggleText}>
              {isLogin ? 'Belum punya akun? ' : 'Sudah punya akun? '}
            </Text>
            <Text style={styles.toggleLink} onPress={toggleMode}>
              {isLogin ? 'Daftar di sini' : 'Masuk di sini'}
            </Text>
          </View>

        </View>
      </KeyboardAvoidingView>
    </TouchableWithoutFeedback>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8FAFC', // Latar belakang clean minimalis
  },
  content: {
    flex: 1,
    padding: 24,
    justifyContent: 'center',
  },
  headerContainer: {
    alignItems: 'center',
    marginBottom: 40,
  },
  logoPlaceholder: {
    width: 80,
    height: 80,
    backgroundColor: '#3B82F6',
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
    shadowColor: '#3B82F6',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.3,
    shadowRadius: 12,
    elevation: 8,
  },
  logoText: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  title: {
    fontSize: 28,
    fontWeight: '800',
    color: '#0F172A',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 15,
    color: '#64748B',
    textAlign: 'center',
  },
  formContainer: {
    marginBottom: 24,
  },
  toggleContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 24,
  },
  toggleText: {
    color: '#64748B',
    fontSize: 14,
  },
  toggleLink: {
    color: '#3B82F6',
    fontSize: 14,
    fontWeight: '600',
  },
});