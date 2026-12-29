import type { ChapterId, ChapterMeta } from '../types/content';

/**
 * 全章メタデータ（ナビゲーション・イントロバナー・PCサイドバー／全端末メニュー目次）
 * 章を追加・編集する際は src/types/content.ts の ChapterId と同期させてください。
 */
export const CHAPTERS_META: ChapterMeta[] = [
  {
    id: 'ch1',
    numberLabel: '第1章',
    title: '計測学 演習・計算問題（準備中）',
    shortTitle: '演習・計算',
    badgeBgClass: 'bg-navy-800',
    bannerGradientClass: 'from-navy-900 via-navy-800 to-blue-900',
    accentTextClass: 'text-navy-800',
    softBadgeClass: 'bg-navy-50 text-navy-800 border-navy-200',
    subtitle: '講義資料・過去問の反映待ち',
    description:
      '現在、講義資料・演習問題・過去問の反映準備中です。資料が揃い次第、単元別の再現性ステップ解法フロー・計算問題・SVG図解を順次収録します。',
    toc: {
      manualSectionTitle: 'Section 1：収録状況',
      problemSectionTitle: 'Section 2：演習問題（準備中）',
      manualItems: [
        {
          id: 'ch1-status',
          label: '収録状況・更新予定（準備中）',
          shortLabel: '準備中',
        },
      ],
      problemItems: [],
    },
  },
  {
    id: 'ch2',
    numberLabel: '第2章',
    title: '語句・基礎知識 一問一答（準備中）',
    shortTitle: '一問一答',
    badgeBgClass: 'bg-purple-700',
    bannerGradientClass: 'from-navy-900 via-purple-950 to-slate-900',
    accentTextClass: 'text-purple-800',
    softBadgeClass: 'bg-purple-50 text-purple-800 border-purple-200',
    subtitle: '重要用語・単位・計測原理の整理待ち',
    description:
      '現在、計測学の重要用語・基礎計算・数表読み取り一問一答の反映準備中です。講義資料の投入後、演習モード対応フラッシュカードとして順次追加します。',
    toc: {
      manualSectionTitle: 'Section 1：収録状況',
      problemSectionTitle: 'Section 2：収録カード（準備中）',
      manualItems: [
        {
          id: 'ch2-status',
          label: '収録状況・更新予定（準備中）',
          shortLabel: '準備中',
        },
      ],
      problemItems: [],
    },
  },
];

export function getChapterMeta(id: ChapterId): ChapterMeta {
  return CHAPTERS_META.find((c) => c.id === id) ?? CHAPTERS_META[0];
}
