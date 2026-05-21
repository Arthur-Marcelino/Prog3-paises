import { useContext, useEffect, useMemo, useState } from 'react';
import { ActivityIndicator, FlatList, Pressable, SafeAreaView, StyleSheet, Text, TextInput, View } from 'react-native';
import { AppContext } from '../context/AppContext';
import CountryCard from '../components/CountryCard';
import { getAllCountries } from '../services/countries';

export default function HomeScreen({ navigation }) {
  const [countries, setCountries] = useState([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const { favorites } = useContext(AppContext);

  useEffect(() => {
    fetchCountries();
  }, []);

  const fetchCountries = async () => {
    setLoading(true);
    setError('');
    try {
      const data = await getAllCountries();
      setCountries(data.sort((a, b) => a.name.common.localeCompare(b.name.common)));
    } catch (err) {
      setError('Não foi possível carregar a lista de países.');
    } finally {
      setLoading(false);
    }
  };

  const filtered = useMemo(() => {
    return countries.filter((country) =>
      country.name.common.toLowerCase().includes(search.toLowerCase()) ||
      country.capital?.[0]?.toLowerCase().includes(search.toLowerCase())
    );
  }, [countries, search]);

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Países</Text>
        <Text style={styles.subtitle}>Pesquise e descubra destinos do mundo.</Text>
      </View>
      <TextInput
        style={styles.search}
        placeholder="Pesquisar país..."
        value={search}
        onChangeText={setSearch}
      />
      {loading ? (
        <ActivityIndicator style={{ marginTop: 40 }} size="large" color="#2D68FF" />
      ) : error ? (
        <View style={styles.messageBox}>
          <Text style={styles.messageText}>{error}</Text>
          <Pressable style={styles.retryButton} onPress={fetchCountries}>
            <Text style={styles.retryText}>Recarregar</Text>
          </Pressable>
        </View>
      ) : (
        <FlatList
          data={filtered}
          keyExtractor={(item) => item.cca2 || item.cca3}
          contentContainerStyle={{ paddingBottom: 32 }}
          renderItem={({ item }) => (
            <CountryCard
              country={item}
              favored={favorites.some((fav) => fav.cca2 === item.cca2)}
              onPress={() => navigation.navigate('Details', { country: item })}
            />
          )}
        />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F4F7FF',
    padding: 16,
  },
  header: {
    marginBottom: 14,
  },
  title: {
    fontSize: 28,
    fontWeight: '800',
    color: '#1E2A47',
  },
  subtitle: {
    marginTop: 6,
    color: '#5A6B8F',
  },
  search: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 14,
    marginBottom: 14,
    fontSize: 16,
  },
  messageBox: {
    alignItems: 'center',
    marginTop: 40,
  },
  messageText: {
    color: '#5A6B8F',
    marginBottom: 12,
  },
  retryButton: {
    backgroundColor: '#2D68FF',
    borderRadius: 16,
    paddingVertical: 12,
    paddingHorizontal: 24,
  },
  retryText: {
    color: '#fff',
    fontWeight: '700',
  },
});
