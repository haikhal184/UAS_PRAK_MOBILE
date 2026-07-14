import React, { useState, useEffect } from 'react';
import { 
  View, 
  Text, 
  Image, 
  StyleSheet, 
  ScrollView, 
  ActivityIndicator, 
  Alert 
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context'; 
import CustomButton from '../components/CustomButton';

export default function DetailScreen({ route, navigation }) {
  const { productId } = route.params;
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);

  const insets = useSafeAreaInsets();
  const dynamicBottomPadding = insets.bottom > 0 ? insets.bottom + 12 : 24;

  const formatRupiah = (price) => {
    const priceInIDR = price * 15000;
    return 'Rp ' + priceInIDR.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".");
  };

  // Mengganti deskripsi Inggris menjadi deskripsi ala mahasiswa jualan
  const getIndonesianDescription = (category, originalTitle) => {
    if (category === 'smartphones' || category === 'tablets' || category === 'mobile-accessories') {
      return `${originalTitle} bekas pemakaian wajar. Kondisi mesin masih 100% normal, baterai awet, dan sangat cocok untuk menunjang aktivitas kuliah atau kelas online. Minus lecet pemakaian sedikit.`;
    } else if (category === 'laptops') {
      return `Jual cepat ${originalTitle} kondisi mulus. Cocok banget buat ngerjain tugas, laporan praktikum, skripsi, atau ngoding ringan. Engsel kokoh, layar bening, keyboard empuk.`;
    } else if (category.includes('shirts')) {
      return `Pakaian preloved ${originalTitle} dengan kondisi 90% seperti baru. Sudah dicuci bersih, wangi, dan disetrika rapi. Siap langsung dipakai ngampus biar makin kece!`;
    } else if (category.includes('bags')) {
      return `Tas ${originalTitle} yang ukurannya pas untuk bawa laptop, buku tebal, dan alat tulis. Resleting aman, jahitan masih sangat kuat untuk dipakai tempur tiap hari ke kampus.`;
    } else if (category.includes('watches') || category === 'sunglasses') {
      return `Aksesoris ${originalTitle} pemakaian pribadi. Kondisi masih sangat bagus dan terawat. Bikin gaya kamu pas ke kampus makin keren tapi tetap ramah kantong.`;
    } else {
      return `Barang bekas ${originalTitle} berkualitas. Kondisi masih sangat layak pakai, fungsi normal, dan pastinya harga sangat bersahabat untuk ukuran dompet anak kosan.`;
    }
  };

  useEffect(() => {
    fetchProductDetail();
  }, [productId]);

  const fetchProductDetail = async () => {
    try {
      const response = await fetch(`https://dummyjson.com/products/${productId}`);
      const data = await response.json();
      
      // TIMPA deskripsi asli dari API dengan deskripsi bahasa Indonesia kita
      data.description = getIndonesianDescription(data.category, data.title);
      
      setProduct(data);
    } catch (error) {
      console.error("Gagal memuat detail produk", error);
      Alert.alert("Error", "Gagal mengambil data produk dari server.");
    } finally {
      setLoading(false);
    }
  };

  // UPDATE: Fungsi ini sekarang mengirim data produk ke CartScreen
  const handleAddToCart = () => {
    Alert.alert(
      "Berhasil", 
      `${product.title} ditambahkan ke keranjang!`,
      [
        { text: "Lanjut Belanja", style: "cancel" },
        { 
          text: "Lihat Keranjang", 
          onPress: () => {
            // Membawa data produk dan pindah ke halaman Cart
            navigation.navigate('MainTabs', {
              screen: 'Cart',
              params: { newProduct: product }
            });
          } 
        }
      ]
    );
  };

  if (loading) {
    return (
      <View style={styles.centered}>
        <ActivityIndicator size="large" color="#3B82F6" />
        <Text style={styles.loadingText}>Memuat detail barang...</Text>
      </View>
    );
  }

  if (!product) {
    return (
      <View style={styles.centered}>
        <Text style={styles.errorText}>Produk tidak ditemukan.</Text>
        <CustomButton title="Kembali" onPress={() => navigation.goBack()} />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <Image 
          source={{ uri: product.thumbnail }} 
          style={styles.image} 
          resizeMode="cover"
        />

        <View style={styles.contentContainer}>
          <View style={styles.headerRow}>
            <Text style={styles.title}>{product.title}</Text>
            <Text style={styles.price}>{formatRupiah(product.price)}</Text>
          </View>

          <View style={styles.badgeRow}>
            <View style={styles.badge}>
              <Text style={styles.badgeText}>
                {product.category.charAt(0).toUpperCase() + product.category.slice(1)}
              </Text>
            </View>
            <View style={[styles.badge, styles.badgeStock]}>
              <Text style={styles.badgeStockText}>Stok: {product.stock}</Text>
            </View>
            <View style={[styles.badge, styles.badgeRating]}>
              <Text style={styles.badgeRatingText}>⭐ {product.rating}</Text>
            </View>
          </View>

          <Text style={styles.sectionTitle}>Deskripsi Barang</Text>
          <Text style={styles.description}>{product.description}</Text>
          
          <Text style={styles.sectionTitle}>Informasi Tambahan</Text>
          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>Merek</Text>
            <Text style={styles.infoValue}>{product.brand || 'Tidak ada merek'}</Text>
          </View>
          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>Garansi</Text>
            <Text style={styles.infoValue}>
              {product.warrantyInformation ? product.warrantyInformation.replace('months', 'bulan').replace('year', 'tahun').replace('warranty', 'garansi') : 'Tidak bergaransi'}
            </Text>
          </View>
        </View>
      </ScrollView>

      <View style={[styles.bottomBar, { paddingBottom: dynamicBottomPadding }]}>
        <CustomButton 
          title="Tambah ke Keranjang" 
          onPress={handleAddToCart}
          style={styles.actionButton}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8FAFC',
  },
  centered: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#F8FAFC',
    padding: 20,
  },
  loadingText: {
    marginTop: 12,
    color: '#64748B',
  },
  errorText: {
    fontSize: 16,
    color: '#EF4444',
    marginBottom: 16,
  },
  image: {
    width: '100%',
    height: 300,
    backgroundColor: '#E2E8F0',
  },
  contentContainer: {
    padding: 20,
    backgroundColor: '#FFFFFF',
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    marginTop: -20,
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  title: {
    flex: 1,
    fontSize: 22,
    fontWeight: '700',
    color: '#0F172A',
    marginRight: 16,
    lineHeight: 28,
  },
  price: {
    fontSize: 24,
    fontWeight: '800',
    color: '#3B82F6',
  },
  badgeRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginBottom: 24,
    gap: 8,
  },
  badge: {
    backgroundColor: '#F1F5F9',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
  },
  badgeText: {
    color: '#475569',
    fontSize: 13,
    fontWeight: '500',
  },
  badgeStock: {
    backgroundColor: '#ECFDF5',
  },
  badgeStockText: {
    color: '#10B981',
    fontSize: 13,
    fontWeight: '600',
  },
  badgeRating: {
    backgroundColor: '#FFFBEB',
  },
  badgeRatingText: {
    color: '#D97706',
    fontSize: 13,
    fontWeight: '600',
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1E293B',
    marginBottom: 8,
  },
  description: {
    fontSize: 15,
    color: '#475569',
    lineHeight: 24,
    marginBottom: 24,
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#F1F5F9',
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
  bottomBar: {
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 16,
    paddingTop: 16,
    borderTopWidth: 1,
    borderTopColor: '#E2E8F0',
  },
  actionButton: {
    marginVertical: 0,
  },
});