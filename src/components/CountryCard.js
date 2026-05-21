import { Pressable, StyleSheet, Text, View, Image } from 'react-native';

export default function CountryCard({ country, onPress, favored }) {
  return (
    <Pressable style={styles.container} onPress={onPress}>
      <Image source={{ uri: country.flags?.png }} style={styles.flag} />
      <View style={styles.info}>
        <View style={styles.titleRow}>
          <Text style={styles.name}>{country.name.common}</Text>
          <Text style={styles.favorite}>{favored ? '❤️' : '🤍'}</Text>
        </View>
        <Text style={styles.detail}>Capital: {country.capital?.[0] ?? '—'}</Text>
        <Text style={styles.detail}>Região: {country.region ?? '—'}</Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 12,
    marginVertical: 6,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 6,
    elevation: 3,
  },
  flag: {
    width: 64,
    height: 44,
    borderRadius: 8,
    marginRight: 14,
  },
  info: {
    flex: 1,
  },
  titleRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  name: {
    fontSize: 16,
    fontWeight: '700',
    color: '#1E2A47',
  },
  favorite: {
    fontSize: 18,
  },
  detail: {
    marginTop: 4,
    color: '#5A6B8F',
  },
});
