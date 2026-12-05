import passages1 from './content/json/passages-01.json';

export type PassageLevel = 'N5' | 'N4' | 'N3';

export type Sentence = { ja: string; reading: string; ko: string };

export type Passage = {
  id: string;
  title: string;
  level: PassageLevel;
  sentences: Sentence[];
};

type RawPassage = { id: string; title: string; level: PassageLevel; sentences: [string, string, string][] };

// 파일을 추가하면 여기 목록에 이어 붙인다. 목록 순서는 N5 → N4 → N3 (validate-content.cjs 가 확인)
const files = [passages1] as unknown as RawPassage[][];

export const passages: Passage[] = files.flat().map((p) => ({
  ...p,
  sentences: p.sentences.map(([ja, reading, ko]) => ({ ja, reading, ko })),
}));
