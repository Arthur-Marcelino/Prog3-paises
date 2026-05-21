import { useContext } from 'react';
import { Image, Pressable, SafeAreaView, ScrollView, StyleSheet, Text, View } from 'react-native';
import { AppContext } from '../context/AppContext';

export default function DetailsScreen({ route, navigation }) {
  const { country } = route.params;
  const { favorites, toggleFavorite } = useContext(AppContext);
  const isFavored = favorites.some((item) => item.cca2 === country.cca2);
  const currencyNames = country.currencies ? Object.values(country.currencies).map((cur) => cur.name).join(', ') : '—';
  const capital = country.capital?.[0] ?? '—';

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={{ paddingBottom: 32 }}>
        <View style={styles.header}>
          <Pressable onPress={() => navigation.goBack()} style={styles.backButton}>
            <Text style={styles.backText}>← Voltar</Text>
          </Pressable>
          <Pressable onPress={() => toggleFavorite(country)} style={styles.favoriteButton}>
            <Text style={styles.favoriteText}>{isFavored ? '♥' : '♡'}</Text>
          </Pressable>
        </View>
        <Image source={{ uri: country.flags?.png }} style={styles.flag} />
        <Text style={styles.name}>{country.name.common}</Text>
        <Text style={styles.subtitle}>{country.name.official}</Text>

        <View style={styles.card}>
          <View style={styles.row}>
            <Text style={styles.label}>Capital</Text>
            <Text style={styles.value}>{capital}</Text>
          </View>
          <View style={styles.row}>
            <Text style={styles.label}>População</Text>
            <Text style={styles.value}>{country.population?.toLocaleString() ?? '—'}</Text>
          </View>
          <View style={styles.row}>
            <Text style={styles.label}>Moeda</Text>
            <Text style={styles.value}>{currencyNames}</Text>
          </View>
          <View style={styles.row}>
            <Text style={styles.label}>Região</Text>
            <Text style={styles.value}>{country.region ?? '—'}</Text>
          </View>
          <View style={styles.row}>
            <Text style={styles.label}>Sub-região</Text>
            <Text style={styles.value}>{country.subregion ?? '—'}</Text>
          </View>
          <View style={styles.row}>
            <Text style={styles.label}>Continente</Text>
            <Text style={styles.value}>{country.continents?.[0] ?? '—'}</Text>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F4F7FF',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    padding: 16,
  },
  backButton: {
    padding: 8,
  },
  backText: {
    color: '#2D68FF',
    fontWeight: '700',
  },
  favoriteButton: {
    padding: 8,
  },
  favoriteText: {
    fontSize: 24,
    color: '#FF4757',
  },
  flag: {
    width: '100%',
    height: 220,
    resizeMode: 'cover',
  },
  name: {
    fontSize: 28,
    fontWeight: '800',
    color: '#1E2A47',
    marginTop: 18,
    marginHorizontal: 16,
  },
  subtitle: {
    marginTop: 6,
    marginHorizontal: 16,
    color: '#5A6B8F',
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 24,
    margin: 16,
    padding: 20,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 14,
    elevation: 5,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  label: {
    color: '#5A6B8F',
  },
  value: {
    color: '#1E2A47',
    fontWeight: '700',
    maxWidth: '60%',
    textAlign: 'right',
  },
});
