import React from 'react';
import { View, Text, StyleSheet, Image, ScrollView, TouchableOpacity, Alert } from 'react-native';
import CustomButton from '../components/CustomButton';

export default function ProfileScreen({ navigation }) {
  // Data statis untuk keperluan demonstrasi UI
  const userProfile = {
    name: 'Mahasiswa Praktikan',
    npm: '233510516',
    email: 'mahasiswa@student.uir.ac.id',
    program: 'Teknik Informatika',
    university: 'Universitas Islam Riau'
  };

  const handleLogout = () => {
    Alert.alert(
      "Keluar",
      "Apakah kamu yakin ingin keluar dari akun?",
      [
        { text: "Batal", style: "cancel" },
        { 
          text: "Keluar", 
          style: "destructive",
          onPress: () => {
            // Reset navigasi agar user tidak bisa 'back' ke halaman dalam
            navigation.reset({
              index: 0,
              routes: [{ name: 'Login' }],
            });
          }
        }
      ]
    );
  };

  // Komponen kecil untuk menu baris (Reusable di dalam file ini saja)
  const MenuRow = ({ title, icon }) => (
    <TouchableOpacity style={styles.menuRow} activeOpacity={0.7}>
      <Text style={styles.menuIcon}>{icon}</Text>
      <Text style={styles.menuText}>{title}</Text>
      <Text style={styles.menuArrow}>›</Text>
    </TouchableOpacity>
  );

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* Bagian Header Profil */}
      <View style={styles.header}>
        <View style={styles.avatarContainer}>
          <Text style={styles.avatarText}>{userProfile.name.charAt(0)}</Text>
        </View>
        <Text style={styles.name}>{userProfile.name}</Text>
        <Text style={styles.npm}>NPM: {userProfile.npm}</Text>
      </View>

      {/* Kartu Informasi Akademik */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Informasi Akademik</Text>
        <View style={styles.card}>
          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>Program Studi</Text>
            <Text style={styles.infoValue}>{userProfile.program}</Text>
          </View>
          <View style={styles.divider} />
          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>Kampus</Text>
            <Text style={styles.infoValue}>{userProfile.university}</Text>
          </View>
          <View style={styles.divider} />
          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>Email</Text>
            <Text style={styles.infoValue}>{userProfile.email}</Text>
          </View>
        </View>
      </View>

      {/* Kartu Menu Akun */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Akun Saya</Text>
        <View style={styles.card}>
          <MenuRow title="Barang Bekas Saya" icon="📦" />
          <View style={styles.divider} />
          <MenuRow title="Riwayat Pesanan" icon="🛒" />
          <View style={styles.divider} />
          <MenuRow title="Barang Tersimpan (Wishlist)" icon="❤️" />
        </View>
      </View>

      {/* Tombol Logout */}
      <View style={styles.logoutContainer}>
        <CustomButton 
          title="Keluar Akun" 
          variant="outline" 
          onPress={handleLogout}
        />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8FAFC',
  },
  header: {
    alignItems: 'center',
    paddingVertical: 32,
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 1,
    borderBottomColor: '#E2E8F0',
  },
  avatarContainer: {
    width: 88,
    height: 88,
    borderRadius: 44,
    backgroundColor: '#DBEAFE',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
    borderWidth: 4,
    borderColor: '#EFF6FF',
  },
  avatarText: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#3B82F6',
  },
  name: {
    fontSize: 20,
    fontWeight: '700',
    color: '#0F172A',
    marginBottom: 4,
  },
  npm: {
    fontSize: 14,
    color: '#64748B',
    fontWeight: '500',
  },
  section: {
    paddingHorizontal: 20,
    marginTop: 24,
  },
  sectionTitle: {
    fontSize: 15,
    fontWeight: '600',
    color: '#475569',
    marginBottom: 12,
    marginLeft: 4,
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    paddingVertical: 8,
    // Soft shadow untuk clean UI
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 12,
    paddingHorizontal: 16,
  },
  infoLabel: {
    fontSize: 14,
    color: '#64748B',
  },
  infoValue: {
    fontSize: 14,
    fontWeight: '500',
    color: '#0F172A',
  },
  divider: {
    height: 1,
    backgroundColor: '#F1F5F9',
    marginHorizontal: 16,
  },
  menuRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 14,
    paddingHorizontal: 16,
  },
  menuIcon: {
    fontSize: 18,
    marginRight: 12,
  },
  menuText: {
    flex: 1,
    fontSize: 15,
    color: '#0F172A',
    fontWeight: '500',
  },
  menuArrow: {
    fontSize: 20,
    color: '#94A3B8',
  },
  logoutContainer: {
    padding: 20,
    marginTop: 12,
    marginBottom: 32,
  },
});