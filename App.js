import React from 'react';
import AppNavigator from './src/navigation/AppNavigator';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';

export default function App() {
  return (
    // SafeAreaProvider memastikan tampilan aplikasi tidak tertutup oleh 
    // poni (notch) kamera atau area navigasi bawaan HP (terutama di iOS dan Android modern)
    <SafeAreaProvider>
      
      {/* Mengatur warna teks jam/baterai di status bar HP menjadi gelap */}
      <StatusBar style="dark" />
      
      {/* Memanggil sistem navigasi yang sudah kita buat sebelumnya */}
      <AppNavigator />
      
    </SafeAreaProvider>
  );
}