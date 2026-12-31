// Тексты лендинга. Взяты из текущего лендинга NeuroLocus (/neiro_kroytor):
// ключи в комментариях — это ключи их словаря, чтобы при встраивании
// можно было заменить строки на t('key') из приложения.

export type Lang = 'ru' | 'en';

const ru = {
  brand: { name: 'NeuroLocus', by: 'by Alexey Kroytor' },
  header: { start: 'Начать', themeLight: 'Светлая тема', themeDark: 'Тёмная тема' },
  hero: {
    title: 'Накрыло?', // auth_land_title
    titleAccent: 'Отпустит за вечер.', // auth_land_title_accent
    subtitle:
      'Приложение поможет найти причину и проработать её за 15 минут.', // homeb_subtitle
    quote: '«Я 15 лет работаю с людьми лично. Теперь мой метод доступен вам 24/7»', // homeb_author_quote
    quoteCaption: 'Алексей Кройтор, автор метода', // homeb_author_caption
    start: 'Начать',
    trust: ['3 дня бесплатно', 'Без карты', 'Конфиденциально'],
  },
  rating: { value: '4,94', caption: '311 оценок в приложении' }, // proof_reviews
  app: {
    title: 'Всё для внутренней работы\nв одном приложении', // home_shot_0_top + plaque
    prev: 'Назад',
    next: 'Дальше',
    slide: 'Слайд',
    // Порядок соответствует shots в data.ts
    shots: [
      { top: 'Полезные курсы', sub: 'на каждый день' }, // home_shot_6
      { top: 'Персональная аудиопрактика', sub: 'для нужного состояния' }, // home_shot_3
      { top: 'Всё для внутренней работы', sub: 'в одном приложении' }, // home_shot_0
      { top: 'Глубинная проработка', sub: 'по авторской методологии' }, // home_shot_1
      { top: 'Подробный экспертный', sub: 'анализ вашей ситуации' }, // home_shot_2
      { top: 'Глубинная диагностика', sub: 'истинных причин тревоги' }, // home_shot_4
    ],
  },
  benefits: {
    title: 'Как на личной сессии. Только 24/7', // homeb_benefits_title
    items: [
      'Любой запрос: деньги, отношения, самооценка, тревога',
      'Выговоритесь в любое время, даже ночью',
      'Общайтесь голосом или текстом. Конфиденциально',
      'Поймёте, что с вами происходит и что делать дальше',
      'Найдёте глубинную причину того, что долго не отпускает',
      'Индивидуальная проработка вашего запроса за 15 минут',
      'Голос Алексея Кройтора ведёт вас, как на живой сессии',
      'Методология опытного психолога, а не советы ИИ-чата',
    ], // homeb_benefit_1..8
  },
  reviews: {
    title: '«Как на сессию сходила\nк Алексею Кройтору»', // nk_chat_title
    chat: [
      { name: 'Екатерина', text: 'Это восторг, я сейчас себя проработала и плакала и смеялась. Как на сессию сходила к Алексею Кройтору 😁 У меня нет слов, как это получилось классно.' },
      { name: 'Анна', text: 'Это просто восторг!!! Проработала очень тяжёлое состояние после вчерашней ссоры с мужем, вскрылось много слоёв. С приложением работать легко и комфортно 🥰' },
      { name: 'Gala', text: 'Очень помогает в моменте, не надо кого-то искать для помощи. Проработала себя, и полегчало… очень полегчало 🙏' },
      { name: 'Анастасия, психолог', text: 'Есть ощущение поддержки, несмотря на то что это не человек. Вопросы хорошо задает, отзеркаливание супер! Для самопроработки отлично!' },
      { name: 'Мария', text: 'Класс, прошла проработку. Бот уловил важные моменты, и это потом звучало в самой проработке 🤍' },
      { name: 'Елена', text: 'Прошла проработку в приложении. Это космос! Проработка удалась. Спасибо Алексей и вся команда!' },
      { name: 'Юлия', text: 'Было у меня желание, чтобы Алексей Кройтор мне сессию провел. И вот сбылось, однако 😁' },
      { name: 'Ксения', text: 'Приложение шикарное 🔥 Уже проверено в моменте, когда накрывают эмоции, моментально становится легче! А порефлексировать перед сном вообще милое дело 😆 Дневником пользуюсь, очень удобно.' },
      { name: 'Олеся', text: 'Это восторг. Проработка шикарная. Благодарю, Алексей, за такое приложение, для работы с собой отличное изобретение 🙏' },
    ], // nk_chat_N
    storiesTitle: 'Истории: что изменилось через месяц', // nk_stories_title
    storiesNote: 'Публичные отзывы в Telegram-канале NeuroLocus', // nk_stories_note
    source: 'отзыв в Telegram',
    more: 'Читать полностью',
    less: 'Свернуть',
    stories: [
      {
        name: 'Ксения',
        quote: 'Всё в голове стало ясно и понятно, ушла тревога за будущее.',
        text: 'До использования приложения NeuroLocus я была в депрессивном состоянии из-за проблем в личной жизни и общем жертвенном состоянии. Я сходила на прием к психотерапевту, который мне озвучил, что кроме антидепрессантов тебе ничего не поможет. Но я так не хотела их принимать, и пока я думала и договаривалась с собой, появилось приложение Алексея Кройтора. Сначала я начала активно делать практики с медитациями, а потом открыла для себя функцию рефлексии в дневнике, в нем я получала развернутый ответ о моем состоянии и конкретные шаги, что мне нужно делать. После месяца активной работы с приложением, я пользовалась им почти каждый день, у меня даже мысли не было о приеме антидепрессантов. Все в голове стало ясно и понятно, ушла тревога за будущее, вернулась в свой позитивный настрой с пониманием, что я в любом случае справлюсь с любой ситуацией.\nМне понравилось, что я могу в любой сложный момент зайти в приложение и проговорить голосом о своем состоянии, уже от этого становится легче. Но когда я получала разбор в дневнике, будто я сходила на консультацию к психологу, а потом еще закрепляла это медитацией, моему восторгу не было предела. И мое состояние изменилось из унылого в счастливое 😍.\nЯ уже посоветовала это приложение всем подругам 😃.\nСпасибо большое за такую шикарную возможность иметь личного психолога 24/7 🙏👍',
      },
      {
        name: 'Наталия',
        quote: 'Не нужно договариваться, ждать, а прямо в моменте идти и работать с состоянием.',
        text: 'Добрый день.\n\nПриложением я начала пользоваться сразу, как только о нем рассказали.\n\nУ меня был затык с тем, чтобы возобновить ведение ТГ канала, начать активно вести сессии, привлекать клиентов в работу.\nИ это приложение, как раз вовремя появилось. На запрос всегда приходит решение. 😉\nЯ пошла прорабатывать все, что всплывало в моменте, когда нужно было проявляться.\nЭто очень удобно, потому что не нужно договариваться, ждать, а прямо в моменте идти и работать с состоянием.\nИИ ассистент меня прекрасно понимал и взаимодействовал со мной так, как мне было комфортно.\n\nСейчас я веду ТГ, все получается легко и понятно. Пришло нужное обучение, с помощью которого я нашла то, с чем мне нравится работать и есть нужная информация.\nЯ веду сессии и мне нравится сейчас мое состояние в процессе сессии с клиентом.\n\nСпасибо большое за данный продукт. Рассказываю о нем знакомым по возможности. 🙏',
      },
      {
        name: 'Светлана',
        quote: 'Больше не имеет значения оценка других людей. Здесь можно открыться полностью.',
        text: 'Работа с нейролокусом.\nКак было на самом деле.\n1. Что было до: казалось, что меня "не ценят по достоинству" и на работе и в других сферах.\n2. проработала связку: слабая - решительная.\n3. что изменилось после: по большому счету, больше не имеет значения оценка других людей. Слушаю ее только с целью определить дальнейшие "зоны роста" и "направления движения", как я их вижу. После проработки оставалось ещё 15 процентов и новая связка: безнадёжная - уверенная. Я не прошла эту проработку тогда. Вернулась через несколько недель.\nПрослушала - и не зацепило ничего. Переслушала первую проработку и тоже больше ничего не цепляло. Все ощущения за это время устроились в мою повседневность естественным образом.\n4. Мне понравилось, как бот уточнял запрос и конкретизировал мои чувства.\n5. рекомендую знакомым, желающим работать над собой, но не желающим открывать состояние другому человеку до конца. Здесь можно открыться полностью.\nМне понравилась работа с этим ботом и результативность этой работы.',
      },
    ], // home_review_N_name / _quote / _text
  },
  method: {
    title: 'На чём основан процесс', // home_method_title
    eyebrow: 'Автор метода', // home_method_eyebrow
    name: 'Алексей Кройтор',
    stats: [
      { value: '3 000+', label: 'личных сессий' },
      { value: '15', label: 'лет практики' },
      { value: '10 000+', label: 'выпускников' },
    ],
    phone: 'Теперь его метод – у вас в телефоне.', // homeb_method_phone
    blocks: [
      { title: 'Кто такой Алексей Кройтор', text: 'Психолог, гипнолог. Автор 7 книг и методик развития личности. ТВ-эксперт. Ведёт личные консультации и обучающие семинары с 2011 года.' },
      { title: 'Методика простыми словами', text: 'Без многолетних походов к психологу и пересказа всего детства. Метод Кройтора переобучает бессознательное, чтобы вы могли почувствовать себя лучше уже здесь и сейчас.' },
      { title: 'Авторское приложение', text: 'В приложении собраны лучшие методики Алексея для самостоятельного применения. Они помогают разобраться в конкретной ситуации здесь и сейчас – без записи и ожидания.' },
    ],
    registration: 'Авторская методика',
    certificateLabel: 'Свидетельство РЦИС',
    certificate: 'Зарегистрирована в Российском центре оборота прав на результаты творческой деятельности (РЦИС)',
    books: 'Книги Алексея',
    tv: 'Эфиры на ТВ', // nk_tv_title
    diplomas: 'Дипломы и сертификаты', // nk_diplomas_title
    tvItems: [
      { channel: 'Москва 24', show: 'О феномене Кашпировского' },
      { channel: 'Первый канал', show: 'Программа «Мужское и женское»' },
      { channel: 'Россия 1', show: 'Программа «Вести»' },
      { channel: 'Москва 24', show: 'О феномене Аллана Чумака' },
      { channel: 'Пятый канал', show: '«Светская хроника»: Катя Лель' },
      { channel: 'РЕН ТВ', show: 'Программа «Тайны Чапман»' },
      { channel: 'РЕН ТВ', show: '«Тайная комната»: семья Байден' },
      { channel: 'РЕН ТВ', show: 'Программа «Главные тайны мира»' },
    ], // nk_tv_1..8
    bookAlt: 'Книга Алексея Кройтора, {n} из {total}',
    docAlt: 'Диплом или сертификат, {n} из {total}',
    close: 'Закрыть',
  },
  final: {
    title: 'С каким вопросом\nвы хотели бы\nразобраться сейчас?', // home_final_title
    subtitle:
      'Необязательно сразу находить точные слова. Начните с того, что происходит, и обозначьте, что вам хотелось бы изменить.', // home_final_subtitle
    yandex: 'Войти через Яндекс',
    or: 'или',
    email: 'Ваш email',
    start: 'Начать',
    stepsTitle: 'Что будет после нажатия', // home_final_steps_title
    steps: ['Откроется приложение', 'NeuroLocus уточнит ваше состояние', 'Создаст персональную практику'],
  },
  footer: {
    disclaimer:
      'NeuroLocus не является медицинской услугой и не предназначен для диагностики и лечения психических расстройств. Если вам сейчас по-настоящему плохо, обратитесь в службу экстренной помощи вашей страны.', // auth_land_disclaimer
    company: 'ИП Кройтор Алексей Игоревич',
    ids: 'ИНН 773670257699, ОГРНИП 319774600087974',
    contacts: 'Контакты',
    email: 'support@neurolocus.ru',
    docs: [
      { label: 'Политика обработки персональных данных', href: '/legal/privacy' },
      { label: 'Согласие на обработку персональных данных', href: '/legal/pd-consent' },
      { label: 'Оферта', href: '/legal/offer' },
      { label: 'Согласие на рекламную рассылку', href: '/legal/mailing' },
      { label: 'Согласие на обработку файлов cookies', href: '/legal/cookies' },
    ],
  },
};

