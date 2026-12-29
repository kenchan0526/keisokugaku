import { describe, expect, it } from 'vitest';
import {
  filterReferenceTable,
  REFERENCE_TABLES,
  type ReferenceTableDef,
} from '../data/referenceTablesData';
import referenceTablesRaw from '../data/referenceTablesData.tsx?raw';

describe('頻出表データ整合性・検索検証', () => {
  it('準備中（空配列）または有効な数表一覧で、ID重複がなくヘッダーとデータ行が存在する', () => {
    expect(Array.isArray(REFERENCE_TABLES)).toBe(true);
    const ids = new Set<string>();
    for (const table of REFERENCE_TABLES) {
      expect(ids.has(table.id)).toBe(false);
      ids.add(table.id);
      expect(table.headers.length).toBeGreaterThan(0);
      expect(table.rows.length).toBeGreaterThan(0);
    }
  });

  it('filterReferenceTable がキーワードに一致する行を絞り込む', () => {
    const fixture: ReferenceTableDef = {
      id: 'fixture-table',
      numberCircle: '①',
      category: 'basics',
      title: 'テスト用数表',
      sourceBadge: 'テスト',
      keywords: ['単位', '誤差'],
      headers: [{ label: '項目' }, { label: '値' }],
      rows: [
        { cells: ['標準誤差', '1.0'], searchText: '標準誤差 1.0' },
        { cells: ['相対誤差', '0.5'], searchText: '相対誤差 0.5' },
      ],
    };
    expect(filterReferenceTable(fixture, '標準誤差').matchedRowIndices).toEqual([
      0,
    ]);
    expect(filterReferenceTable(fixture, '相対誤差').matchedRowIndices).toEqual([
      1,
    ]);
  });

  it('referenceTablesData.tsx に未変換の生テキスト数式（ドル記法）が残っていない', () => {
    const matches = referenceTablesRaw.match(/\$(?!\{)[^$\n]+\$/g) ?? [];
    expect(matches).toEqual([]);
  });
});
