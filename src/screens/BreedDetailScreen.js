import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Image,
  TouchableOpacity,
  SafeAreaView,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function BreedDetailScreen({ route, navigation }) {
  const { breed } = route.params || {};

  if (!breed) {
    return (
      <SafeAreaView style={styles.safe}>
        <Text style={{ padding: 20 }}>Данные о породе не переданы</Text>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
        <TouchableOpacity
          style={styles.backBtn}
          onPress={() => navigation.goBack()}
        >
          <Ionicons name="arrow-back" size={22} color="#1C1C1E" />
          <Text style={styles.backText}>Назад</Text>
        </TouchableOpacity>

        <Image source={{ uri: breed.image }} style={styles.heroImage} />

        <View style={styles.card}>
          <View style={styles.headerRow}>
            <Text style={styles.title}>{breed.name}</Text>
            <View style={styles.originBadge}>
              <Text style={styles.originText}>{breed.origin}</Text>
            </View>
          </View>

          <Text style={styles.temperament}>{breed.temperament}</Text>

          <View style={styles.divider} />

          <View style={styles.statsRow}>
            <View style={styles.statBox}>
              <Text style={styles.statLabel}>Вес (кг)</Text>
              <Text style={styles.statValue}>{breed.weightMetric} кг</Text>
            </View>
            <View style={styles.statBox}>
              <Text style={styles.statLabel}>Продолж. жизни</Text>
              <Text style={styles.statValue}>{breed.lifeSpan} лет</Text>
            </View>
            <View style={styles.statBox}>
              <Text style={styles.statLabel}>Энергия</Text>
              <Text style={styles.statValue}>{breed.energyLevel} / 5</Text>
            </View>
          </View>

          <View style={styles.divider} />

          <Text style={styles.sectionTitle}>Описание породы (из API)</Text>
          <Text style={styles.description}>{breed.description}</Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#F5F5F7' },
  container: { flex: 1, paddingHorizontal: 16, paddingTop: 12 },
  backBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 14,
  },
  backText: { fontSize: 16, fontWeight: '600', color: '#1C1C1E', marginLeft: 6 },
  heroImage: {
    width: '100%',
    height: 240,
    borderRadius: 20,
    marginBottom: 16,
    backgroundColor: '#E5E5EA',
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 18,
    marginBottom: 24,
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  title: { fontSize: 22, fontWeight: '700', color: '#1C1C1E', flex: 1 },
  originBadge: {
    backgroundColor: '#F3D8EB',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
  },
  originText: { fontSize: 12, fontWeight: '600', color: '#1C1C1E' },
  temperament: { fontSize: 13, color: '#8E8E93', lineHeight: 18 },
  divider: { height: 1, backgroundColor: '#F2F2F7', marginVertical: 14 },
  statsRow: { flexDirection: 'row', justifyContent: 'space-between' },
  statBox: { flex: 1 },
  statLabel: { fontSize: 12, color: '#8E8E93', marginBottom: 4 },
  statValue: { fontSize: 15, fontWeight: '700', color: '#1C1C1E' },
  sectionTitle: { fontSize: 16, fontWeight: '700', color: '#1C1C1E', marginBottom: 8 },
  description: { fontSize: 14, color: '#3A3A3C', lineHeight: 21 },
});
