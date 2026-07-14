import React, { useState, useEffect } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  FlatList, 
  Image, 
  Alert
} from 'react-native';
import CustomButton from '../components/CustomButton';

// Menambahkan route dan navigation untuk menangkap data yang dikirim
export default function CartScreen({ route, navigation }) {
  // Data dummy keranjang untuk keperluan presentasi UAS
  const [cartItems, setCartItems] = useState([
    {
      id: 1,
      title: "MacBook Pro 2020 (Bekas)",
      price: 1299, 
      quantity: 1,
      thumbnail: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=200&q=80"
    },
    {
      id: 2,
      title: "Tas Ransel Kuliah",
      price: 45,
      quantity: 2,
      thumbnail: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=200&q=80"
    }
  ]);

  // FUNGSI BARU: Menangkap barang yang dikirim dari DetailScreen
  useEffect(() => {
    if (route.params?.newProduct) {
      const newItem = route.params.newProduct;
      
      setCartItems(prevItems => {
        // Cek apakah barang sudah ada di keranjang
        const existingItem = prevItems.find(item => item.id === newItem.id);
        if (existingItem) {
          // Jika sudah ada, tambah jumlah quantity-nya saja
          return prevItems.map(item => 
            item.id === newItem.id ? { ...item, quantity: item.quantity + 1 } : item
          );
        }
        // Jika belum ada, masukkan sebagai barang baru
        return [...prevItems, { ...newItem, quantity: 1 }];
      });

      // Bersihkan rute agar barang tidak tertambah dua kali saat layar direfresh
      navigation.setParams({ newProduct: null });
    }
  }, [route.params?.newProduct]);

  // Fungsi konversi Rupiah
  const formatRupiah = (price) => {
    const priceInIDR = price * 15000;
    return 'Rp ' + priceInIDR.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".");
  };

  // Menghitung total harga dalam Dollar, lalu dikonversi ke Rupiah saat dirender
  const calculateTotal = () => {
    return cartItems.reduce((total, item) => total + (item.price * item.quantity), 0);
  };

  const handleCheckout = () => {
    if (cartItems.length === 0) {
      Alert.alert("Keranjang Kosong", "Pilih barang dulu yuk sebelum checkout!");
      return;
    }
    Alert.alert("Checkout Berhasil", "Pesanan Anda sedang diproses.");
    setCartItems([]); // Kosongkan keranjang setelah checkout
  };

  // Komponen untuk merender setiap barang di keranjang
  const renderCartItem = ({ item }) => (
    <View style={styles.cartItem}>
      <Image source={{ uri: item.thumbnail }} style={styles.itemImage} />
      
      <View style={styles.itemInfo}>
        <Text style={styles.itemTitle} numberOfLines={2}>{item.title}</Text>
        <Text style={styles.itemPrice}>{formatRupiah(item.price)}</Text>
        
        <View style={styles.quantityContainer}>
          <Text style={styles.quantityText}>Jumlah: {item.quantity}</Text>
        </View>
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      {cartItems.length > 0 ? (
        <>
          <FlatList
            data={cartItems}
            keyExtractor={item => item.id.toString()}
            renderItem={renderCartItem}
            contentContainerStyle={styles.listContainer}
            showsVerticalScrollIndicator={false}
          />
          
          {/* Bagian Ringkasan Checkout di bawah */}
          <View style={styles.checkoutBar}>
            <View style={styles.totalRow}>
              <Text style={styles.totalLabel}>Total Pembayaran</Text>
              <Text style={styles.totalValue}>{formatRupiah(calculateTotal())}</Text>
            </View>
            <CustomButton 
              title="Checkout Sekarang" 
              onPress={handleCheckout} 
            />
          </View>
        </>
      ) : (
        <View style={styles.emptyContainer}>
          <Text style={styles.emptyIcon}>🛒</Text>
          <Text style={styles.emptyText}>Keranjang kamu masih kosong</Text>
          <Text style={styles.emptySubtext}>Cari barang keperluan kampusmu sekarang!</Text>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8FAFC',
  },
  listContainer: {
    padding: 16,
    paddingBottom: 20,
  },
  cartItem: {
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 12,
    marginBottom: 16,
    // Soft shadow yang konsisten dengan halaman lain
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
  },
  itemImage: {
    width: 80,
    height: 80,
    borderRadius: 12,
    backgroundColor: '#F1F5F9',
    marginRight: 16,
  },
  itemInfo: {
    flex: 1,
    justifyContent: 'center',
  },
  itemTitle: {
    fontSize: 15,
    fontWeight: '600',
    color: '#0F172A',
    marginBottom: 4,
  },
  itemPrice: {
    fontSize: 16,
    fontWeight: '700',
    color: '#3B82F6',
    marginBottom: 8,
  },
  quantityContainer: {
    backgroundColor: '#F8FAFC',
    alignSelf: 'flex-start',
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 6,
  },
  quantityText: {
    fontSize: 12,
    color: '#64748B',
    fontWeight: '500',
  },
  checkoutBar: {
    backgroundColor: '#FFFFFF',
    padding: 16,
    borderTopWidth: 1,
    borderTopColor: '#E2E8F0',
  },
  totalRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  totalLabel: {
    fontSize: 14,
    color: '#64748B',
    fontWeight: '500',
  },
  totalValue: {
    fontSize: 20,
    fontWeight: '800',
    color: '#0F172A',
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  emptyIcon: {
    fontSize: 64,
    marginBottom: 16,
  },
  emptyText: {
    fontSize: 18,
    fontWeight: '700',
    color: '#0F172A',
    marginBottom: 8,
  },
  emptySubtext: {
    fontSize: 14,
    color: '#64748B',
    textAlign: 'center',
  },
});