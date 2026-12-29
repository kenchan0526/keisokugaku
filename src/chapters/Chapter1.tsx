import React from 'react';
import { getChapterMeta } from '../data/chaptersMeta';
import { CH1_FLOWCHART_STEPS, CH1_PROBLEMS } from '../data/chapter1';
import { ChapterBanner } from '../components/common/ChapterBanner';
import { PreparationNotice } from '../components/common/PreparationNotice';
import { StepFlowchart } from '../components/common/StepFlowchart';
import { ProblemCard } from '../components/common/ProblemCard';

const Chapter1Inner: React.FC = () => {
  const meta = getChapterMeta('ch1');
  const isPreparing =
    CH1_FLOWCHART_STEPS.length === 0 && CH1_PROBLEMS.length === 0;

  return (
    <div className="space-y-8">
      <ChapterBanner chapter={meta} />

      {isPreparing ? (
        <PreparationNotice
          id="ch1-status"
          title="計測学 演習・計算問題コンテンツ（準備中）"
          description="現在、_materials/ に講義資料・過去問が未登録のため、問題・解法・数値は掲載していません。資料の配置後、シラバスと配布資料に完全準拠した構成へ順次アップデートします。"
          plannedItems={[
            '単元別の再現性ステップ解法フロー',
            '講義例題・演習問題・過去問の完全解説',
            '計測系・回路・誤差分布のインライン SVG 図解',
            '条件分岐・複数パターンの比較テーブル',
          ]}
          accentColor="navy"
        />
      ) : (
        <>
          {CH1_FLOWCHART_STEPS.length > 0 && (
            <section
              id="ch1-flow"
              className="scroll-mt-44 lg:scroll-mt-36 space-y-4"
            >
              <StepFlowchart
                title="再現性ステップ解法フロー"
                steps={CH1_FLOWCHART_STEPS}
              />
            </section>
          )}

          {CH1_PROBLEMS.length > 0 && (
            <section className="space-y-6">
              {CH1_PROBLEMS.map((problem) => (
                <ProblemCard key={problem.id} problem={problem} />
              ))}
            </section>
          )}
        </>
      )}
    </div>
  );
};

export const Chapter1 = React.memo(Chapter1Inner);
export default Chapter1;
