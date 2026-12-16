import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  SafeAreaView,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function FeedingScreen({ navigation }) {
  const [meals, setMeals] = useState([
    { id: '1', time: '08:00', title: 'Утреннее кормление', desc: 'Влажный корм · 80 г', done: true },
    { id: '2', time: '13:00', title: 'Дневное кормление', desc: 'Сухой корм · 45 г', done: false },
    { id: '3', time: '19:00', title: 'Вечернее кормление', desc: 'Влажный корм · 80 г', done: false },
  ]);

  const toggleMeal = (id) => {
    setMeals((prev) =>
      prev.map((item) => (item.id === id ? { ...item, done: !item.done } : item))
    );
  };

  const completedCount = meals.filter((m) => m.done).length;

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
        {/* Шапка со стрелкой назад */}
        <View style={styles.header}>
          <View style={styles.headerLeft}>
            <TouchableOpacity style={styles.backBtn} onPress={() => navigation.navigate('Home')}>
              <Ionicons name="chevron-back" size={20} color="#1C1C1E" />
            </TouchableOpacity>
            <View>
              <Text style={styles.title}>Кормление</Text>
              <Text style={styles.subtitle}>Расписание Газявы</Text>
            </View>
          </View>
          <TouchableOpacity style={styles.bellBtn}>
            <Ionicons name="notifications-outline" size={22} color="#1C1C1E" />
          </TouchableOpacity>
        </View>

        {/* Карточка прогресса */}
        <View style={styles.progressCard}>
          <Text style={styles.progressLabel}>ПИТАНИЕ СЕГОДНЯ</Text>
          <Text style={styles.progressCount}>
            {completedCount} из {meals.length} выполнено
          </Text>
          <Text style={styles.progressSub}>Хорошее начало дня!</Text>
        </View>

        <Text style={styles.dateTitle}>Понедельник, 15 июня</Text>

        {/* Список кормлений */}
        {meals.map((item) => (
          <TouchableOpacity
            key={item.id}
            style={styles.mealCard}
            onPress={() => toggleMeal(item.id)}
          >
            <Text style={styles.mealTime}>{item.time}</Text>
            <View style={styles.mealInfo}>
              <Text style={styles.mealTitle}>{item.title}</Text>
              <Text style={styles.mealDesc}>{item.desc}</Text>
            </View>
            <View style={[styles.checkbox, item.done && styles.checkboxDone]}>
              {item.done && <Ionicons name="checkmark" size={16} color="#FFFFFF" />}
            </View>
          </TouchableOpacity>
        ))}

        {/* Кнопка добавления */}
        <TouchableOpacity style={styles.addBtn}>
          <Ionicons name="add" size={20} color="#1C1C1E" />
          <Text style={styles.addBtnText}>Добавить кормление</Text>
        </TouchableOpacity>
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
  headerLeft: { flexDirection: 'row', alignItems: 'center' },
  backBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#FFFFFF',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  title: { fontSize: 22, fontWeight: '700', color: '#1C1C1E' },
  subtitle: { fontSize: 13, color: '#8E8E93' },
  bellBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#FFFFFF',
    justifyContent: 'center',
    alignItems: 'center',
  },
  progressCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 18,
    marginBottom: 20,
  },
  progressLabel: { fontSize: 11, fontWeight: '600', color: '#8E8E93', marginBottom: 4 },
  progressCount: { fontSize: 20, fontWeight: '700', color: '#1C1C1E' },
  progressSub: { fontSize: 13, color: '#8E8E93', marginTop: 4 },
  dateTitle: { fontSize: 16, fontWeight: '700', color: '#1C1C1E', marginBottom: 12 },
  mealCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  mealTime: { fontSize: 15, fontWeight: '700', color: '#1C1C1E', marginRight: 14 },
  mealInfo: { flex: 1 },
  mealTitle: { fontSize: 15, fontWeight: '600', color: '#1C1C1E' },
  mealDesc: { fontSize: 13, color: '#8E8E93', marginTop: 2 },
  checkbox: {
    width: 24,
    height: 24,
    borderRadius: 8,
    borderWidth: 1.5,
    borderColor: '#D1D1D6',
    justifyContent: 'center',
    alignItems: 'center',
  },
  checkboxDone: { backgroundColor: '#1C1C1E', borderColor: '#1C1C1E' },
  addBtn: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    paddingVertical: 16,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 10,
    marginBottom: 24,
  },
  addBtnText: { fontSize: 15, fontWeight: '600', color: '#1C1C1E', marginLeft: 6 },
});
