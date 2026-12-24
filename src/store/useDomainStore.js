import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { INITIAL_PET_RECORDS } from '../data/mockData';
import { fetchCatBreedsFromApi, fetchCatFactFromApi } from '../api/petApi';
import { supabase } from '../api/supabaseClient';

// Преобразование строки из БД Supabase в формат карточки приложения
const mapDbRowToRecord = (row) => ({
  id: row.id,
  title: row.title,
  petName: row.pet_name || 'Газява',
  species: row.species || 'Кот',
  breed: row.breed || 'Британская короткошёрстная',
  age: '3 года',
  weight: '4,8 кг',
  status: row.status || 'pending',
  priority: row.priority || 'medium',
  date: row.date || new Date().toISOString().slice(0, 10),
  time: row.time || '12:00',
  notes: row.notes || '',
  contacts: {
    clinicName: row.clinic_name || 'ВетЦентр «Белый Клык»',
    doctorName: 'Дежурный врач',
    phone: '+7 (495) 927-00-77',
  },
  location: {
    address: row.address || 'г. Москва, ул. Красная Пресня, д. 6',
    city: 'Москва',
  },
  photos: ['https://unsplash.com'],
});

export const useDomainStore = create(
  persist(
    (set, get) => ({
      records: INITIAL_PET_RECORDS,
      isLoading: false,
      error: null,

      // Данные из внешнего API (Wikipedia REST API)
      apiBreeds: [],
      dailyFact: '',
      apiLoading: false,
      apiError: null,

      loadExternalPetData: async () => {
        set({ apiLoading: true, apiError: null });
        try {
          const [breedsResult, factResult] = await Promise.allSettled([
            fetchCatBreedsFromApi(),
            fetchCatFactFromApi(),
          ]);

          if (breedsResult.status === 'fulfilled') {
            set({
              apiBreeds: breedsResult.value,
              dailyFact:
                factResult.status === 'fulfilled'
                  ? factResult.value
                  : 'Кошки проводят во сне около 70% своей жизни.',
              apiLoading: false,
            });
          } else {
            set({
              apiError: 'Не удалось загрузить справочник пород.',
              apiLoading: false,
            });
          }
        } catch (err) {
          set({ apiError: 'Ошибка загрузки внешнего API', apiLoading: false });
        }
      },

      // 1. READ: Получение записей из облачной БД Supabase
      fetchRecords: async () => {
        set({ isLoading: true, error: null });
        try {
          const { data, error } = await supabase
            .from('pet_records')
            .select('*')
            .order('created_at', { ascending: false });

          if (error) throw error;

          if (data && data.length > 0) {
            set({
              records: data.map(mapDbRowToRecord),
              isLoading: false,
            });
          } else {
            // Если база в Supabase пока пустая — загружаем первые 5 стартовых записей в БД
            const seedRows = INITIAL_PET_RECORDS.slice(0, 5).map((item) => ({
              title: item.title,
              pet_name: item.petName,
              species: item.species,
              breed: item.breed,
              status: item.status,
              priority: item.priority,
              date: item.date,
              time: item.time,
              notes: item.notes,
              clinic_name: item.contacts?.clinicName,
              address: item.location?.address,
            }));

            const { data: insertedData, error: insertError } = await supabase
              .from('pet_records')
              .insert(seedRows)
              .select();

            if (!insertError && insertedData) {
              set({
                records: insertedData.map(mapDbRowToRecord),
                isLoading: false,
              });
            } else {
              set({ isLoading: false });
            }
          }
        } catch (err) {
          console.log('Supabase fetch error:', err.message);
          set({ error: err.message, isLoading: false });
        }
      },

      // 2. CREATE: Добавление новой записи в Supabase
      addRecord: async (newRecordData) => {
        set({ isLoading: true, error: null });
        try {
          const { data: userData } = await supabase.auth.getUser();

          const payload = {
            user_id: userData?.user?.id || null,
            title: newRecordData.title || 'Новая запись по уходу',
            pet_name: newRecordData.petName || 'Газява',
            species: newRecordData.species || 'Кот',
            breed: newRecordData.breed || 'Британская короткошёрстная',
            status: newRecordData.status || 'pending',
            priority: newRecordData.priority || 'medium',
            date: newRecordData.date || new Date().toISOString().slice(0, 10),
            time: newRecordData.time || '12:00',
            notes: newRecordData.notes || '',
            clinic_name: 'ВетЦентр «Белый Клык»',
            address: 'г. Москва, ул. Красная Пресня, д. 6',
          };

          const { data, error } = await supabase
            .from('pet_records')
            .insert([payload])
            .select()
            .single();

          if (error) throw error;

          const created = mapDbRowToRecord(data);
          set((state) => ({
            records: [created, ...state.records],
            isLoading: false,
          }));

          return created;
        } catch (err) {
          console.log('Supabase insert error:', err.message);
          set({ error: err.message, isLoading: false });
        }
      },

      // 3. UPDATE: Обновление статуса или полей в Supabase
      updateRecord: async (id, updatedFields) => {
        set({ isLoading: true, error: null });
        try {
          const dbUpdates = {};
          if (updatedFields.status !== undefined) dbUpdates.status = updatedFields.status;
          if (updatedFields.title !== undefined) dbUpdates.title = updatedFields.title;
          if (updatedFields.notes !== undefined) dbUpdates.notes = updatedFields.notes;

          const { error } = await supabase
            .from('pet_records')
            .update(dbUpdates)
            .eq('id', id);

          if (error) throw error;

          set((state) => ({
            records: state.records.map((item) =>
              item.id === id ? { ...item, ...updatedFields } : item
            ),
            isLoading: false,
          }));
        } catch (err) {
          console.log('Supabase update error:', err.message);
          set({ error: err.message, isLoading: false });
        }
      },

      // 4. DELETE: Удаление записи из Supabase
      deleteRecord: async (id) => {
        set({ isLoading: true, error: null });
        try {
          const { error } = await supabase
            .from('pet_records')
            .delete()
            .eq('id', id);

          if (error) throw error;

          set((state) => ({
            records: state.records.filter((item) => item.id !== id),
            isLoading: false,
          }));
        } catch (err) {
          console.log('Supabase delete error:', err.message);
          set({ error: err.message, isLoading: false });
        }
      },

      resetToInitial: () => set({ records: INITIAL_PET_RECORDS, error: null }),
    }),
    {
      name: 'pet-care-domain-storage',
      storage: createJSONStorage(() => AsyncStorage),
      partialize: (state) => ({ records: state.records }),
    }
  )
);
