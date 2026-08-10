export const SITE = {
  url: 'https://www.drwu-mindcare.com',
  name: '彰化身心醫學診所',
  shortName: '吳維哲醫師',
  physician: '吳維哲 醫師',
  physicianRole: '現職 院長',
  locale: 'zh-Hant',
  description:
    '吳維哲醫師身心科專業團隊，提供失眠、焦慮、憂鬱、自律神經失調、rTMS／TBS 腦刺激治療、自律神經檢測、兒童注意力與情緒發展等身心科／精神科專業評估與治療，服務彰化市、和美鎮及鄰近台中地區民眾。',
  region: '彰化・鄰近台中',
  // TODO：電話待確認補上；地址路名「名生路」請與本人確認拼寫是否正確
  address: {
    streetAddress: '名生路233號',
    addressLocality: '彰化市',
    addressRegion: '彰化縣',
    postalCode: '',
    addressCountry: 'TW',
  },
  telephone: '',
  hours: [
    { day: '週一', time: '15:00–21:00（不休息）' },
    { day: '週二', time: '09:00–12:00' },
    { day: '週三', time: '09:00–12:00、15:00–18:00' },
    { day: '週四', time: '15:00–18:00' },
    { day: '週五', time: '15:00–18:00' },
    { day: '週六、週日', time: '休診' },
  ],
} as const;

export const SECONDARY_CLINIC = {
  name: '和美身心醫學診所',
  role: '駐診',
  address: {
    addressLocality: '彰化縣和美鎮',
  },
  hours: [
    { day: '週一', time: '09:00–12:00（早診）' },
    { day: '週六', time: '不定期輪診 09:00–15:00（中午不休息）' },
  ],
} as const;

export const NAV_LINKS = [
  { href: '/', label: '首頁' },
  { href: '/about/', label: '醫師介紹' },
  { href: '/services/', label: '服務項目' },
  { href: '/articles/', label: '衛教文章' },
  { href: '/faq/', label: '常見問答' },
  { href: '/contact/', label: '門診資訊' },
] as const;
