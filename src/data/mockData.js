const PETS_TEMPLATES = [
  { name: 'Барсик', species: 'Кот', breed: 'Шотландский вислоухий', age: '3 года', weight: '5.2 кг', photo: 'https://unsplash.com' },
  { name: 'Рекс', species: 'Собака', breed: 'Немецкая овчарка', age: '4 года', weight: '32 кг', photo: 'https://unsplash.com' },
  { name: 'Луна', species: 'Кошка', breed: 'Мейн-кун', age: '2 года', weight: '6.4 кг', photo: 'https://unsplash.com' },
  { name: 'Чарли', species: 'Собака', breed: 'Золотистый ретривер', age: '5 лет', weight: '29 кг', photo: 'https://unsplash.com' },
  { name: 'Симба', species: 'Кот', breed: 'Бенгальский', age: '1.5 года', weight: '4.8 кг', photo: 'https://unsplash.com' },
  { name: 'Белла', species: 'Собака', breed: 'Корги Пемброк', age: '2 года', weight: '11.5 кг', photo: 'https://unsplash.com' },
  { name: 'Оскар', species: 'Кот', breed: 'Британский короткошёрстный', age: '6 лет', weight: '6.1 кг', photo: 'https://unsplash.com' },
];

const CLINICS = [
  {
    clinicName: 'ВетЦентр «Белый Клык»',
    vetName: 'Др. Соколова Елена Викторовна',
    phone: '+7 (495) 927-00-77',
    email: 'info@bkvet-mock.ru',
    address: 'г. Москва, ул. Красная Пресня, д. 6, стр. 2',
    coordinates: { latitude: 55.7623, longitude: 37.5714 },
  },
  {
    clinicName: 'Клиника «ЗооДоктор»',
    vetName: 'Др. Ковалёв Артём Сергеевич',
    phone: '+7 (495) 120-44-88',
    email: 'care@zoodoctor-mock.ru',
    address: 'г. Москва, Ленинский проспект, д. 78А',
    coordinates: { latitude: 55.6821, longitude: 37.5325 },
  },
  {
    clinicName: 'Ветгоспиталь «Айболит Плюс»',
    vetName: 'Др. Морозов Дмитрий Игоревич',
    phone: '+7 (495) 640-19-20',
    email: 'reception@aibolit-mock.ru',
    address: 'г. Москва, ул. Братеевская, д. 16, корп. 1',
    coordinates: { latitude: 55.6328, longitude: 37.7562 },
  },
  {
    clinicName: 'Ветклиника «Лапки и Хвост»',
    vetName: 'Др. Лебедева Мария Андреевна',
    phone: '+7 (499) 390-11-52',
    email: 'help@lapki-mock.ru',
    address: 'г. Москва, Проспект Мира, д. 112',
    coordinates: { latitude: 55.8045, longitude: 37.6381 },
  },
  {
    clinicName: 'Центр здоровья животных «ВетМир»',
    vetName: 'Др. Новиков Павел Олегович',
    phone: '+7 (495) 778-90-15',
    email: 'contact@vetmir-mock.ru',
    address: 'г. Москва, ул. Профсоюзная, д. 45',
    coordinates: { latitude: 55.6712, longitude: 37.5548 },
  },
];

const PROCEDURES = [
  { title: 'Ежегодная комплексная вакцинация', category: 'health', feedingNote: 'Корм: Royal Canin Adult, 2 раза в день по 85 г' },
  { title: 'Плановый осмотр и УЗИ брюшной полости', category: 'health', feedingNote: 'Диетический паштет Gastro Intestinal, 3 раза в день' },
  { title: 'Профессиональная чистка зубов', category: 'health', feedingNote: 'Мягкий влажный корм первые 3 дня после процедуры' },
  { title: 'Обработка от клещей и гельминтов', category: 'calendar', feedingNote: 'Обычный рацион: сухой корм Holistic, 120 г/сутки' },
  { title: 'Контроль веса и подбор гипоаллергенного корма', category: 'feeding', feedingNote: 'Гипоаллергенный корм с ягнёнком, строго по граммовке' },
  { title: 'Сдача общего и биохимического анализа крови', category: 'health', feedingNote: 'Голодная диета за 8 часов до визита, вода без ограничений' },
  { title: 'Чипирование и оформление ветпаспорта', category: 'calendar', feedingNote: 'Стандартный рацион + витамины для шерсти утром' },
];

const STATUSES = ['active', 'pending', 'completed', 'urgent'];
const PRIORITIES = ['low', 'medium', 'high'];

export const INITIAL_PET_RECORDS = Array.from({ length: 35 }, (_, index) => {
  const idNum = index + 1;
  const pet = PETS_TEMPLATES[index % PETS_TEMPLATES.length];
  const clinic = CLINICS[index % CLINICS.length];
  const proc = PROCEDURES[index % PROCEDURES.length];
  const status = STATUSES[index % STATUSES.length];
  const priority = PRIORITIES[index % PRIORITIES.length];

  const day = String((index % 28) + 1).padStart(2, '0');
  const dateStr = `2026-12-${day}`;

  return {
    id: `record-${idNum}`,
    title: `${pet.name}: ${proc.title}`,
    petName: pet.name,
    species: pet.species,
    breed: pet.breed,
    age: pet.age,
    weight: pet.weight,
    category: proc.category,
    status, // 'active' | 'pending' | 'completed' | 'urgent'
    priority, // 'low' | 'medium' | 'high'
    date: dateStr,
    time: `${String(9 + (index % 10)).padStart(2, '0')}:30`,
    feedingPlan: proc.feedingNote,
    notes: `Запись №${idNum}. Питомец чувствует себя хорошо, необходимо взять с собой ветеринарный паспорт.`,
    price: 1500 + (index % 8) * 500,

    // Вложенная сущность 1: Контакты клиники / врача
    contacts: {
      clinicName: clinic.clinicName,
      doctorName: clinic.vetName,
      phone: clinic.phone,
      email: clinic.email,
    },

    // Вложенная сущность 2: Адрес и географические координаты
    location: {
      address: clinic.address,
      city: 'Москва',
      coordinates: {
        latitude: Number((clinic.coordinates.latitude + (index * 0.0012)).toFixed(6)),
        longitude: Number((clinic.coordinates.longitude + (index * 0.0015)).toFixed(6)),
      },
    },

    // Вложенная сущность 3: История изменений статусов
    statusHistory: [
      {
        status: 'pending',
        changedAt: `2026-12-${String(Math.max(1, (index % 28))).padStart(2, '0')} 10:00`,
        comment: 'Запись создана в приложении',
      },
      ...(status !== 'pending'
        ? [
            {
              status,
              changedAt: `${dateStr} 09:00`,
              comment:
                status === 'completed'
                  ? 'Процедура успешно выполнена врачом'
                  : status === 'urgent'
                  ? 'Повышен приоритет по рекомендации врача'
                  : 'Подтверждено администратором клиники',
            },
          ]
        : []),
    ],

    // Вложенная сущность 4: Фотографии
    photos: [
      pet.photo,
      'https://unsplash.com',
    ],
  };
});
