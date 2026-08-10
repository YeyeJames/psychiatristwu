export const SITE = {
  url: 'https://www.drwu-mindcare.com',
  name: '吳維哲醫師｜身心科・精神科診所',
  shortName: '吳維哲醫師',
  physician: '吳維哲 醫師',
  locale: 'zh-Hant',
  description:
    '吳維哲醫師身心科專業團隊，提供失眠、焦慮、憂鬱、自律神經失調、rTMS／TBS 腦刺激治療、自律神經檢測、兒童注意力與情緒發展等身心科／精神科專業評估與治療，服務台中、彰化地區民眾。',
  region: '台中・彰化',
  // TODO：待診所地址、電話、營業時間確定後更新，並同步更新 ContactSchema.astro 與 contact.astro
  address: {
    streetAddress: '請填入診所地址',
    addressLocality: '台中市',
    addressRegion: '台中市',
    postalCode: '',
    addressCountry: 'TW',
  },
  telephone: '請填入診所電話',
  openingHours: '請填入門診時間',
} as const;

export const NAV_LINKS = [
  { href: '/', label: '首頁' },
  { href: '/about/', label: '醫師介紹' },
  { href: '/services/', label: '服務項目' },
  { href: '/articles/', label: '衛教文章' },
  { href: '/faq/', label: '常見問答' },
  { href: '/contact/', label: '門診資訊' },
] as const;
