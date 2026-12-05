# 짧은글 덱 Implementation Plan

> 실행: superpowers:executing-plans (이 세션에서 직접). 사용자가 구현·배포 준비까지 요청.

**Spec:** `docs/superpowers/specs/2026-12-05-short-passage-deck-design.md` ("Antigravity 검토 반영" 절 우선)

**Goal:** 듣기·따라 읽기용 짧은글 덱 30편을 1.1.0으로 준비한다.

**Review Focus:** ① 1.0.1 저장본 불러오기에서 기존 기록 유지 ② 편 id가 사라지거나 done이 꽉 찬 저장값 ③ 재생 중 화면 이탈·연타 ④ 직전 파일의 끝 상태로 쉼 없이 넘어감 ⑤ 작은 화면·큰 글자에서 6번째 덱

## Tasks

- [ ] 1. 콘텐츠: `passages-01.json`(30편), `src/data/passages.ts`
  `Passage = { id; title; level: 'N5'|'N4'|'N3'; sentences: { ja; reading; ko }[] }`, `passages: Passage[]`.
  `validate-content.cjs`, `check-readings.cjs`에 추가. 확인: `npm run validate`, 읽기 대조.
- [ ] 2. 진도(테스트 먼저, `check-app.cjs`): `Progress.passage: { round: number; pos: string; done: string[] }`,
  `sanitizePassage(raw: unknown)`, `finishPassage(state, id) => { state; first: boolean; next: string | null }`,
  `useProgress().completePassage(id): string | null`.
- [ ] 3. 재생·화면: `speak(..., onDone?: (ms: number) => void)`, `PassageScreen`, `PassageListScreen`,
  `decks.ts`(`DeckId`에 `'passage'`), `App.tsx`, `DecksScreen`, `HomeScreen`, `SettingsScreen`, `expo-keep-awake`.
  확인: `npm run typecheck`, 웹에서 실제 조작.
- [ ] 4. 교차 검수: Codex가 30편 전수 검수, 지적 반영, `reports/codex-review-passages.md`.
- [ ] 5. 음성: 생성·점검 스크립트에 추가, `--dry-run`. **생성은 사용자가 글 확인·승인한 뒤.**
- [ ] 6. 배포 준비: 버전 1.1.0, DECISIONS·README·NOTICES·스토어 문구·출시 가이드·심사 메모.
  확인: typecheck, validate, test:scripts, check-store, `expo export`.
