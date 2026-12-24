import React, { useState, useMemo, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
  SafeAreaView,
  ActivityIndicator,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useDomainStore } from '../store/useDomainStore';
import { AppBottomSheet, AppInput, AppButton } from '../components/ui';

export default function PetsScreen({ navigation }) {
  const {
    records,
    addRecord,
    apiBreeds,
    dailyFact,
    apiLoading,
    apiError,
    loadExternalPetData,
  } = useDomainStore();

  const [selectedPetIndex, setSelectedPetIndex] = useState(0);
  const [isAddModalVisible, setIsAddModalVisible] = useState(false);
  const [newPetName, setNewPetName] = useState('');
  const [newPetBreed, setNewPetBreed] = useState('');

  // Загружаем данные из внешнего API при открытии экрана
  useEffect(() => {
    if (apiBreeds.length === 0) {
      loadExternalPetData();
    }
  }, []);

  const petsList = useMemo(() => {
    const defaultGazyava = {
      name: 'Газява',
      species: 'Кот',
      age: '3 года',
      breed: 'Британская короткошёрстная',
      birthDate: '15 июня 2023',
      weight: '4,8 кг',
      statusText: 'Всё хорошо',
      photo: 'https://unsplash.com',
    };

    const map = new Map();
    map.set(defaultGazyava.name, defaultGazyava);

    records.forEach((rec) => {
      if (rec.petName && !map.has(rec.petName)) {
        map.set(rec.petName, {
          name: rec.petName,
          species: rec.species || 'Питомец',
          age: rec.age || '2 года',
          breed: rec.breed || 'Домашний питомец',
          birthDate: rec.date || '10 мая 2024',
          weight: rec.weight || '5,0 кг',
          statusText: rec.status === 'urgent' ? 'Требует внимания' : 'Всё хорошо',
          photo:
            rec.photos?.[0] ||
            'https://unsplash.com',
        });
      }
    });

    return Array.from(map.values());
  }, [records]);

  const currentPet = petsList[selectedPetIndex] || petsList[0];

  const handleAddNewPet = async () => {
    if (!newPetName.trim()) return;

    await addRecord({
      title: `${newPetName.trim()}: Первичный осмотр`,
      petName: newPetName.trim(),
      species: 'Кот',
      breed: newPetBreed.trim() || 'Домашняя',
      age: '1 год',
      weight: '3,5 кг',
      status: 'active',
      priority: 'medium',
      notes: 'Новый питомец добавлен в профиль',
    });

    setNewPetName('');
    setNewPetBreed('');
    setIsAddModalVisible(false);
    setSelectedPetIndex(petsList.length);
  };

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
        {/* Шапка */}
        <View style={styles.header}>
          <View>
            <Text style={styles.title}>Мои питомцы</Text>
            <Text style={styles.subtitle}>Всё важное о ваших любимцах</Text>
          </View>
          <TouchableOpacity style={styles.bellBtn} onPress={loadExternalPetData}>
            <Ionicons name="refresh-outline" size={22} color="#1C1C1E" />
          </TouchableOpacity>
        </View>

        {/* Основная карточка питомца */}
        <View style={styles.mainCard}>
          <View style={styles.topRow}>
            <Image source={{ uri: currentPet.photo }} style={styles.avatar} />
            <View style={styles.mainInfo}>
              <View style={styles.nameRow}>
                <Text style={styles.petName}>{currentPet.name}</Text>
                <TouchableOpacity>
                  <Ionicons name="pencil-outline" size={18} color="#8E8E93" />
                </TouchableOpacity>
              </View>
              <Text style={styles.petAge}>
                {currentPet.species} • {currentPet.age}
              </Text>
              <View style={styles.statusBadge}>
                <View style={styles.dot} />
                <Text style={styles.statusText}>{currentPet.statusText}</Text>
              </View>
            </View>
          </View>

          <View style={styles.divider} />

          <Text style={styles.breed}>{currentPet.breed}</Text>

          <View style={styles.statsRow}>
            <View style={styles.statBox}>
              <Text style={styles.statLabel}>Дата рождения</Text>
              <Text style={styles.statValue}>{currentPet.birthDate}</Text>
            </View>
            <View style={styles.statBox}>
              <Text style={styles.statLabel}>Вес</Text>
              <Text style={styles.statValue}>{currentPet.weight}</Text>
            </View>
          </View>
        </View>

        {/* Блок "Ваши питомцы" */}
        <Text style={styles.sectionTitle}>
          Ваши питомцы ({petsList.length})
        </Text>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.petsRow}
        >
          {petsList.map((pet, index) => {
            const isActive = index === selectedPetIndex;
            return (
              <TouchableOpacity
                key={pet.name}
                style={isActive ? styles.petThumbActive : styles.petThumb}
                onPress={() => setSelectedPetIndex(index)}
              >
                <Image source={{ uri: pet.photo }} style={styles.thumbImg} />
              </TouchableOpacity>
            );
          })}

          <TouchableOpacity
            style={styles.addPetBtn}
            onPress={() => setIsAddModalVisible(true)}
          >
            <Ionicons name="add" size={20} color="#1C1C1E" />
            <Text style={styles.addPetText}>Добавить питомца</Text>
          </TouchableOpacity>
        </ScrollView>

        {/* Блок факта из внешнего API */}
        {dailyFact ? (
          <View style={styles.factCard}>
            <Text style={styles.factLabel}>💡 Факт о кошках (CatFact API)</Text>
            <Text style={styles.factText}>{dailyFact}</Text>
          </View>
        ) : null}

        {/* Справочник пород из внешнего API (TheCatAPI) */}
        <View style={styles.apiHeaderRow}>
          <Text style={styles.sectionTitle}>Справочник пород (API)</Text>
          <Text style={styles.apiCount}>
            {apiBreeds.length > 0 ? `${apiBreeds.length} пород` : ''}
          </Text>
        </View>

        {apiLoading ? (
          <View style={styles.loaderBox}>
            <ActivityIndicator size="small" color="#D47FA6" />
            <Text style={styles.loaderText}>Загружаем породы из API...</Text>
          </View>
        ) : apiError ? (
          <View style={styles.errorBox}>
            <Text style={styles.errorText}>{apiError}</Text>
            <TouchableOpacity onPress={loadExternalPetData}>
              <Text style={styles.retryText}>Повторить</Text>
            </TouchableOpacity>
          </View>
        ) : (
          apiBreeds.map((breed) => (
            <TouchableOpacity
              key={breed.id}
              style={styles.breedApiCard}
              onPress={() => navigation.navigate('BreedDetail', { breed })}
            >
              <Image source={{ uri: breed.image }} style={styles.breedApiImg} />
              <View style={styles.breedApiInfo}>
                <Text style={styles.breedApiName}>{breed.name}</Text>
                <Text style={styles.breedApiOrigin}>
                  Страна: {breed.origin} • Жизнь: {breed.lifeSpan} лет
                </Text>
                <Text style={styles.breedApiTemp} numberOfLines={1}>
                  {breed.temperament}
                </Text>
              </View>
              <Ionicons name="chevron-forward" size={20} color="#8E8E93" />
            </TouchableOpacity>
          ))
        )}

        <View style={{ height: 24 }} />
      </ScrollView>

      {/* Шторка добавления питомца */}
      <AppBottomSheet
        visible={isAddModalVisible}
        onClose={() => setIsAddModalVisible(false)}
        title="Добавить питомца"
      >
        <AppInput
          label="Имя питомца"
          placeholder="Например: Мурзик"
          value={newPetName}
          onChangeText={setNewPetName}
        />
        <AppInput
          label="Порода"
          placeholder="Например: Шотландский вислоухий"
          value={newPetBreed}
          onChangeText={setNewPetBreed}
        />
        <AppButton
          title="Сохранить питомца"
          onPress={handleAddNewPet}
          disabled={!newPetName.trim()}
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
  nameRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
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
  dot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#D47FA6',
    marginRight: 6,
  },
