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

export default function HomeScreen({ navigation }) {
  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
        {/* Шапка */}
        <View style={styles.header}>
          <View>
            <Text style={styles.greeting}>Здравствуйте, Мария!</Text>
            <Text style={styles.date}>Понедельник, 15 июня</Text>
          </View>
          <TouchableOpacity style={styles.bellBtn}>
            <Ionicons name="notifications-outline" size={22} color="#1C1C1E" />
          </TouchableOpacity>
        </View>

        {/* Карточка питомца */}
        <View style={styles.petCard}>
          <View style={styles.petInfo}>
            <Text style={styles.petLabel}>МОЙ ПИТОМЕЦ</Text>
            <Text style={styles.petName}>Газява 3 года</Text>
            <Text style={styles.petBreed}>Британская короткошёрстная</Text>
            <TouchableOpacity onPress={() => navigation.navigate('Pets')}>
              <Text style={styles.petLink}>Профиль питомца →</Text>
            </TouchableOpacity>
          </View>
          <Image
            source={{ uri: 'https://unsplash.com' }}
            style={styles.petImage}
          />
        </View>

        {/* Блок "Сегодня" */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Сегодня</Text>
          <TouchableOpacity onPress={() => navigation.navigate('Feeding')}>
            <Text style={styles.sectionAction}>Все события</Text>
          </TouchableOpacity>
        </View>

        <TouchableOpacity
          style={styles.taskCard}
          onPress={() => navigation.navigate('Feeding')}
        >
          <View style={styles.taskIconBox}>
            <Ionicons name="restaurant-outline" size={20} color="#C77D2B" />
          </View>
          <View style={styles.taskText}>
            <Text style={styles.taskTitle}>Покормить</Text>
            <Text style={styles.taskSub}>Сухой корм · 45 г · 13:00</Text>
          </View>
          <Ionicons name="chevron-forward" size={20} color="#8E8E93" />
        </TouchableOpacity>

        {/* Блок "Ближайшее событие" */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Ближайшее событие</Text>
          <TouchableOpacity onPress={() => navigation.navigate('Calendar')}>
            <Text style={styles.sectionAction}>Календарь</Text>
          </TouchableOpacity>
        </View>

        <TouchableOpacity
          style={styles.eventCard}
          onPress={() => navigation.navigate('Calendar')}
        >
          <View style={styles.dateBadge}>
            <Text style={styles.dateBadgeDay}>22</Text>
            <Text style={styles.dateBadgeMonth}>июн</Text>
          </View>
          <View style={styles.taskText}>
            <Text style={styles.taskTitle}>Вакцинация</Text>
            <Text style={styles.taskSub}>Комплексная · через 7 дней</Text>
          </View>
          <Ionicons name="chevron-forward" size={20} color="#8E8E93" />
        </TouchableOpacity>

        {/* Быстрый доступ */}
        <Text style={[styles.sectionTitle, { marginTop: 20, marginBottom: 12 }]}>
          Быстрый доступ
        </Text>
        <View style={styles.quickRow}>
          <TouchableOpacity
            style={styles.quickBtn}
            onPress={() => navigation.navigate('Feeding')}
          >
            <Ionicons name="restaurant-outline" size={22} color="#1C1C1E" />
            <Text style={styles.quickText}>Кормление</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.quickBtn}
            onPress={() => navigation.navigate('Health')}
          >
            <Ionicons name="heart-outline" size={22} color="#1C1C1E" />
            <Text style={styles.quickText}>Здоровье</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.quickBtn}
            onPress={() => navigation.navigate('Pets')}
          >
            <Ionicons name="paw-outline" size={22} color="#1C1C1E" />
            <Text style={styles.quickText}>Питомцы</Text>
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
  greeting: { fontSize: 22, fontWeight: '700', color: '#1C1C1E' },
  date: { fontSize: 13, color: '#8E8E93', marginTop: 2 },
  bellBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#FFFFFF',
    justifyContent: 'center',
    alignItems: 'center',
  },
  petCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 16,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  petInfo: { flex: 1, paddingRight: 10 },
  petLabel: { fontSize: 11, fontWeight: '600', color: '#8E8E93', marginBottom: 4 },
  petName: { fontSize: 20, fontWeight: '700', color: '#1C1C1E' },
  petBreed: { fontSize: 13, color: '#636366', marginTop: 2, marginBottom: 12 },
  petLink: { fontSize: 13, fontWeight: '600', color: '#D47FA6' },
  petImage: { width: 95, height: 95, borderRadius: 16 },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  sectionTitle: { fontSize: 17, fontWeight: '700', color: '#1C1C1E' },
  sectionAction: { fontSize: 13, color: '#8E8E93' },
  taskCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 14,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },
  taskIconBox: {
    width: 44,
    height: 44,
    borderRadius: 12,
    backgroundColor: '#FFF3E0',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  taskText: { flex: 1 },
  taskTitle: { fontSize: 15, fontWeight: '600', color: '#1C1C1E' },
  taskSub: { fontSize: 13, color: '#8E8E93', marginTop: 2 },
  eventCard: {
    backgroundColor: '#F3D8EB',
    borderRadius: 16,
    padding: 14,
    flexDirection: 'row',
    alignItems: 'center',
  },
  dateBadge: {
    width: 44,
    height: 44,
    borderRadius: 12,
    backgroundColor: '#FFFFFF',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  dateBadgeDay: { fontSize: 15, fontWeight: '700', color: '#1C1C1E' },
  dateBadgeMonth: { fontSize: 11, color: '#8E8E93' },
  quickRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 24 },
  quickBtn: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    paddingVertical: 16,
    alignItems: 'center',
    marginHorizontal: 4,
  },
  quickText: { fontSize: 12, fontWeight: '500', color: '#1C1C1E', marginTop: 6 },
});
