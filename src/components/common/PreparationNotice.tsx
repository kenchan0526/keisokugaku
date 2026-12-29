import React from 'react';
import { Clock, FileText, FolderInput } from 'lucide-react';

export type PreparationAccentColor =
  | 'navy'
  | 'teal'
  | 'indigo'
  | 'sky'
  | 'purple';

export interface PreparationNoticeProps {
  id?: string;
  badgeLabel?: string;
  title: string;
  description: string;
  plannedItems?: string[];
  accentColor?: PreparationAccentColor;
  className?: string;
  footerAction?: React.ReactNode;
}

const ACCENT_STYLES: Record<
  PreparationAccentColor,
  {
    border: string;
    iconWrap: string;
    badge: string;
    dot: string;
    noteBox: string;
  }
> = {
  navy: {
    border: 'border-slate-300',
    iconWrap: 'bg-navy-50 border-navy-200 text-navy-800',
    badge: 'bg-navy-50 border-navy-200 text-navy-800',
    dot: 'bg-navy-700',
    noteBox: 'bg-navy-50/60 border-navy-100 text-navy-900',
  },
  teal: {
    border: 'border-teal-200',
    iconWrap: 'bg-teal-50 border-teal-200 text-teal-700',
    badge: 'bg-teal-50 border-teal-200 text-teal-800',
    dot: 'bg-teal-600',
    noteBox: 'bg-teal-50/60 border-teal-100 text-teal-950',
  },
  indigo: {
    border: 'border-indigo-200',
    iconWrap: 'bg-indigo-50 border-indigo-200 text-indigo-700',
    badge: 'bg-indigo-50 border-indigo-200 text-indigo-800',
    dot: 'bg-indigo-600',
    noteBox: 'bg-indigo-50/60 border-indigo-100 text-indigo-950',
  },
  sky: {
    border: 'border-sky-200',
    iconWrap: 'bg-sky-50 border-sky-200 text-sky-700',
    badge: 'bg-sky-50 border-sky-200 text-sky-800',
    dot: 'bg-sky-600',
    noteBox: 'bg-sky-50/60 border-sky-100 text-sky-950',
  },
  purple: {
    border: 'border-purple-200',
    iconWrap: 'bg-purple-50 border-purple-200 text-purple-700',
    badge: 'bg-purple-50 border-purple-200 text-purple-800',
    dot: 'bg-purple-600',
    noteBox: 'bg-purple-50/60 border-purple-100 text-purple-950',
  },
};

/**
 * 講義資料未投入時に各章・横断ビューへ表示する共通「準備中」プレースホルダー
 */
export const PreparationNotice: React.FC<PreparationNoticeProps> = ({
  id,
  badgeLabel = '準備中 ／ COMING SOON',
  title,
  description,
  plannedItems,
  accentColor = 'navy',
  className = '',
  footerAction,
}) => {
  const styles = ACCENT_STYLES[accentColor];

  return (
    <section
      id={id}
      className={`scroll-mt-44 lg:scroll-mt-36 rounded-2xl bg-white border-2 border-dashed ${styles.border} shadow-sm p-6 sm:p-8 space-y-5 print:border-solid print:shadow-none ${className}`}
    >
      <div className="flex flex-col sm:flex-row sm:items-start gap-4">
        <div
          className={`w-12 h-12 rounded-2xl border flex items-center justify-center shrink-0 ${styles.iconWrap}`}
          aria-hidden="true"
        >
          <Clock className="w-6 h-6" />
        </div>

        <div className="space-y-2 min-w-0 flex-1">
          <span
            className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full border text-[11px] font-bold ${styles.badge}`}
          >
            {badgeLabel}
          </span>
          <h3 className="text-base sm:text-lg font-extrabold text-navy-900 leading-snug">
            {title}
          </h3>
          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
            {description}
          </p>
        </div>
      </div>

      {plannedItems && plannedItems.length > 0 && (
        <div className="rounded-xl bg-slate-50 border border-slate-200 p-4 space-y-2.5">
          <div className="flex items-center gap-1.5 text-xs font-bold text-slate-700">
            <FileText className="w-3.5 h-3.5 text-slate-500" />
            <span>資料反映後の収録予定</span>
          </div>
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs sm:text-[13px] text-slate-700">
            {plannedItems.map((item) => (
              <li key={item} className="flex items-start gap-2 leading-snug">
                <span
                  className={`mt-1.5 w-1.5 h-1.5 rounded-full shrink-0 ${styles.dot}`}
                  aria-hidden="true"
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      )}

      <div
        className={`flex items-start gap-2.5 rounded-xl border px-4 py-3 text-xs leading-relaxed ${styles.noteBox}`}
      >
        <FolderInput className="w-4 h-4 shrink-0 mt-0.5 opacity-80" />
        <p>
          <strong>更新案内：</strong>
          <code className="px-1.5 py-0.5 rounded bg-white/80 border border-slate-200/80 font-mono text-[11px]">
            _materials/
          </code>{' '}
          に講義資料・過去問を配置後、シラバスおよび教授ルールに準拠した内容へ順次更新します（未確定の数値や内容は掲載していません）。
        </p>
      </div>

      {footerAction && (
        <div className="pt-1 print:hidden">{footerAction}</div>
      )}
    </section>
  );
};
