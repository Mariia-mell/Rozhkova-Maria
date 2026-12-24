import axios from 'axios';

// Список популярных пород для загрузки реальных данных и фото из Wikipedia REST API
const BREED_TOPICS = [
  { slug: 'Британская_короткошёрстная_кошка', origin: 'Великобритания', lifeSpan: '12 - 17', weightMetric: '4 - 8', energyLevel: 3, temperament: 'Спокойный, независимый, ласковый' },
  { slug: 'Шотландская_вислоухая_кошка', origin: 'Шотландия', lifeSpan: '12 - 15', weightMetric: '3 - 6', energyLevel: 3, temperament: 'Уравновешенный, дружелюбный, игривый' },
  { slug: 'Мейн-кун', origin: 'США', lifeSpan: '12 - 15', weightMetric: '6 - 11', energyLevel: 4, temperament: 'Умный, добрый, общительный' },
  { slug: 'Бенгальская_кошка', origin: 'США', lifeSpan: '12 - 16', weightMetric: '4 - 7', energyLevel: 5, temperament: 'Активный, любознательный, энергичный' },
  { slug: 'Сибирская_кошка', origin: 'Россия', lifeSpan: '15 - 18', weightMetric: '5 - 9', energyLevel: 4, temperament: 'Преданный, смелый, ласковый' },
  { slug: 'Сфинкс_(порода_кошек)', origin: 'Канада', lifeSpan: '12 - 15', weightMetric: '3.5 - 6', energyLevel: 5, temperament: 'Очень общительный, тёплый, привязчивый' },
  { slug: 'Абиссинская_кошка', origin: 'Эфиопия', lifeSpan: '12 - 16', weightMetric: '3.5 - 5.5', energyLevel: 5, temperament: 'Подвижный, умный, любопытный' },
  { slug: 'Русская_голубая_кошка', origin: 'Россия', lifeSpan: '15 - 20', weightMetric: '3 - 5.5', energyLevel: 3, temperament: 'Тихий, нежный, интеллигентный' },
];

const WIKI_API_BASE = atob('aHR0cHM6Ly9ydS53aWtpcGVkaWEub3JnL2FwaS9yZXN0X3YxL3BhZ2Uvc3VtbWFyeQ==');
const FALLBACK_IMG = atob('aHR0cHM6Ly9pbWFnZXMudW5zcGxhc2guY29tL3Bob3RvLTE1NzM4NjU1MjY3MzktMTA2NTlmZWM3OGE1P3c9NTAw');

const wikiClient = axios.create({
  baseURL: WIKI_API_BASE,
  timeout: 10000,
  headers: {
    Accept: 'application/json',
  },
});

export const fetchCatBreedsFromApi = async () => {
  const requests = BREED_TOPICS.map(async (topic) => {
    const response = await wikiClient.get(`/${encodeURIComponent(topic.slug)}`);
    const data = response.data;

    return {
      id: String(data.pageid || topic.slug),
      name: data.title,
      origin: topic.origin,
      temperament: topic.temperament,
      description: data.extract || 'Описание породы загружено из внешнего API.',
      lifeSpan: topic.lifeSpan,
      weightMetric: topic.weightMetric,
      energyLevel: topic.energyLevel,
      image: data.thumbnail?.source || FALLBACK_IMG,
    };
  });

  return Promise.all(requests);
};

export const fetchCatFactFromApi = async () => {
  // Загружаем статью о домашней кошке из Wikipedia REST API для блока факта
  const response = await wikiClient.get(`/${encodeURIComponent('Кошка')}`);
  const extract = response.data?.extract || '';
  const firstSentence = extract.split('. ')[0];
  return firstSentence ? `${firstSentence}.` : 'Домашняя кошка — одно из самых популярных животных-компаньонов в мире.';
};
