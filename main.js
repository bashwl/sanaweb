// =============================================================
// شبكة سناء نت الفضائية - ملف الإعدادات الموحّد (يُدار عبر admin.html)
// =============================================================

window.SANA_DEFAULT_CONFIG = {
  adminPass: '1234',
  networkName: 'شبكة سناء نت الفضائية',
  slogan: 'لسنا الوحيدون لكننا قوة القوة',
  tickerText: '﴿ يَعْلَمُ خَائِنَةَ الْأَعْيُنِ وَمَا تُخْفِي الصُّدُورُ ﴾ • احذر يا من خلوت بالشبكة، فإن الله يعلم ما خفي وما جرى.',
  supportPhone: '772823973',
  channelUrl: 'https://whatsapp.com/channel/0029Vb9wJzkCsU9LfiO3tR1P',
  portalUrlText: 'رابط الصفحة: 10.0.0.1',
  dhikrList: [
    'سبحان الله وبحمده',
    'الحمد لله رب العالمين',
    'لا إله إلا الله وحده لا شريك له',
    'الله أكبر كبيراً',
    'أستغفر الله العظيم وأتوب إليه',
    'لا حول ولا قوة إلا بالله',
    'اللهم صلِّ وسلم على نبينا محمد'
  ],
  posList: [
    { name: 'بقالة سالم باشول', sub: 'نقطة بيع معتمدة' },
    { name: 'أنور باصمد', sub: 'نقطة بيع معتمدة' },
    { name: 'سعيد قضقوض', sub: 'نقطة بيع معتمدة' }
  ],
  piggy: {
    enabled: true,
    mbPerGB: 100,
    maxMB: 51200,
    firstDeviceOnly: true
  },
  loyalty: {
    enabled: true,
    firstDeviceOnly: true,
    rules: [
      { key: '200', title: 'كرت 200 ريال', paidCount: 8, freeRewardLabel: 'التاسع مجاناً', bonusMB: 1024 },
      { key: '300', title: 'كرت 300 ريال', paidCount: 7, freeRewardLabel: 'الثامن مجاناً', bonusMB: 2048 },
      { key: '500', title: 'كرت 500 ريال', paidCount: 6, freeRewardLabel: 'السابع مجاناً', bonusMB: 5120 },
      { key: '1000', title: 'كرت 1000 ريال', paidCount: 5, freeRewardLabel: 'السادس مجاناً', bonusMB: 11264 },
      { key: '1500', title: 'كرت 1500 ريال', paidCount: 4, freeRewardLabel: 'الخامس مجاناً', bonusMB: 16384 },
      { key: '2000', title: 'كرت 2000 ريال', paidCount: 3, freeRewardLabel: 'الرابع مجاناً', bonusMB: 25600 },
      { key: '4000', title: 'كرت 4000 ريال', paidCount: 2, freeRewardLabel: 'الثالث مجاناً (فئة 2000)', bonusMB: 25600 }
    ]
  },
  wheel: {
    enabled: true,
    minRial: 1000,
    firstDeviceOnly: true,
    prizes: [
      { label: '500 MB', color: '#0284c7', mb: 512 },
      { label: 'حظ أوفر', color: '#334155', mb: 0 },
      { label: '1 GB', color: '#16a34a', mb: 1024 },
      { label: 'حظ أوفر', color: '#334155', mb: 0 },
      { label: '2 GB', color: '#d97706', mb: 2048 },
      { label: 'حظ أوفر', color: '#334155', mb: 0 }
    ]
  },
  cardsVault: []
};

window.getSanaRuntimeConfig = function () {
  try {
    const raw = localStorage.getItem('sana_runtime_config_v1');
    if (!raw) return window.SANA_DEFAULT_CONFIG;
    const parsed = JSON.parse(raw);
    return Object.assign({}, window.SANA_DEFAULT_CONFIG, parsed, {
      piggy: Object.assign({}, window.SANA_DEFAULT_CONFIG.piggy, parsed.piggy || {}),
      loyalty: Object.assign({}, window.SANA_DEFAULT_CONFIG.loyalty, parsed.loyalty || {}),
      wheel: Object.assign({}, window.SANA_DEFAULT_CONFIG.wheel, parsed.wheel || {})
    });
  } catch (e) {
    return window.SANA_DEFAULT_CONFIG;
  }
};