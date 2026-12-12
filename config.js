// 公开配置：仅使用 Supabase publishable key（与旧版鬃毛邮报榜 / 焦点闪回榜共用同一后端，管理密钥必须留在服务端）
window.LEADERBOARD_CONFIG = {
  supabaseUrl: 'https://bnkqttkytjggtrnpjssn.supabase.co',
  supabaseAnonKey: 'sb_publishable_b3t-M_Vci6qbEgWOQW9B6g_WsCl_yPG',
  defaultLang: 'zh',
  offlineFirst: false,
  assetVersion: '20261212-mane3',
  issueMeta: {
    version: '4.2',
    title: '荒野或仙境',
    titleEn: 'The Waters and the Wild',
    period: '12/10 – 01/21',
    periodEn: 'Dec 10 – Jan 21'
  }
};

// 兼容旧版变量名
window.MANE_CONFIG = window.LEADERBOARD_CONFIG;
window.FLASHBACK_CONFIG = window.LEADERBOARD_CONFIG;
