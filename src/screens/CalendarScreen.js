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

const DAYS_OF_WEEK = ['ПН', 'ВТ', 'СР', 'ЧТ', 'ПТ', 'СБ', 'ВС'];
const CALENDAR_DAYS = [
  1, 2, 3, 4, 5, 6, 7,
  8, 9, 10, 11, 12, 13, 14,
  15, 16, 17, 18, 19, 20, 21,
  22, 23, 24, 25, 26, 27, 28,
  29, 30, '', '', '', '', '',
];

export default function CalendarScreen() {
  const [selectedDay, setSelectedDay] = useState(15);

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
        {/* Шапка */}
        <View style={styles.header}>
          <View>
            <Text style={styles.title}>Календарь</Text>
            <Text style={styles.subtitle}>Здоровье Газявы под контролем</Text>
          </View>
          <TouchableOpacity style={styles.bellBtn}>
            <Ionicons name="notifications-outline" size={22} color="#1C1C1E" />
          </TouchableOpacity>
        </View>

        {/* Сетка календаря */}
        <View style={styles.calendarCard}>
          <Text style={styles.monthTitle}>Июнь 2026</Text>

          <View style={styles.weekRow}>
            {DAYS_OF_WEEK.map((day) => (
              <Text key={day} style={styles.weekDayText}>
                {day}
              </Text>
            ))}
          </View>

          <View style={styles.daysGrid}>
            {CALENDAR_DAYS.map((day, index) => {
              const isSelected = day === selectedDay;
              const isEventDay = day === 22;

              return (
                <TouchableOpacity
                  key={index}
                  disabled={!day}
                  style={[
                    styles.dayCell,
                    isSelected && styles.daySelected,
                    isEventDay && !isSelected && styles.dayEvent,
                  ]}
                  onPress={() => day && setSelectedDay(day)}
                >
                  <Text
                    style={[
                      styles.dayText,
                      (isSelected || isEventDay) && styles.dayTextHighlight,
                    ]}
                  >
                    {day}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>
        </View>

        {/* Заголовок Прививки */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Прививки</Text>
          <TouchableOpacity>
            <Text style={styles.sectionAction}>Добавить</Text>
          </TouchableOpacity>
        </View>

        {/* Карточка 1 */}
        <View style={styles.vaccineCard}>
          <View style={styles.vaccineIconBox}>
            <Ionicons name="medkit-outline" size={20} color="#D47FA6" />
          </View>
          <View style={styles.vaccineInfo}>
            <Text style={styles.vaccineTitle}>Комплексная вакцина</Text>
            <Text style={styles.vaccineSub}>Следующая: 22 июня 2026</Text>
          </View>
        </View>

        {/* Карточка 2 */}
        <View style={styles.vaccineCard}>
          <View style={styles.vaccineIconBox}>
            <Ionicons name="shield-checkmark-outline" size={20} color="#D47FA6" />
          </View>
          <View style={styles.vaccineInfo}>
            <Text style={styles.vaccineTitle}>Бешенство</Text>
            <Text style={styles.vaccineSub}>Проведена</Text>
          </View>
        </View>

        {/* Кнопка внизу */}
        <TouchableOpacity style={styles.addBtn}>
          <Ionicons name="add" size={20} color="#1C1C1E" />
          <Text style={styles.addBtnText}>Добавить прививку</Text>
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
  calendarCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 16,
    marginBottom: 20,
  },
  monthTitle: { fontSize: 16, fontWeight: '700', color: '#1C1C1E', marginBottom: 14 },
  weekRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 8 },
  weekDayText: { width: '14%', textAlign: 'center', fontSize: 11, color: '#8E8E93', fontWeight: '600' },
  daysGrid: { flexDirection: 'row', flexWrap: 'wrap' },
  dayCell: {
    width: '14.28%',
    aspectRatio: 1,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 12,
  },
  daySelected: { backgroundColor: '#F3D8EB' },
  dayEvent: { backgroundColor: '#F8EAF4' },
  dayText: { fontSize: 14, color: '#1C1C1E', fontWeight: '500' },
  dayTextHighlight: { fontWeight: '700', color: '#1C1C1E' },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  sectionTitle: { fontSize: 17, fontWeight: '700', color: '#1C1C1E' },
  sectionAction: { fontSize: 13, color: '#8E8E93' },
  vaccineCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 14,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  vaccineIconBox: {
    width: 42,
    height: 42,
    borderRadius: 12,
    backgroundColor: '#F8EAF4',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  vaccineInfo: { flex: 1 },
  vaccineTitle: { fontSize: 15, fontWeight: '600', color: '#1C1C1E' },
  vaccineSub: { fontSize: 13, color: '#8E8E93', marginTop: 2 },
  addBtn: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    paddingVertical: 16,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 8,
    marginBottom: 24,
  },
  addBtnText: { fontSize: 15, fontWeight: '600', color: '#1C1C1E', marginLeft: 6 },
});