export type Dict = typeof ru;

const en: Dict = {
  brand: { name: 'NeuroLocus', by: 'by Alexey Kroytor' },
  header: { start: 'Get started', themeLight: 'Light theme', themeDark: 'Dark theme' },
  hero: {
    title: 'Overwhelmed?',
    titleAccent: 'It lets go by tonight.',
    subtitle:
      'The app helps you find the cause and work through it in 15 minutes.',
    quote: '“I have worked with people in person for 15 years. Now my method is with you 24/7”',
    quoteCaption: 'Alexey Kroytor, author of the method',
    start: 'Get started',
    trust: ['3 days free', 'No card', 'Confidential'],
  },
  rating: { value: '4.94', caption: '311 ratings in the app' },
  app: {
    title: 'Everything for inner work\nin one app',
    prev: 'Previous',
    next: 'Next',
    slide: 'Slide',
    shots: [
      { top: 'Useful courses', sub: 'for every day' },
      { top: 'A personal audio practice', sub: 'for the state you need' },
      { top: 'Everything for inner work', sub: 'in one app' },
      { top: 'Deep practice', sub: 'on an original method' },
      { top: 'A detailed expert', sub: 'analysis of your situation' },
      { top: 'Deep diagnostics', sub: 'of the true causes of anxiety' },
    ],
  },
  benefits: {
    title: 'Like a private session. Only 24/7',
    items: [
      'Any topic: money, relationships, self-esteem or anxiety',
      'Talk things through anytime, even at night',
      'Speak or type. Your conversation stays private',
      'Understand what’s happening and what to do next',
      'Find the root cause of what’s been weighing on you',
      'A personal 15-minute practice focused on your concern',
      'Alexey Kroytor’s voice guides you just like in a live session',
      'An experienced psychologist’s method, not AI chatbot advice',
    ],
  },
  reviews: {
    title: '“Like I went to a session\nwith Alexey Kroytor”',
    chat: [
      { name: 'Ekaterina', text: 'This is delight, I just worked through myself and cried and laughed. Like I went to a session with Alexey Kroytor 😁 I have no words for how great it turned out.' },
      { name: 'Anna', text: "Pure delight!!! I worked through a very heavy state after yesterday's fight with my husband, many layers opened up. Working with the app is easy and comfortable 🥰" },
      { name: 'Gala', text: 'It really helps in the moment, no need to look for someone to help. Worked through myself and felt better… so much better 🙏' },
      { name: 'Anastasia, psychologist', text: 'There is a feeling of support even though it is not a person. It asks good questions, the mirroring is great! Excellent for working on yourself!' },
      { name: 'Maria', text: 'Great, did the practice. The bot caught the important points, and then they came up in the practice itself 🤍' },
      { name: 'Elena', text: "Did a practice in the app. It's out of this world! The practice worked. Thank you Alexey and the whole team!" },
      { name: 'Yulia', text: 'I wished Alexey Kroytor would run a session for me. And it came true, after all 😁' },
      { name: 'Ksenia', text: 'The app is gorgeous 🔥 Already tested in a moment when emotions overwhelm, it instantly gets easier! And reflecting before bed is just lovely 😆 I use the diary, very handy.' },
      { name: 'Olesya', text: 'Pure delight. The practice is gorgeous. Thank you, Alexey, for such an app, a great invention for working on yourself 🙏' },
    ],
    storiesTitle: 'Stories: what changed a month later',
    storiesNote: 'Public reviews in the NeuroLocus Telegram channel',
    source: 'review on Telegram',
    more: 'Read in full',
    less: 'Show less',
    stories: [
      {
        name: 'Ksenia',
        quote: 'Everything in my head became clear, and the anxiety about the future went away.',
        text: "Before using the NeuroLocus app I was in a depressed state because of problems in my personal life and a general sense of being a victim. I went to a psychotherapist, who told me that nothing but antidepressants would help me. But I really didn't want to take them, and while I was thinking it over and negotiating with myself, Alexey Kroytor's app appeared. At first I actively did the practices with meditations, and then I discovered the reflection feature in the diary, where I got a detailed answer about my state and concrete steps for what to do. After a month of active work with the app — I used it almost every day — I didn't even think about taking antidepressants. Everything in my head became clear, the anxiety about the future went away, and I got my positive mood back, knowing that I will cope with any situation anyway.\nI liked that at any hard moment I can open the app and talk about my state out loud, and that alone makes it easier. But when I got a breakdown in the diary, as if I had been to a session with a psychologist, and then reinforced it with a meditation, my delight knew no bounds. And my state changed from gloomy to happy 😍.\nI have already recommended the app to all my friends 😃.\nThank you so much for this wonderful chance to have a personal psychologist 24/7 🙏👍",
      },
      {
        name: 'Natalia',
        quote: 'No need to book or wait: you work with your state right in the moment.',
        text: "Good afternoon.\n\nI started using the app as soon as I heard about it.\n\nI was stuck: I couldn't get back to running my Telegram channel, actively hold sessions and bring in clients.\nAnd this app came along just in time. Every request gets a solution. 😉\nI went and worked through everything that came up whenever I needed to put myself out there.\nIt's very convenient, because you don't need to book or wait: you work with your state right in the moment.\nThe AI assistant understood me perfectly and talked with me in a way that felt comfortable.\n\nNow I run my channel, and it all goes easily and clearly. The right training came along, and with it I found what I like working with and the information I need.\nI hold sessions, and I like my state during a session with a client.\n\nThank you so much for this product. I tell people I know about it whenever I can. 🙏",
      },
      {
        name: 'Svetlana',
        quote: "Other people's opinions no longer matter. Here you can open up completely.",
        text: 'Working with NeuroLocus.\nHow it really went.\n1. Before: it seemed that I was "not valued as I deserve", at work and elsewhere.\n2. I worked through the pair: weak – decisive.\n3. What changed after: by and large, other people\'s opinions no longer matter. I listen to them only to find my next "growth areas" and "directions" as I see them. After the practice 15 percent was left, and a new pair: hopeless – confident. I didn\'t do that practice then. I came back a few weeks later.\nI listened, and nothing caught. I listened to the first practice again, and nothing caught there either. All those feelings had settled into my everyday life on their own.\n4. I liked how the bot clarified my request and pinned down my feelings.\n5. I recommend it to people who want to work on themselves but don\'t want to open up fully to another person. Here you can open up completely.\nI liked working with this bot and how well it worked.',
      },
    ],
  },
  method: {
    title: 'What the process is built on',
    eyebrow: 'Author of the method',
    name: 'Alexey Kroytor',
    stats: [
      { value: '3,000+', label: 'one-to-one sessions' },
      { value: '15', label: 'years of practice' },
      { value: '10,000+', label: 'graduates' },
    ],
    phone: 'Now his method is on your phone.',
    blocks: [
      { title: 'Who Alexey Kroytor is', text: 'Psychologist and hypnotherapist. Author of 7 books and of methods for personal growth. TV expert. Has run private consultations and training seminars since 2011.' },
      { title: 'The method in plain words', text: 'No years of therapy and no retelling your whole childhood. The Kroytor method retrains the unconscious so you can feel better right here and now.' },
      { title: "The author's app", text: "The app gathers Alexey's best methods for using on your own. They help you sort out a specific situation here and now, with no booking and no waiting." },
    ],
    registration: 'Author’s method',
    certificateLabel: 'RCIS certificate',
    certificate: 'Registered with the Russian Center for the Circulation of Rights to Creative Works (RCIS)',
    books: "Alexey's books",
    tv: 'On TV',
    diplomas: 'Diplomas and certificates',
    tvItems: [
      { channel: 'Moscow 24', show: 'On the Kashpirovsky phenomenon' },
      { channel: 'Channel One', show: '“Male and Female”' },
      { channel: 'Russia 1', show: '“Vesti”' },
      { channel: 'Moscow 24', show: 'On the Allan Chumak phenomenon' },
      { channel: 'Channel Five', show: '“Society Chronicle”: Katya Lel' },
      { channel: 'REN TV', show: '“Chapman\'s Mysteries”' },
      { channel: 'REN TV', show: '“The Secret Room”: the Biden family' },
      { channel: 'REN TV', show: '“The World\'s Greatest Mysteries”' },
    ],
    bookAlt: 'A book by Alexey Kroytor, {n} of {total}',
    docAlt: 'Diploma or certificate, {n} of {total}',
    close: 'Close',
  },
  final: {
    title: 'What would you like to sort out right now?',
    subtitle: "You don't need the exact words right away. Start with what is happening and say what you would like to change.",
    yandex: 'Continue with Yandex',
    or: 'or',
    email: 'Your email',
    start: 'Get started',
    stepsTitle: 'What happens next',
    steps: ['The app opens', 'NeuroLocus asks how you are', 'It builds a personal practice'],
  },
  footer: {
    disclaimer:
      'NeuroLocus is not a medical service and is not intended to diagnose or treat mental disorders. If you are in real distress right now, contact the emergency services in your country.',
    company: 'ИП Кройтор Алексей Игоревич',
    ids: 'ИНН 773670257699 · ОГРНИП 319774600087974',
    contacts: 'Contact',
    email: 'support@neurolocus.ru',
    docs: [
      { label: 'Privacy Policy', href: '/legal/privacy' },
      { label: 'Consent to personal data processing', href: '/legal/pd-consent' },
      { label: 'Offer', href: '/legal/offer' },
      { label: 'Consent to marketing messages', href: '/legal/mailing' },
      { label: 'Consent to the use of cookies', href: '/legal/cookies' },
    ],
  },
};

export const dict: Record<Lang, Dict> = { ru, en };
