export const QUESTIONS: string[] = [
  // React
  'Что такое виртуальный DOM в React и зачем он нужен?',
  'Объясните разницу между state и props в React.',
  'Что такое хуки (hooks) и перечислите основные: useState, useEffect, useCallback, useMemo.',
  'Когда использовать useMemo и useCallback? Приведите примеры.',
  'Что такое ключ (key) в списках React и почему он важен?',
  'Объясните жизненный цикл компонента (mount, update, unmount).',
  'Что такое controlled и uncontrolled компоненты в формах?',
  'Как поднять состояние (lift state up)? Когда это нужно?',
  'Что такое контекст (Context API) и когда его использовать?',
  'Чем отличаются React.memo, useMemo и useCallback?',
  // JavaScript
  'Что такое замыкание (closure)? Приведите пример.',
  'Объясните разницу между let, const и var.',
  'Что такое event loop и как работает асинхронность в JS?',
  'Чем отличаются == и ===? Что такое приведение типов?',
  'Что такое промисы (Promise) и зачем нужны async/await?',
  'Объясните spread и rest операторы. Где они применяются?',
  'Что такое деструктуризация? Приведите примеры для объектов и массивов.',
  'Чем отличаются map, filter и reduce?',
  'Что такое hoisting и как он работает с var и let/const?',
  'Объясните понятие «иммутабельность» и зачем она нужна в React.',
  // HTML
  'Какие семантические теги HTML вы знаете и зачем они нужны?',
  'В чём разница между div и span? Когда что использовать?',
  'Как правильно подключать стили и скрипты в HTML?',
  'Что такое доступность (a11y) и зачем нужны атрибуты aria?',
  'Объясните разницу между GET и POST запросами с точки зрения формы.',
  // Next.js
  'Чем Next.js отличается от обычного React (CRA)?',
  'Что такое Server Components и Client Components в Next.js 13+?',
  'Объясните, как работает роутинг в App Router (файловая структура).',
  'Что такое SSG, SSR и ISR в Next.js?',
  'Как в Next.js реализовать динамические маршруты и генерацию страниц?',
  // Оптимизация
  'Какие способы оптимизации загрузки страницы вы знаете?',
  'Что такое code splitting и как его использовать в React/Next.js?',
  'Как оптимизировать изображения в веб-приложении?',
  'Что такое ленивая загрузка (lazy loading) компонентов?',
  'Как уменьшить размер бандла и время загрузки приложения?',
  // Node.js / Express
  'Что такое Node.js и чем он отличается от браузерного JavaScript?',
  'Объясните, что такое модули в Node.js (CommonJS и ES modules).',
  'Как в Express обработать GET и POST запросы?',
  'Что такое middleware в Express и как его писать?',
  'Как организовать маршруты в Express (роутеры)?',
  'Что такое поток (stream) в Node.js и зачем он нужен?',
  'Как в Node.js работать с файловой системой (fs)?',
  'Объясните разницу между require и import.',
  // Docker
  'Что такое Docker и зачем он нужен?',
  'Объясните разницу между образом (image) и контейнером (container).',
  'Что такое Dockerfile и какие инструкции в нём чаще всего используются?',
  'Что такое docker-compose и когда его использовать?',
  'Как пробросить порты и переменные окружения в контейнер?',
  'Что такое многоступенчатая сборка (multi-stage build) в Docker?',
  'Как в Express обработать ошибки (error-handling middleware) и вернуть корректный статус кода?',
];

export const TASKS: string[] = [
  'Напишите React-компонент с формой (имя, email). Используйте controlled inputs и локальный state.',
  'Реализуйте список задач (todo) на React: добавление, удаление, отметка выполнения.',
  'Создайте кастомный хук useLocalStorage(key, initialValue) для синхронизации state с localStorage.',
  'Напишите компонент с таймером (секунды), используя useEffect и очистку при размонтировании.',
  'Реализуйте модальное окно на React (открытие/закрытие по кнопке, закрытие по клику вне).',
  'Напишите функцию, которая с помощью fetch получает данные с API и возвращает Promise с массивом.',
  'Реализуйте debounce для поискового поля: запрос к API только после паузы 300 мс.',
  'Напишите утилиту, которая глубоко клонирует объект (без ссылок на вложенные объекты).',
  'Создайте HTML-страницу с семантической разметкой: header, main, article, aside, footer.',
  'Сделайте простую форму с валидацией (email, пароль не короче 6 символов) на чистом JS.',
  'Создайте страницу в Next.js с динамическим маршрутом [id] и отображением id на странице.',
  'Реализуйте страницу со статической генерацией (getStaticProps или generateStaticParams) для списка постов.',
  'Добавьте в Next.js страницу с метаданными (title, description) через metadata или Head.',
  'Напишите компонент списка с виртуализацией (отображать только видимые элементы) — опишите подход.',
  'Опишите, как подключить и использовать React.lazy и Suspense для ленивой загрузки маршрута.',
  'Создайте минимальный Express-сервер: один GET / и один GET /api/users, возвращающий JSON.',
  'Добавьте в Express middleware для логирования метода и URL каждого запроса.',
  'Реализуйте в Express обработку POST /api/items с телом JSON и сохранением в массив в памяти.',
  'Напишите в Node.js скрипт, который читает файл .json и выводит его содержимое в консоль.',
  'Создайте простой REST endpoint в Express: GET /api/tasks и POST /api/tasks с массивом в памяти.',
  'Напишите Dockerfile для Node.js приложения (Express): установка зависимостей, копирование кода, CMD.',
  'Создайте docker-compose.yml с одним сервисом (Node/Express), проброс порта 3000.',
  'Добавьте в docker-compose второй сервис (например, nginx) и настройте зависимость от первого.',
  'Опишите многоступенчатую сборку: этап сборки (npm run build) и этап запуска (только production зависимости).',
  'Напишите команды Docker: сборка образа, запуск контейнера с пробросом порта и переменной NODE_ENV=production.',
];

export const STORAGE_KEY = 'exam-ticket';
export const RESET_USED_KEY = 'exam-ticket-reset-used';

export type Ticket = {
  questionIds: [number, number];
  taskId: number;
  createdAt: number;
};

export function getRandomTicket(): Ticket {
  const q1 = Math.floor(Math.random() * QUESTIONS.length);
  let q2 = Math.floor(Math.random() * QUESTIONS.length);
  while (q2 === q1) q2 = Math.floor(Math.random() * QUESTIONS.length);
  const taskId = Math.floor(Math.random() * TASKS.length);
  return {
    questionIds: [q1, q2],
    taskId,
    createdAt: Date.now(),
  };
}

export function getTicketFromStorage(): Ticket | null {
  if (typeof window === 'undefined') return null;
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    return JSON.parse(raw) as Ticket;
  } catch {
    return null;
  }
}

export function saveTicketToStorage(ticket: Ticket): void {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(ticket));
  } catch {}
}

export function isResetUsed(): boolean {
  if (typeof window === 'undefined') return false;
  try {
    return localStorage.getItem(RESET_USED_KEY) === '1';
  } catch {
    return false;
  }
}

export function setResetUsed(): void {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(RESET_USED_KEY, '1');
  } catch {}
}