statusText: { fontSize: 12, fontWeight: '600', color: '#1C1C1E' },
divider: { height: 1, backgroundColor: '#F2F2F7', marginVertical: 14 },
breed: { fontSize: 14, fontWeight: '600', color: '#1C1C1E', marginBottom: 12 },
statsRow: { flexDirection: 'row', justifyContent: 'space-between' },
statBox: { flex: 1 },
statLabel: { fontSize: 12, color: '#8E8E93', marginBottom: 2 },
statValue: { fontSize: 14, fontWeight: '600', color: '#1C1C1E' },
sectionTitle: {
fontSize: 17,
fontWeight: '700',
color: '#1C1C1E',
marginBottom: 12,
},
petsRow: { flexDirection: 'row', alignItems: 'center', paddingBottom: 20 },
petThumbActive: {
padding: 3,
borderRadius: 16,
borderWidth: 2,
borderColor: '#D47FA6',
marginRight: 12,
},
petThumb: {
padding: 3,
borderRadius: 16,
borderWidth: 2,
borderColor: 'transparent',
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
addPetText: {
fontSize: 13,
fontWeight: '600',
color: '#1C1C1E',
marginLeft: 6,
},
factCard: {
backgroundColor: '#F3D8EB',
borderRadius: 16,
padding: 14,
marginBottom: 20,
},
factLabel: {
fontSize: 12,
fontWeight: '700',
color: '#1C1C1E',
marginBottom: 4,
},
factText: {
fontSize: 13,
color: '#3A3A3C',
lineHeight: 18,
},
apiHeaderRow: {
flexDirection: 'row',
justifyContent: 'space-between',
alignItems: 'center',
},
apiCount: { fontSize: 13, color: '#8E8E93', marginBottom: 12 },
loaderBox: {
flexDirection: 'row',
alignItems: 'center',
justifyContent: 'center',
padding: 20,
backgroundColor: '#FFFFFF',
borderRadius: 16,
},
loaderText: { marginLeft: 10, color: '#8E8E93', fontSize: 13 },
errorBox: {
padding: 16,
backgroundColor: '#FFF2F2',
borderRadius: 16,
alignItems: 'center',
},
errorText: { color: '#FF3B30', fontSize: 13, marginBottom: 6 },
retryText: { color: '#D47FA6', fontWeight: '700', fontSize: 13 },
breedApiCard: {
flexDirection: 'row',
alignItems: 'center',
backgroundColor: '#FFFFFF',
borderRadius: 16,
padding: 12,
marginBottom: 10,
},
breedApiImg: {
width: 56,
height: 56,
borderRadius: 12,
marginRight: 12,
backgroundColor: '#E5E5EA',
},
breedApiInfo: { flex: 1, paddingRight: 8 },
breedApiName: { fontSize: 15, fontWeight: '700', color: '#1C1C1E' },
breedApiOrigin: { fontSize: 12, color: '#8E8E93', marginTop: 2 },
breedApiTemp: { fontSize: 12, color: '#636366', marginTop: 2 },
});