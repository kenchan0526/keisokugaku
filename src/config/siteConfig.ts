/**
 * 科目・サイト固有の設定（単一ソース）
 */
export const SITE_CONFIG = {
  appName: '計測学 ステップ解法＆試験対策問題集',
  shortName: '計測学対策',
  badgeCode: '計測',
  academicYearLabel: '2026年度 試験対策',
  headerSubtitle: '2026年度 試験対策 ／ オフラインPWA',
  footerTitle: '計測学 ステップ解法＆試験対策問題集（2026年度 試験対策）',
  /** 科目ごとに一意な英数字プレフィックス（localStorage・PWAイベント衝突防止） */
  storagePrefix: 'keisokugaku_2026',
  printTitles: {
    formulaSheet: '計測学 全章横断 主要公式・基準値シート',
    stepGuide: '計測学 再現性ステップ解法まとめ',
    referenceTables: '計測学 頻出数表集（講義資料・教科書準拠）',
  },
} as const;

export const PWA_OFFLINE_READY_EVENT = `${SITE_CONFIG.storagePrefix}-pwa-offline-ready`;
export const REVIEW_MARKS_STORAGE_KEY = `${SITE_CONFIG.storagePrefix}_review_marks_v1`;
export const PRACTICE_MODE_STORAGE_KEY = `${SITE_CONFIG.storagePrefix}_practice_mode_v1`;
