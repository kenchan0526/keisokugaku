import type { ReactNode } from 'react';

export interface StepGuideStep {
  stepLabel: string;
  title: string;
  inputsAndRefs: ReactNode;
  formulas?: ReactNode;
  output: ReactNode;
  caution?: ReactNode;
}

export interface StepGuideMiniTable {
  title: string;
  caption?: string;
  headers: ReactNode[];
  rows: ReactNode[][];
}

export interface StepGuideField {
  id: string;
  circleNumber: string;
  shortLabel: string;
  title: string;
  badgeBgClass: string;
  borderClass: string;
  softBgClass: string;
  accentTextClass: string;
  applicableScenes: ReactNode;
  references: string[];
  symbolNote?: ReactNode;
  steps: StepGuideStep[];
  miniTables?: StepGuideMiniTable[];
}

/**
 * 再現性ステップ解法まとめデータ（現在準備中）
 * _materials/ への講義資料・過去問配置後に、分野別の手順データをここへ追加します。
 * すべての数式は <MathTex /> で描画（生テキスト数式不使用）。
 */
export const STEP_GUIDE_FIELDS: StepGuideField[] = [];
