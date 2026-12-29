import React from 'react';
import { getChapterMeta } from '../data/chaptersMeta';
import { CH2_GLOSSARY_ITEMS } from '../data/chapter2';
import { ChapterBanner } from '../components/common/ChapterBanner';
import { PreparationNotice } from '../components/common/PreparationNotice';
import { GlossaryCard } from '../components/common/GlossaryCard';

const Chapter2Inner: React.FC = () => {
  const meta = getChapterMeta('ch2');
  const isPreparing = CH2_GLOSSARY_ITEMS.length === 0;

  return (
    <div className="space-y-6">
      <ChapterBanner chapter={meta} />

      {isPreparing ? (
        <PreparationNotice
          id="ch2-status"
          title="語句・基礎知識 一問一答（準備中）"
          description="現在、計測学の重要用語・定義・基礎計算・数表読み取りカードの反映準備中です。資料投入後、演習モード（解答・キーワードぼかし）対応の一問一答カードとして追加します。"
          plannedItems={[
            '重要用語・定義の暗記カード（glossary）',
            '単位換算・誤差計算などの基礎計算（calculation）',
            '分布表・係数表の読み取り演習（table）',
            '復習リスト・インクリメンタル検索への完全連動',
          ]}
          accentColor="purple"
        />
      ) : (
        <>
          <section
            id="ch2-guide"
            className="scroll-mt-44 lg:scroll-mt-36 rounded-2xl bg-white border border-slate-200 shadow-sm p-5 text-xs sm:text-sm text-slate-700 leading-relaxed"
          >
            <strong className="text-navy-900">この章の使い方：</strong>
            ヘッダー右上の「演習モード」を ON
            にすると、各カードの解答と重要語句チップがぼかされます。タップまたは
            Enter キーで個別に表示を確認できます。
          </section>

          <div className="space-y-4">
            {CH2_GLOSSARY_ITEMS.map((item) => (
              <GlossaryCard key={item.id} item={item} />
            ))}
          </div>
        </>
      )}
    </div>
  );
};

export const Chapter2 = React.memo(Chapter2Inner);
export default Chapter2;
