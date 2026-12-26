// Everything the English landing page says. Between asterisks, the golden words.
export default {
  lang: 'en',
  locale: 'en_US',
  date: 'en-US',
  title: 'Visionara: vision board, journal and goals for 2027',
  description:
    'Make your 2027 vision board with your own photos, turn it into goals and habits, and write a few lines a day. Free for iPhone, iPad and Android.',
  ogAlt: 'A phone with a vision board being put together, over a paper landscape',

  ui: {
    skip: 'Skip to content',
    home: 'Visionara, home',
    help: 'Help',
    other: 'Español',
    get: 'Get the app',
    week: 'The week',
    appStore: 'App Store',
    googlePlay: 'Google Play',
    appStoreLong: 'Download Visionara on the App Store',
    googlePlayLong: 'Get Visionara on Google Play',
    privacy: 'Privacy',
    terms: 'Terms',
    contact: 'Contact',
    backTop: 'Back to Monday',
    done: 'done',
  },

  days: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
  letters: ['M', 'T', 'W', 'T', 'F', 'S', 'S'],
  ids: ['monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday', 'sunday'],
  topics: ['your vision board', 'your day', 'always in sight', 'journal', 'goals', 'themes', 'your garden'],

  hero: {
    title: 'Your *2027* vision board',
    text: 'Put what you want from the year on one board, with your own photos and your own words. Then give it a few minutes a day.',
    note: 'Free to download. iPhone, iPad and Android.',
    cue: 'Scroll down and spend a week with it',
    phone: 'The Visionara editor, with a finished vision board: photos of the sea, friends, a home full of plants, a balloon ride and a puppy.',
    prints: ['Santorini, June', 'Our own keys', 'That road trip'],
  },

  tuesday: {
    title: 'Your day, in *one calm place*',
    text: 'Open the app and it’s all there: your board, today’s plans and one small question.',
    question: 'How are you feeling?',
    hint: 'Go on, tap one',
    moods: {
      happy: ['Happy', 'Happy it is. Tuesday’s petal is open.'],
      calm: ['Calm', 'Calm. Hold on to that one.'],
      neutral: ['Neutral', 'Neutral counts too.'],
      sad: ['Sad', 'Sad days get a petal too.'],
      angry: ['Angry', 'Angry. Better out than in.'],
      anxious: ['Anxious', 'Anxious. On Thursday you can write it down.'],
      tired: ['Tired', 'Tired. Tomorrow is a quiet one.'],
      excited: ['Excited', 'Excited! Save some for Friday.'],
    },
    phone: 'The Today screen in Visionara: the date, the vision board, an 18-day streak and how you feel.',
  },

  wednesday: {
    title: 'Your dreams, always *in sight*',
    text: 'Turn your board into a wallpaper and see it every time you check the time. Or put a widget on your Home Screen.',
    phone: 'A phone’s Lock Screen with the vision board as its wallpaper.',
    widget: 'My ideal life & 2027 goals',
    quote: 'Every day I grow a little more.',
    streak: 'days',
    streakNote: 'You wrote today',
    best: 'Best: 18',
  },

  thursday: {
    title: 'Write it down, *feel lighter*',
    text: 'Three lines are enough. If you’d rather talk, record a voice note and turn it into text.',
    mood: 'Calm',
    saved: '9:32 PM',
    entry: [
      'Went for a run by the sea before work. I feel grateful for the small things: the sun, a good coffee, a quiet morning.',
    ],
    spoken: 'And I finally told my sister about the trip. Saying it out loud made it feel real.',
    audio: 'Voice note',
    turn: 'Turn into text',
    turned: 'It’s on the page',
    chatTitle: 'Or talk it through',
    chatText: 'The AI companion knows your journal and your goals, so you never start from zero.',
    chatName: 'AI companion',
    chatSub: 'Knows your journal and your goals',
    chat: [
      ['me', 'I start strong with my goals and quit after two weeks.'],
      ['it', 'That’s really common, Emma, and it says nothing bad about you. Which goal matters most to you right now?'],
      ['me', 'Running. I want to do a half marathon next year.'],
      ['it', 'I noticed in your journal that you feel happy on the days you run by the sea. Let’s start there: three short runs a week.'],
    ],
    chatNote: 'Saved only on your phone · Not a therapist',
  },

  friday: {
    title: 'Turn dreams into *daily wins*',
    text: 'Hang a goal on any photo: a number to reach, a habit to keep, something to do once. Then do today’s bit.',
    hint: 'Tick them off and see',
    board: 'My 2027 Vision',
    left: ['{n} left today', '1 left today', 'That’s today done'],
    goals: [
      { kind: 'check', title: 'Meditate 10 minutes', before: '12-day streak', after: '13-day streak', color: '#3F8A6B' },
      { kind: 'check', title: 'Run', before: '1/3 this week · 3-week streak', after: '2/3 this week · 3-week streak', tally: 1, color: '#C2543D' },
      { kind: 'plus', title: 'Save for my dream trip', before: '2150 / 3000 $', after: '2200 / 3000 $', from: 71.7, to: 73.4, color: '#A87B12' },
    ],
    summit: 'You made it!',
  },

  saturday: {
    title: 'A board for *every dream*',
    text: 'Pick a theme and the app lays out a first version. Swap the photos, change the words and move things around until it looks like you.',
    boards: { love: 'Love', wellness: 'Wellness', home: 'Home', travel: 'Travel' },
    alt: 'A vision board on the theme “{theme}”',
  },

  sunday: {
    title: 'Watch yourself *grow*',
    text: 'Each week plants a flower in your garden, with a petal for every day you wrote something down. Skipped a day? Nothing wilts.',
    yours: 'This one’s yours. You just spent a week here.',
  },

  year: {
    title: '365 days will go by *anyway*',
    today: 'Today is day {n} of {total}.',
    text: 'The year passes with a plan or without one. This is what it looks like with one.',
    play: 'Watch the film',
    length: '30 seconds',
    video: 'HN3fMVS_p0Y',
    frame: 'Visionara film: 365 days',
    note: 'The video plays from YouTube, which may store data in your browser.',
  },

  privacy: {
    title: 'What you write is *yours*',
    facts: [
      ['It stays on your phone', 'Your journal, moods, boards and goals are kept on your device. They only go to the cloud with PRO, as your backup.'],
      ['The companion asks first', 'Before your first conversation, the app explains what it sends to OpenAI to write a reply and waits for your yes.'],
      ['You can lock it', 'Open Visionara with a 6-digit PIN, your face or your fingerprint.'],
      ['You can leave', 'Delete your account in the app’s settings whenever you like.'],
    ],
    honest: 'The free version shows ads, and we measure how the app is used so we can improve it.',
    link: 'Read exactly what we collect',
  },

  faq: {
    title: 'Good questions',
    items: [
      ['Is it free?', 'Yes. The free version has ads and some limits on boards, lists, image searches, voice notes turned into text and conversations with the companion. PRO removes the ads and those limits, adds the cloud backup and opens every widget. It’s a monthly or yearly subscription, and the app shows you the price before you pay.'],
      ['Can I use my own photos?', 'Yes, straight from your gallery. You can also search for free photos inside the app, or start from a theme and swap things later.'],
      ['Is the companion a therapist?', 'No. It’s an AI to think out loud with. It can get things wrong and it doesn’t replace a professional. If you’re in danger or thinking about hurting yourself, call your local emergency number.'],
      ['What if I change phones?', 'With PRO, sign in on the new phone and your journal, boards and lists come back from your backup. Without PRO there is no copy in the cloud: what you’ve made stays on the old phone.'],
      ['Which phones does it work on?', 'iPhone and iPad with iOS 16.4 or later, and Android 7 or later. The app speaks 15 languages.'],
      ['How do I cancel PRO?', 'From your subscriptions in the App Store or Google Play. You keep PRO until the end of the period you already paid for.'],
    ],
    more: 'More help',
  },

  download: {
    title: 'Day one can be *today*',
    text: 'Download Visionara and hang your first photo.',
    scan: 'Scan it with your phone',
    qr: 'QR code that opens Visionara in your phone’s app store',
  },

  footer: { made: 'Visionara is made by SerenityTech, in Spain.' },

  pages: {
    contents: 'On this page',
    updated: 'Updated {date}',
  },

  notFound: {
    title: 'This page *drifted away*',
    text: 'The address may have changed, or the page never existed.',
    back: 'Back to the start',
  },

  get: {
    title: 'Get *Visionara*',
    page: 'Get Visionara for iPhone, iPad and Android',
    text: 'If your store doesn’t open by itself, pick one.',
  },
};
