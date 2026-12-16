import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
  SafeAreaView,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function PetsScreen({ navigation }) {
  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
        {/* Шапка */}
        <View style={styles.header}>
          <View>
            <Text style={styles.title}>Мои питомцы</Text>
            <Text style={styles.subtitle}>Всё важное о ваших любимцах</Text>
          </View>
          <TouchableOpacity style={styles.bellBtn}>
            <Ionicons name="notifications-outline" size={22} color="#1C1C1E" />
          </TouchableOpacity>
        </View>

        {/* Основная карточка питомца */}
        <View style={styles.mainCard}>
          <View style={styles.topRow}>
            <Image
              source={{ uri: 'https://unsplash.com' }}
              style={styles.avatar}
            />
            <View style={styles.mainInfo}>
              <View style={styles.nameRow}>
                <Text style={styles.petName}>Газява</Text>
                <TouchableOpacity>
                  <Ionicons name="pencil-outline" size={18} color="#8E8E93" />
                </TouchableOpacity>
              </View>
              <Text style={styles.petAge}>Кот · 3 года</Text>
              <View style={styles.statusBadge}>
                <View style={styles.dot} />
                <Text style={styles.statusText}>Всё хорошо</Text>
              </View>
            </View>
          </View>

          <View style={styles.divider} />

          <Text style={styles.breed}>Британская короткошёрстная</Text>

          <View style={styles.statsRow}>
            <View style={styles.statBox}>
              <Text style={styles.statLabel}>Дата рождения</Text>
              <Text style={styles.statValue}>15 июня 2023</Text>
            </View>
            <View style={styles.statBox}>
              <Text style={styles.statLabel}>Вес</Text>
              <Text style={styles.statValue}>4,8 кг</Text>
            </View>
          </View>
        </View>

        {/* Блок "Ваши питомцы" */}
        <Text style={styles.sectionTitle}>Ваши питомцы</Text>
        <View style={styles.petsRow}>
          <TouchableOpacity style={styles.petThumbActive}>
            <Image
              source={{ uri: 'https://unsplash.com' }}
              style={styles.thumbImg}
            />
          </TouchableOpacity>

          <TouchableOpacity style={styles.addPetBtn}>
            <Ionicons name="add" size={20} color="#1C1C1E" />
            <Text style={styles.addPetText}>Добавить питомца</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#F5F5F7' },
  container: { flex: 1, paddingHorizontal: 16, paddingTop: 12 },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  title: { fontSize: 22, fontWeight: '700', color: '#1C1C1E' },
  subtitle: { fontSize: 13, color: '#8E8E93', marginTop: 2 },
  bellBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#FFFFFF',
    justifyContent: 'center',
    alignItems: 'center',
  },
  mainCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 16,
    marginBottom: 20,
  },
  topRow: { flexDirection: 'row', alignItems: 'center' },
  avatar: { width: 88, height: 88, borderRadius: 16, marginRight: 14 },
  mainInfo: { flex: 1 },
  nameRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  petName: { fontSize: 20, fontWeight: '700', color: '#1C1C1E' },
  petAge: { fontSize: 13, color: '#8E8E93', marginTop: 2, marginBottom: 8 },
  statusBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F3D8EB',
    alignSelf: 'flex-start',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
  },
  dot: { width: 6, height: 6, borderRadius: 3, backgroundColor: '#D47FA6', marginRight: 6 },
  statusText: { fontSize: 12, fontWeight: '600', color: '#1C1C1E' },
  divider: { height: 1, backgroundColor: '#F2F2F7', marginVertical: 14 },
  breed: { fontSize: 14, fontWeight: '600', color: '#1C1C1E', marginBottom: 12 },
  statsRow: { flexDirection: 'row', justifyContent: 'space-between' },
  statBox: { flex: 1 },
  statLabel: { fontSize: 12, color: '#8E8E93', marginBottom: 2 },
  statValue: { fontSize: 14, fontWeight: '600', color: '#1C1C1E' },
  sectionTitle: { fontSize: 17, fontWeight: '700', color: '#1C1C1E', marginBottom: 12 },
  petsRow: { flexDirection: 'row', alignItems: 'center' },
  petThumbActive: {
    padding: 3,
    borderRadius: 16,
    borderWidth: 2,
    borderColor: '#D47FA6',
    marginRight: 12,
  },
  thumbImg: { width: 52, height: 52, borderRadius: 12 },
  addPetBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 14,
    paddingVertical: 18,
    borderRadius: 16,
  },
  addPetText: { fontSize: 13, fontWeight: '600', color: '#1C1C1E', marginLeft: 6 },
});
