// Данные, которые не зависят от языка: картинки, реакции, время.

/** Экраны приложения. Имена как в приложении: /home-land/shots/{name}-{day|night}.webp */
export const shots = ['courses', 'audio', 'home', 'deep', 'analysis', 'diagnostics'] as const;
export type ShotName = (typeof shots)[number];

/** Слайд, с которого начинается галерея: главный экран Анны. */
export const START_SHOT = shots.indexOf('home');

export const books = ['book-1', 'book-2', 'book-3', 'book-4', 'book-5', 'book-6', 'book-7'];
export const tv = ['tv-1', 'tv-2', 'tv-3', 'tv-4', 'tv-5', 'tv-6', 'tv-7', 'tv-8'];
export const diplomas = ['diploma-1', 'diploma-2', 'diploma-3', 'diploma-4', 'diploma-5', 'diploma-6', 'diploma-7', 'diploma-8'];
export const storyAvatars = ['story-1', 'story-2', 'story-3'];

/** Реакции и время для отзывов-сообщений, в том же порядке, что reviews.chat в i18n. */
export const chatMeta: { reactions?: [string, number][]; time?: string }[] = [
  { reactions: [['🔥', 9], ['👍', 3]], time: '20:38' }, // Екатерина
  { reactions: [['❤️', 6]], time: '10:56' }, // Анна
  {}, // Gala
  { reactions: [['❤️', 6], ['👍', 4]], time: '18:28' }, // Анастасия
  { reactions: [['👍', 3], ['🔥', 3]], time: '17:39' }, // Мария
  { reactions: [['❤️', 14], ['🙏', 2]] }, // Елена
  { reactions: [['❤️', 2], ['🔥', 2]], time: '11:16' }, // Юлия
  {}, // Ксения
  { reactions: [['❤️', 7], ['🙏', 2]], time: '13:13' }, // Олеся
];
