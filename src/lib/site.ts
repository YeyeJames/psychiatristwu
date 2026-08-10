export const SITE = {
  url: 'https://www.drwu-mindcare.com',
  // 與 Google 商家檔案登記名稱一致，供本地 SEO NAP 一致性使用
  clinicName: '好事彰化身心醫學診所',
  shortName: '吳維哲醫師',
  physician: '吳維哲 醫師',
  physicianRole: '現職 負責醫師',
  locale: 'zh-Hant',
  description:
    '吳維哲醫師身心科專業團隊，提供失眠、焦慮、憂鬱、自律神經失調、rTMS／TBS 腦刺激治療、自律神經檢測、兒童注意力與情緒發展等身心科／精神科專業評估與治療，服務彰化市、和美鎮地區民眾。',
  region: '彰化市・和美鎮',
  address: {
    streetAddress: '民生路233號',
    addressLocality: '彰化市',
    addressRegion: '彰化縣',
    postalCode: '500',
    addressCountry: 'TW',
  },
  telephone: '04-7279579',
  facebook: 'https://www.facebook.com/share/1E63xe7SZ1/?mibextid=wwXIfr',
  hours: [
    { day: '週一', time: '15:00–21:00（不休息）' },
    { day: '週二', time: '09:00–12:00' },
    { day: '週三', time: '09:00–12:00、15:00–18:00' },
    { day: '週四', time: '15:00–18:00' },
    { day: '週五', time: '15:00–18:00' },
    { day: '週六、週日', time: '休診' },
  ],
  education: [
    '國立陽明大學醫學系畢業',
    '台中榮民總醫院 精神部住院醫師、總醫師',
    '敦仁醫院 主治醫師',
    '清濱醫院 主治醫師',
    '梧棲明德醫院 主治醫師',
  ],
} as const;

export const SECONDARY_CLINIC = {
  name: '和美身心醫學診所',
  role: '駐診',
  telephone: '04-7577566',
  facebook: 'https://www.facebook.com/share/1Dg3JSzmB4/?mibextid=wwXIfr',
  address: {
    streetAddress: '和線路58號',
    addressLocality: '和美鎮',
    addressRegion: '彰化縣',
    postalCode: '508',
    addressCountry: 'TW',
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
  { href: '/self-check/', label: '自我檢測' },
  { href: '/faq/', label: '常見問答' },
  { href: '/contact/', label: '門診資訊' },
] as const;
