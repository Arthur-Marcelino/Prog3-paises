import { useContext } from 'react';
import { FlatList, Pressable, SafeAreaView, StyleSheet, Text, View } from 'react-native';
import { AppContext } from '../context/AppContext';
import CountryCard from '../components/CountryCard';

export default function FavoritesScreen({ navigation }) {
  const { favorites } = useContext(AppContext);

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Meus Favoritos</Text>
        <Text style={styles.subtitle}>Destinos salvos para explorar depois.</Text>
      </View>
      {favorites.length === 0 ? (
        <View style={styles.emptyBox}>
          <Text style={styles.emptyText}>Nenhum país favoritado ainda.</Text>
        </View>
      ) : (
        <FlatList
          data={favorites}
          keyExtractor={(item) => item.cca2 || item.cca3}
          contentContainerStyle={{ paddingBottom: 32 }}
          renderItem={({ item }) => (
            <CountryCard
              country={item}
              favored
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
    marginBottom: 16,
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
  emptyBox: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  emptyText: {
    color: '#5A6B8F',
    fontSize: 16,
  },
});
