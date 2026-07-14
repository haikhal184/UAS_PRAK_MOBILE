import React, { useState, useEffect } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  FlatList, 
  ActivityIndicator, 
  TextInput,
  ScrollView,
  TouchableOpacity,
  RefreshControl
} from 'react-native';
import ProductCard from '../components/ProductCard';

export default function HomeScreen({ navigation }) {
  // State Management (Syarat #4)
  const [products, setProducts] = useState([]); 
  const [filteredProducts, setFilteredProducts] = useState([]); 
  const [categories, setCategories] = useState(['Semua']); 
  
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [refreshing, setRefreshing] = useState(false);
  
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('Semua');

  // Fetch API saat halaman pertama kali dimuat (Syarat #7)
  useEffect(() => {
    fetchProducts();
  }, []);

  // Effect untuk menangani pencarian dan filter kategori secara bersamaan
  useEffect(() => {
    handleFilter(searchQuery, activeCategory);
  }, [searchQuery, activeCategory, products]);

  const fetchProducts = async () => {
    try {
      setError(false);
      // Mengambil data lebih banyak (100 item) agar sisa hasil filternya cukup banyak
      const response = await fetch('https://dummyjson.com/products?limit=100');
      const data = await response.json();
      
      // Daftar kategori DummyJSON yang masuk akal untuk dijual mahasiswa
      const allowedCategories = [
        'smartphones', 'laptops', 'mens-shirts', 
        'womens-bags', 'mens-watches', 'womens-watches',
        'sunglasses', 'tablets', 'mobile-accessories'
      ];
      
      const campusItems = data.products
        .filter(item => allowedCategories.includes(item.category))
        .map(item => {
          // Mengubah label kategori bawaan API menjadi bahasa Indonesia ala kampus
          let newCategory = 'Lainnya';
          if (['smartphones', 'laptops', 'tablets', 'mobile-accessories'].includes(item.category)) {
            newCategory = 'Elektronik';
          } else if (item.category.includes('shirts')) {
            newCategory = 'Pakaian';
          } else if (item.category.includes('bags')) {
            newCategory = 'Tas & Ransel';
          } else if (item.category.includes('watches') || item.category === 'sunglasses') {
            newCategory = 'Aksesoris';
          } else {
            newCategory = 'Kebutuhan Kuliah';
          }

          return {
            ...item,
            category: newCategory,
          };
        });

      setProducts(campusItems);
      setFilteredProducts(campusItems); // Tampilan awal menampilkan barang yang sudah difilter
      
      // Mengambil kategori unik dari data yang sudah dimodifikasi untuk menu tab filter
      const uniqueCategories = ['Semua', ...new Set(campusItems.map(item => item.category))];
      setCategories(uniqueCategories);
      
    } catch (err) {
      console.error("Gagal memuat produk", err);
      setError(true);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  const handleRefresh = () => {
    setRefreshing(true);
    fetchProducts();
  };

  // Fungsi pintar untuk memfilter berdasarkan teks DAN kategori sekaligus
  const handleFilter = (text, category) => {
    let result = products;

    // Filter berdasarkan kategori (jika bukan 'Semua')
    if (category !== 'Semua') {
      result = result.filter(item => item.category === category);
    }

    // Filter berdasarkan kata kunci pencarian
    if (text) {
      const textData = text.toLowerCase();
      result = result.filter(item => {
        const itemData = item.title ? item.title.toLowerCase() : '';
        return itemData.includes(textData);
      });
    }

    setFilteredProducts(result);
  };

  // Tampilan Header: Kotak Pencarian & Kategori
  const renderHeader = () => (
    <View style={styles.headerContainer}>
      <View style={styles.searchContainer}>
        <TextInput
          style={styles.searchInput}
          placeholder="Cari barang bekas kampus..."
          placeholderTextColor="#94A3B8"
          value={searchQuery}
          onChangeText={(text) => setSearchQuery(text)}
          autoCorrect={false}
        />
      </View>

      {/* Horizontal Scroll untuk Filter Kategori */}
      <View style={styles.categoryContainer}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          {categories.map((item, index) => (
            <TouchableOpacity 
              key={index}
              style={[
                styles.categoryPill, 
                activeCategory === item && styles.categoryPillActive
              ]}
              onPress={() => setActiveCategory(item)}
            >
              <Text style={[
                styles.categoryText,
                activeCategory === item && styles.categoryTextActive
              ]}>
                {item}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>
    </View>
  );

  // Komponen yang dirender saat list kosong (pencarian tidak ditemukan)
  const renderEmptyComponent = () => (
    <View style={styles.centered}>
      <Text style={styles.emptyText}>Tidak ada produk yang cocok.</Text>
    </View>
  );

  // State 1: Tampilan Loading Awal
  if (loading) {
    return (
      <View style={[styles.container, styles.centered]}>
        <ActivityIndicator size="large" color="#3B82F6" />
        <Text style={styles.loadingText}>Memuat katalog KampusMarket...</Text>
      </View>
    );
  }

  // State 2: Tampilan jika API Gagal/Error
  if (error) {
    return (
      <View style={[styles.container, styles.centered]}>
        <Text style={styles.errorText}>Gagal terhubung ke server.</Text>
        <TouchableOpacity style={styles.retryButton} onPress={fetchProducts}>
          <Text style={styles.retryText}>Coba Lagi</Text>
        </TouchableOpacity>
      </View>
    );
  }

  // State 3: Tampilan Berhasil (Syarat #3: Menggunakan FlatList)
  return (
    <View style={styles.container}>
      {renderHeader()}
      
      <FlatList
        data={filteredProducts}
        keyExtractor={(item) => item.id.toString()}
        contentContainerStyle={styles.listContainer}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={renderEmptyComponent}
        // Pull-to-refresh agar user bisa memuat ulang data dengan menarik layar
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={handleRefresh} colors={['#3B82F6']} />
        }
        renderItem={({ item }) => (
          <ProductCard 
            product={item} 
            onPress={() => navigation.navigate('Detail', { productId: item.id })}
          />
        )}
      />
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
  },
  headerContainer: {
    backgroundColor: '#FFFFFF',
    paddingTop: 16,
    paddingBottom: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#E2E8F0',
  },
  searchContainer: {
    paddingHorizontal: 16,
    marginBottom: 12,
  },
  searchInput: {
    backgroundColor: '#F1F5F9',
    height: 44,
    borderRadius: 10,
    paddingHorizontal: 16,
    fontSize: 15,
    color: '#0F172A',
  },
  categoryContainer: {
    paddingLeft: 16,
  },
  categoryPill: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: '#F1F5F9',
    marginRight: 8,
  },
  categoryPillActive: {
    backgroundColor: '#3B82F6',
  },
  categoryText: {
    fontSize: 13,
    color: '#64748B',
    fontWeight: '500',
  },
  categoryTextActive: {
    color: '#FFFFFF',
    fontWeight: '600',
  },
  listContainer: {
    padding: 16,
    paddingBottom: 24,
  },
  loadingText: {
    marginTop: 12,
    color: '#64748B',
  },
  errorText: {
    color: '#EF4444',
    fontSize: 16,
    marginBottom: 12,
  },
  emptyText: {
    color: '#64748B',
    fontSize: 15,
    marginTop: 32,
  },
  retryButton: {
    backgroundColor: '#3B82F6',
    paddingHorizontal: 24,
    paddingVertical: 10,
    borderRadius: 8,
  },
  retryText: {
    color: '#FFFFFF',
    fontWeight: '600',
  },
});