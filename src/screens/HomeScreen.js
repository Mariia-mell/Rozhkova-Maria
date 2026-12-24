import React, { useState, useEffect } from 'react';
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
import {
  AppCard,
  StatusBadge,
  AppButton,
  AppInput,
  AppBottomSheet,
} from '../components/ui';
import { useAuthStore } from '../store/useAuthStore';
import { useDomainStore } from '../store/useDomainStore';

export default function HomeScreen({ navigation }) {
  const [isSheetVisible, setIsSheetVisible] = useState(false);
  const [noteText, setNoteText] = useState('');
  const [feedingStatus, setFeedingStatus] = useState('pending');

  // Подключаем глобальные сторы
  const { user } = useAuthStore();
  const { records, fetchRecords, addRecord, updateRecord, deleteRecord } = useDomainStore();

  useEffect(() => {
    fetchRecords();
  }, []);

  // Сохранение заметки в Zustand + AsyncStorage
  const handleSaveQuickNote = async () => {
    if (!noteText.trim()) return;

    await addRecord({
      title: noteText.trim(),
      petName: 'Газява',
      species: 'Кот',
      breed: 'Британская короткошёрстная',
      age: '3 года',
      status: 'pending',
      priority: 'medium',
      notes: noteText.trim(),
    });

    setIsSheetVisible(false);
    setNoteText('');
  };

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
        {/* Шапка */}
        <View style={styles.header}>
          <View>
            <Text style={styles.greeting}>
              Здравствуйте, {user?.name ? user.name.split(' ')[1] || user.name : 'Мария'}!
            </Text>
            <Text style={styles.date}>Понедельник, 15 июня</Text>
          </View>
          <TouchableOpacity
            style={styles.bellBtn}
            onPress={() => setIsSheetVisible(true)}
          >
            <Ionicons name="notifications-outline" size={22} color="#1C1C1E" />
          </TouchableOpacity>
        </View>

        {/* Карточка питомца */}
        <AppCard style={styles.petCard}>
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
        </AppCard>

        {/* Блок "Сегодня" */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Сегодня</Text>
          <TouchableOpacity onPress={() => navigation.navigate('Feeding')}>
            <Text style={styles.sectionAction}>Все события</Text>
          </TouchableOpacity>
        </View>

        {/* Карточка задачи */}
        <AppCard
          style={styles.taskCard}
          onPress={() =>
            setFeedingStatus((prev) =>
              prev === 'pending' ? 'completed' : 'pending'
            )
          }
        >
          <View style={styles.taskIconBox}>
            <Ionicons name="restaurant-outline" size={20} color="#C77D2B" />
          </View>
          <View style={styles.taskText}>
            <View style={styles.taskTitleRow}>
              <Text style={styles.taskTitle}>Покормить</Text>
              <StatusBadge status={feedingStatus} />
            </View>
            <Text style={styles.taskSub}>Сухой корм • 45 г • 13:00</Text>
          </View>
          <Ionicons name="chevron-forward" size={20} color="#8E8E93" />
        </AppCard>

        {/* Блок "Ближайшее событие" */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Ближайшее событие</Text>
          <TouchableOpacity onPress={() => navigation.navigate('Calendar')}>
            <Text style={styles.sectionAction}>Календарь</Text>
          </TouchableOpacity>
        </View>

        <AppCard
          style={styles.eventCard}
          onPress={() => navigation.navigate('Calendar')}
        >
          <View style={styles.dateBadge}>
            <Text style={styles.dateBadgeDay}>22</Text>
            <Text style={styles.dateBadgeMonth}>июн</Text>
          </View>
          <View style={styles.taskText}>
            <Text style={styles.taskTitle}>Вакцинация</Text>
            <Text style={styles.taskSub}>Комплексная • через 7 дней</Text>
          </View>
          <Ionicons name="chevron-forward" size={20} color="#8E8E93" />
        </AppCard>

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

        {/* Кнопка открытия шторки */}
        <AppButton
          title="Добавить быструю заметку"
          leftIcon={<Ionicons name="add-circle-outline" size={20} color="#FFFFFF" />}
          onPress={() => setIsSheetVisible(true)}
          style={{ marginBottom: 20 }}
        />

        {/* Список записей из глобального стора (Zustand + AsyncStorage) */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Журнал записей ({records.length})</Text>
          <TouchableOpacity onPress={() => navigation.navigate('Health')}>
            <Text style={styles.sectionAction}>Медкарта</Text>
          </TouchableOpacity>
        </View>

        {records.slice(0, 10).map((item) => (
          <AppCard
            key={item.id}
            style={styles.recordCard}
            onPress={() =>
              updateRecord(item.id, {
                status: item.status === 'completed' ? 'pending' : 'completed',
              })
            }
          >
            <View style={styles.taskText}>
              <View style={styles.taskTitleRow}>
                <Text style={styles.taskTitle} numberOfLines={1}>
                  {item.title}
                </Text>
                <StatusBadge status={item.status} />
              </View>
              <Text style={styles.taskSub}>
                {item.petName} • {item.contacts?.clinicName}
              </Text>
              <Text style={styles.taskSub}>
                📍 {item.location?.address}
              </Text>
            </View>
            <TouchableOpacity
              onPress={() => deleteRecord(item.id)}
              style={{ paddingLeft: 10 }}
            >
              <Ionicons name="trash-outline" size={20} color="#FF3B30" />
            </TouchableOpacity>
          </AppCard>
        ))}

        <View style={{ height: 24 }} />
      </ScrollView>

      {/* Нижняя шторка */}
      <AppBottomSheet
        visible={isSheetVisible}
        onClose={() => setIsSheetVisible(false)}
        title="Новая заметка для Газявы"
      >
        <AppInput
          label="Текст заметки"
          placeholder="Например: дать витамины вечером..."
          value={noteText}
          onChangeText={setNoteText}
          multiline
          numberOfLines={3}
        />
        <AppButton
          title="Сохранить"
          onPress={handleSaveQuickNote}
          disabled={!noteText.trim()}
        />
      </AppBottomSheet>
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
    borderRadius: 20,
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
taskTitleRow: {
flexDirection: 'row',
alignItems: 'center',
justifyContent: 'space-between',
paddingRight: 8,
},
taskTitle: { fontSize: 15, fontWeight: '600', color: '#1C1C1E', flex: 1, marginRight: 8 },
taskSub: { fontSize: 13, color: '#8E8E93', marginTop: 4 },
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
quickRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 16 },
quickBtn: {
flex: 1,
backgroundColor: '#FFFFFF',
borderRadius: 16,
paddingVertical: 16,
alignItems: 'center',
marginHorizontal: 4,
},
quickText: { fontSize: 12, fontWeight: '500', color: '#1C1C1E', marginTop: 6 },
recordCard: {
borderRadius: 16,
padding: 14,
flexDirection: 'row',
alignItems: 'center',
marginBottom: 10,
},
});