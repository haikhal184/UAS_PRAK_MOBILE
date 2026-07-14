import React from 'react';
import { View, Text, Image, StyleSheet, TouchableOpacity } from 'react-native';

/**
 * Komponen Kartu Produk Reusable
 * 
 * Props:
 * - product: Object data produk dari API DummyJSON
 * - onPress: Fungsi navigasi saat kartu ditekan (masuk ke detail)
 */
export default function ProductCard({ product, onPress }) {
  // Fungsi untuk mengubah format harga menjadi Rupiah
  const formatRupiah = (price) => {
    const priceInIDR = price * 15000; // Asumsi kurs 1 USD = Rp 15.000
    return 'Rp ' + priceInIDR.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".");
  };

  return (
    <TouchableOpacity 
      style={styles.cardContainer} 
      onPress={onPress}
      activeOpacity={0.7}
    >
      {/* Gambar Produk */}
      <Image 
        source={{ uri: product.thumbnail }} 
        style={styles.thumbnail}
        resizeMode="cover"
      />

      {/* Detail Produk menggunakan Flexbox */}
      <View style={styles.infoContainer}>
        <View>
          <Text style={styles.title} numberOfLines={2}>
            {product.title}
          </Text>
          <Text style={styles.category}>
            {/* Mengubah huruf pertama kategori jadi kapital */}
            {product.category.charAt(0).toUpperCase() + product.category.slice(1)}
          </Text>
        </View>

        <View style={styles.bottomRow}>
          {/* Menampilkan harga dalam format Rupiah */}
          <Text style={styles.price}>{formatRupiah(product.price)}</Text>
          <View style={styles.stockBadge}>
            <Text style={styles.stockText}>Sisa {product.stock}</Text>
          </View>
        </View>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  cardContainer: {
    flexDirection: 'row', // Flexbox: menyusun elemen menyamping (kiri-kanan)
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 12,
    marginBottom: 12,
    // Shadow untuk memberikan efek elevasi/timbul (Clean UI)
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 5,
    elevation: 2, // Shadow untuk Android
  },
  thumbnail: {
    width: 80,
    height: 80,
    borderRadius: 8,
    backgroundColor: '#F1F5F9', // Warna latar jika gambar lambat dimuat
    marginRight: 12,
  },
  infoContainer: {
    flex: 1, // Flexbox: mengambil sisa ruang di sebelah kanan gambar
    justifyContent: 'space-between', // Flexbox: memisahkan area teks atas dan harga bawah
  },
  title: {
    fontSize: 15,
    fontWeight: '600',
    color: '#0F172A',
    marginBottom: 4,
    lineHeight: 20,
  },
  category: {
    fontSize: 12,
    color: '#64748B',
  },
  bottomRow: {
    flexDirection: 'row',
    justifyContent: 'space-between', // Flexbox: Harga di kiri, Stok di kanan
    alignItems: 'center',
    marginTop: 8,
  },
  price: {
    fontSize: 16,
    fontWeight: '700',
    color: '#3B82F6', // Menggunakan warna primary biru yang sama dengan CustomButton
  },
  stockBadge: {
    backgroundColor: '#F1F5F9',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
  },
  stockText: {
    fontSize: 11,
    color: '#475569',
    fontWeight: '500',
  },
});