import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  SafeAreaView,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

const NOTES = [
  {
    id: '1',
    date: '14 ИЮНЯ 2026',
    title: 'Самочувствие хорошее',
    text: 'Активно играет, аппетит в норме, никаких изменений не заметила.',
    tag: 'САМОЧУВСТВИЕ',
  },
  {
    id: '2',
    date: '8 ИЮНЯ 2026',
    title: 'Плановый осмотр',
    text: 'Врач подтвердил, что Газява здоров. Вес — 4,8 кг, зубы в порядке.',
    tag: 'ВЕТЕРИНАР',
  },
  {
    id: '3',
    date: '2 ИЮНЯ 2026',
    title: 'Наблюдение',
    text: 'Немного сонный после прогулки. На следующий день всё прошло.',
    tag: 'ПОВЕДЕНИЕ',
  },
];

export default function HealthScreen() {
  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
        {/* Шапка */}
        <View style={styles.header}>
          <View>
            <Text style={styles.title}>Здоровье</Text>
            <Text style={styles.subtitle}>Заметки и наблюдения</Text>
          </View>
          <TouchableOpacity style={styles.bellBtn}>
            <Ionicons name="notifications-outline" size={22} color="#1C1C1E" />
          </TouchableOpacity>
        </View>

        {/* Верхняя карточка состояния */}
        <View style={styles.moodCard}>
          <View style={styles.heartCircle}>
            <Ionicons name="heart-outline" size={22} color="#1C1C1E" />
          </View>
          <View style={styles.moodText}>
            <Text style={styles.moodTitle}>Как чувствует себя Газява?</Text>
            <Text style={styles.moodSub}>Записывайте важные наблюдения</Text>
          </View>
        </View>

        <Text style={styles.sectionTitle}>История записей</Text>

        {/* Список заметок */}
        {NOTES.map((note) => (
          <View key={note.id} style={styles.noteCard}>
            <View style={styles.noteHeader}>
              <Text style={styles.noteDate}>{note.date}</Text>
              <View style={styles.noteActions}>
                <TouchableOpacity style={styles.iconAction}>
                  <Ionicons name="pencil-outline" size={16} color="#8E8E93" />
                </TouchableOpacity>
                <TouchableOpacity style={styles.iconAction}>
                  <Ionicons name="trash-outline" size={16} color="#8E8E93" />
                </TouchableOpacity>
              </View>
            </View>

            <Text style={styles.noteTitle}>{note.title}</Text>
            <Text style={styles.noteBody}>{note.text}</Text>

            <View style={styles.tagBadge}>
              <Text style={styles.tagText}>{note.tag}</Text>
            </View>
          </View>
        ))}

        {/* Кнопка добавления */}
        <TouchableOpacity style={styles.addBtn}>
          <Ionicons name="add" size={20} color="#1C1C1E" />
          <Text style={styles.addBtnText}>Добавить заметку</Text>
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
  moodCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },
  heartCircle: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#F5F5F7',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  moodText: { flex: 1 },
  moodTitle: { fontSize: 15, fontWeight: '700', color: '#1C1C1E' },
  moodSub: { fontSize: 13, color: '#8E8E93', marginTop: 2 },
  sectionTitle: { fontSize: 17, fontWeight: '700', color: '#1C1C1E', marginBottom: 12 },
  noteCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    padding: 16,
    marginBottom: 12,
  },
  noteHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 6,
  },
  noteDate: { fontSize: 11, fontWeight: '600', color: '#8E8E93' },
  noteActions: { flexDirection: 'row' },
  iconAction: { marginLeft: 12 },
  noteTitle: { fontSize: 16, fontWeight: '700', color: '#1C1C1E', marginBottom: 4 },
  noteBody: { fontSize: 13, color: '#636366', lineHeight: 18, marginBottom: 12 },
  tagBadge: {
    alignSelf: 'flex-start',
    backgroundColor: '#F5F5F7',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 8,
  },
  tagText: { fontSize: 10, fontWeight: '700', color: '#8E8E93' },
  addBtn: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    paddingVertical: 16,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 6,
    marginBottom: 24,
  },
  addBtnText: { fontSize: 15, fontWeight: '600', color: '#1C1C1E', marginLeft: 6 },
});
