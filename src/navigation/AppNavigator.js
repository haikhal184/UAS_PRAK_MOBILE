import React from 'react';
import { Text } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';

// IMPORT HOOK SAFE AREA INI (Solusi IMK untuk masalah tombol navigasi Android)
import { useSafeAreaInsets } from 'react-native-safe-area-context';

// Import semua halaman (screens) yang sudah dibuat
import LoginScreen from '../screens/LoginScreen';
import HomeScreen from '../screens/HomeScreen';
import CartScreen from '../screens/CartScreen';
import ProfileScreen from '../screens/ProfileScreen';
import DetailScreen from '../screens/DetailScreen';

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

// 1. Konfigurasi Menu Utama (Bottom Tabs)
function MainTabs() {
  // Mendapatkan nilai padding area aman dari sistem operasi HP
  const insets = useSafeAreaInsets();
  
  // Menentukan padding bawah dinamis 
  // Jika HP menggunakan tombol on-screen, insets.bottom akan memberi ruang ekstra
  const bottomPadding = insets.bottom > 0 ? insets.bottom : 12;

  return (
    <Tab.Navigator
      screenOptions={{
        tabBarActiveTintColor: '#3B82F6', // Warna biru saat tab aktif
        tabBarInactiveTintColor: '#94A3B8', // Warna abu-abu saat tab tidak aktif
        tabBarStyle: {
          backgroundColor: '#FFFFFF',
          borderTopWidth: 1.5,
          borderTopColor: '#F8FAFC', // Garis batas dengan warna pastel super lembut
          paddingBottom: bottomPadding, // Solusi IMK
          paddingTop: 8,
          height: 60 + bottomPadding, // Tinggi tab bar menyesuaikan dengan padding bawah
          // Efek soft shadow (elevasi tipis) untuk antarmuka yang modern
          elevation: 10,
          shadowColor: '#000',
          shadowOffset: { width: 0, height: -4 },
          shadowOpacity: 0.04,
          shadowRadius: 10,
        },
        headerStyle: { backgroundColor: '#FFFFFF' },
        headerTitleStyle: { fontWeight: 'bold', color: '#0F172A' },
        headerShadowVisible: false, // Menghilangkan bayangan header 
      }}
    >
      <Tab.Screen 
        name="Home" 
        component={HomeScreen} 
        options={{ 
          title: 'Katalog',
          tabBarIcon: () => <Text style={{ fontSize: 20 }}>🏠</Text>
        }} 
      />
      <Tab.Screen 
        name="Cart" 
        component={CartScreen} 
        options={{ 
          title: 'Keranjang',
          tabBarIcon: () => <Text style={{ fontSize: 20 }}>🛒</Text>
        }} 
      />
      <Tab.Screen 
        name="Profile" 
        component={ProfileScreen} 
        options={{ 
          title: 'Profil',
          tabBarIcon: () => <Text style={{ fontSize: 20 }}>👤</Text>
        }} 
      />
    </Tab.Navigator>
  );
}

// 2. Konfigurasi Rute Utama (Stack Navigation)
export default function AppNavigator() {
  return (
    <NavigationContainer>
      {/* initialRouteName="Login" memastikan aplikasi selalu dibuka di halaman Login */}
      <Stack.Navigator initialRouteName="Login">
        
        {/* Halaman Login tidak perlu header bawaan karena kita sudah buat desain sendiri */}
        <Stack.Screen 
          name="Login" 
          component={LoginScreen} 
          options={{ headerShown: false }} 
        />
        
        {/* MainTabs (Menu Utama) juga tidak butuh header stack, karena header sudah ada di dalam Tab */}
        <Stack.Screen 
          name="MainTabs" 
          component={MainTabs} 
          options={{ headerShown: false }} 
        />
        
        {/* Halaman Detail Produk */}
        <Stack.Screen 
          name="Detail" 
          component={DetailScreen} 
          options={{ 
            title: 'Detail Barang',
            headerBackTitle: 'Kembali',
            headerTintColor: '#3B82F6', // Tombol back berwarna biru
          }} 
        />
        
      </Stack.Navigator>
    </NavigationContainer>
  );
}