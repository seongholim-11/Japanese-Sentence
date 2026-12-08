# 링고루프 일본어 (Lingoloop Japanese)

한국어 사용자가 일본어 **가나·단어·문형·문장·대화문·짧은글**을 카드로 여러 번 돌려 보며(회독) 익히는 **오프라인 iOS 학습 앱**입니다. 가입·광고·결제가 없고, 학습 기록은 기기 안에만 저장됩니다.

| | |
|---|---|
| 앱스토어 이름 | 링고루프 - 일본어 회독 |
| 번들 ID | `com.damadu.lingoloop.ja` |
| 개발 중 버전 | 1.2.0 (평점 요청) |
| 화면 언어 | 한국어 |
| 방침·지원 페이지 | [개인정보처리방침](https://seongholim-11.github.io/lingoloop-ja-site/privacy/) · [지원](https://seongholim-11.github.io/lingoloop-ja-site/support/) ([저장소](https://github.com/seongholim-11/lingoloop-ja-site)) |

영어 회독 앱 "링고루프"(`English-Sentence`)의 구조를 복사해 일본어용으로 만든 별도 앱입니다.

<p>
  <img src="docs/store-previews/iphone-6.9/01-loop.png" width="19%" alt="회독">
  <img src="docs/store-previews/iphone-6.9/03-passage.png" width="19%" alt="짧은글 따라 읽기">
  <img src="docs/store-previews/iphone-6.9/04-decks.png" width="19%" alt="덱 목록">
  <img src="docs/store-previews/iphone-6.9/05-dialogue.png" width="19%" alt="대화문">
  <img src="docs/store-previews/iphone-6.9/07-sets.png" width="19%" alt="세트 목록">
</p>

## 주요 기능

- **6개 덱**: 가나 208 · 단어 2,521(N5 696 · N4 863 · N3 962, 비공식 구분) · 문형·표현 212 · 문장 850 · 대화문 82편(492줄) · 짧은글 30편(152문장)
- **세트 회독**: 카드를 10·20·30·50·100장(기본 50) 세트로 나눠 "알아요 / 다시 볼래요"로 넘깁니다. 한 바퀴가 끝나면 모르는 카드만 다음 회독에 나옵니다.
- **간격 복습**: 라이트너 상자(0~5)와 1·3·7·14·30일 간격으로 잊을 때쯤 다시 나옵니다. 헷갈린 카드만 모아 복습할 수도 있습니다.
- **퀴즈**: 뜻 고르기, 읽기 고르기, 일본어 고르기, 빈칸 채우기, 문장 고르기, 가나 독음
- **듣기**: 모든 일본어에 미리 만든 음성이 들어 있어 인터넷 없이 재생됩니다(Google Cloud TTS Chirp 3 HD ja-JP).
- **대화문**: 일본어 가리기·한국어 가리기, 전체 듣기(A/B 두 목소리)
- **짧은글(1.1.0)**: 전체 듣기, **따라 읽기**(한 문장을 듣고 따라 말할 시간을 준 뒤 다음 문장), 일본어·한국어를 모두 가린 채 듣기
- **읽기(후리가나)** 표시를 '뜻 보기 후 / 항상 / 숨김' 중에서 선택, 한자 아래가 아닌 문장 아래 한 줄로 표시
- 검색, 즐겨찾기, 연속 학습일·하루 목표·기록 화면, 복습 알림(로컬), 학습 기록 내보내기·가져오기(백업), 다크 모드, 글자 크기

## 사용 방법

1. **홈**에서 "가나 1세트 시작하기"(처음) 또는 "이어서"를 누릅니다.
2. 카드를 탭해 뜻·읽기·예문을 보고 **알아요 / 다시 볼래요**로 넘깁니다. 스피커 버튼으로 발음을 듣습니다.
3. 세트가 끝나면 모르는 카드만 다음 회독에 다시 나옵니다. 세트마다 **퀴즈**로 확인할 수 있습니다.
4. 며칠 뒤 홈의 **오늘의 복습**에 잊을 때쯤의 카드가 나타납니다.
5. **덱** 탭에서 대화문·짧은글을 열어 일본어를 가리고 듣고 말해 봅니다. 짧은글은 **따라 읽기**를 켜면 문장마다 따라 말할 시간을 줍니다.
6. **기록** 탭에서 연속 학습일과 최근 7일 학습량, **설정** 탭에서 읽기 표시·발음 속도·알림·백업을 바꿉니다.

## 기술 스택

| 영역 | 사용 |
|---|---|
| 앱 | Expo SDK 58 · React Native 0.88 · React 19 · TypeScript(strict) |
| 저장 | `@react-native-async-storage/async-storage` (키 `lingoloop-ja/progress/v1`) |
| 음성 | `expo-audio`(미리 만든 mp3), `expo-speech`(파일이 없을 때 대체), `expo-keep-awake`(재생 중 화면 유지) |
| 알림 | `expo-notifications`(로컬 알림만) |
| 평점 요청 | `expo-store-review`(Apple 기본 창, 공부한 날 3일 이상·성취 직후·120일에 한 번) |
| 화면 | `react-native-svg`, `react-native-safe-area-context`, 글꼴 Noto Sans JP · IBM Plex Sans KR · Space Grotesk |
| 콘텐츠 도구 | Node.js 스크립트, `kuromoji`(읽기 자동 대조, 개발 전용) |
| 음성 생성 | Google Cloud Text-to-Speech Chirp 3 HD `ja-JP-Chirp3-HD-Aoede`(기본) · `Charon`(대화문의 "나") |
| 빌드·배포 | EAS Build / EAS Submit, TestFlight, App Store Connect |
| 방침·지원 사이트 | 별도 저장소의 GitHub Pages |

라우터 라이브러리 없이 `App.tsx`가 화면 상태(`screen`)를 들고 화면을 바꿉니다. 서버·계정·분석 SDK가 없고 런타임에 네트워크 요청을 하지 않습니다.

## 구조

```mermaid
flowchart TD
  subgraph 콘텐츠["콘텐츠 (직접 작성)"]
    J["src/data/content/json/*.json<br/>가나·단어·문형·문장·대화문·짧은글·용어집"]
  end
  subgraph 데이터["데이터 계층 src/data"]
    D["decks.ts · dialogues.ts · passages.ts · expressions.ts"]
  end
  subgraph 로직["로직 src/"]
    P["progress.ts<br/>진도·간격 복습·복구(sanitize)"]
    Q["quiz.ts · search.ts · weak.ts"]
    S["speech.ts<br/>음성 파일 재생 → 내장 음성 대체"]
    B["backup.ts · reminder.ts"]
  end
  subgraph 화면["화면 src/screens + App.tsx"]
    U["Home · Decks · Sets · Study · Quiz<br/>Dialogue · Passage · Stats · Settings"]
  end
  A[("AsyncStorage<br/>기기 안 저장")]
  M["src/audio/manifest.ts<br/>assets/audio/*.mp3"]

  J --> D --> U
  D --> P
  D --> Q
  P <--> A
  U --> P
  U --> Q
  U --> S --> M
  U --> B
  B --> P
```

### 화면 흐름

```mermaid
flowchart LR
  Home["홈 (오늘의 회독)"] -->|이어서| Study["학습 (카드 넘기기)"]
  Home -->|오늘의 복습| Review["복습 (최대 20장)"]
  Tabs{{"하단 탭"}} --- Home
  Tabs --- Decks["덱"]
  Tabs --- Stats["기록"]
  Tabs --- Settings["설정"]
  Decks --> Sets["세트 목록 (2열)<br/>가나·단어·문형·문장"]
  Sets -->|암기| Study --> Done["회독 완료"] --> Sets
  Sets -->|퀴즈| Quiz["퀴즈"] --> Sets
  Decks --> DL["대화문 목록"] --> Dialogue["대화문<br/>가리기·전체 듣기"]
  Decks --> PL["짧은글 목록"] --> Passage["짧은글<br/>전체 듣기·따라 읽기"]
  Decks --> Search["검색·즐겨찾기"]
```

### 학습 흐름

```mermaid
flowchart TD
  S1["세트 한 바퀴 시작"] --> C{"카드 판정"}
  C -->|알아요| K["상자 +1<br/>다음 복습 1·3·7·14·30일 뒤"]
  C -->|다시 볼래요| A["상자 0으로<br/>이번 회독 끝에 다시 나옴"]
  K --> N{"세트의 마지막?"}
  A --> N
  N -->|아니오| C
  N -->|예| R{"틀린 카드가 남았나?"}
  R -->|예| S2["다음 회독: 틀린 카드만"] --> C
  R -->|아니오| F["세트 완료 → 퀴즈 / 다음 세트"]
  K -.->|날짜가 되면| H["홈 '오늘의 복습'에 등장"]
  H --> C
```

### 콘텐츠 → 음성 → 배포

```mermaid
flowchart LR
  W["콘텐츠 작성<br/>(AI 초안 + 직접 검토)"] --> V["npm run validate<br/>스키마·중복·읽기 정렬·금지어"]
  V --> RD["check-readings<br/>kuromoji 읽기 대조"]
  RD --> X["다른 모델(Codex)이<br/>전수 교차 검수"]
  X --> AU["npm run audio<br/>Google TTS → mp3 + manifest"]
  AU --> CA["check-audio<br/>문구↔파일 대조"]
  CA --> T["typecheck · test:scripts<br/>check-store"]
  T --> EB["eas build (iOS)"] --> TF["TestFlight 실기기 확인"]
  TF --> ASC["App Store Connect<br/>문구·스크린샷·빌드 → 심사 제출"]
```

## 개발

```bash
npm install
npm run typecheck          # 타입 검사
npm run validate           # 콘텐츠 검증(스키마·중복·읽기 정렬·빈칸·금지어)
npm run test:scripts       # 퀴즈·저장값 복구·백업·검색·짧은글 진도 검증
node scripts/check-readings.cjs words-n5 --out reports/x.md   # kuromoji 읽기 대조
node scripts/check-audio.cjs   # 앱이 읽는 문구 ↔ 음성 파일 점검
node scripts/check-store.cjs   # 스토어 문구 글자 수·수량 일치
npx expo start --web           # 로컬 웹 확인(앱의 웹 버전은 배포하지 않습니다)
```

### 음성 만들기

`.env.example`을 복사해 `.env`를 채우고(키 없음, `gcloud auth application-default login`으로 인증) 실행합니다.

```bash
npm run audio -- --dry-run          # 읽을 문구·글자 수만 계산 (비용 없음)
npm run audio -- --list-voices      # ja-JP 음성 목록
npm run audio -- --sample=20        # 샘플 생성 후 청취로 음성 확정
npm run audio                       # 새로 필요한 것만 생성(이어서 가능) + manifest 갱신
npm run audio -- --prune            # 더는 읽지 않는 문구의 파일 삭제
```

읽기가 틀리게 합성되는 문장은 `audio-overrides.json`에 SSML로 보정한 뒤 해당 mp3를 지우고 다시 생성합니다.

### 빌드·배포

```bash
npx eas-cli build --platform ios --profile production   # 빌드 번호는 EAS가 자동으로 올림(appVersionSource: remote)
npx eas-cli submit --platform ios --profile production --latest
```

TestFlight 확인 → App Store Connect에서 문구·스크린샷·빌드 선택 → 심사 제출 순서입니다. 자세한 절차는 [`docs/release-guide.md`](docs/release-guide.md).

## 폴더

```
App.tsx                  화면 전환, 학습 흐름 연결
src/data/content/json/   콘텐츠 JSON (words-*, patterns-*, sentences-*, dialogues-*, passages-*, glossary*, kana)
src/data/*.ts            카드·덱·대화문·짧은글·용어집 로딩
src/screens/             화면 (Home, Decks, Sets, Study, Quiz, Dialogue*, Passage*, Stats, Settings …)
src/components/          공용 컴포넌트 (Bits, Grid, Icons, Txt …)
src/progress.ts          진도·간격 복습·저장값 복구, quiz.ts search.ts speech.ts backup.ts reminder.ts
src/audio/manifest.ts    문구 → 음성 파일 (자동 생성, 직접 고치지 않음)
assets/audio/            미리 만든 mp3 (약 51MB, 7,400여 개)
scripts/                 검증·음성 생성·읽기 대조·스토어 점검
docs/                    기획·결정·진행·출시 가이드·스토어 문구·스크린샷
reports/                 교차 검수와 읽기 대조 기록
prompts/                 작업 프롬프트 기록
site/                    예전 방침·지원 페이지(→ 별도 저장소로 이전)
```

## 문서

- 확정된 결정: [`docs/DECISIONS.md`](docs/DECISIONS.md) (다른 문서와 다르면 이 문서가 우선)
- 기획·데이터 명세·기술 변경·로드맵: [`docs/01`~`04`](docs), 진행 상황 [`docs/PROGRESS.md`](docs/PROGRESS.md), 막힌 것 [`docs/BLOCKERS.md`](docs/BLOCKERS.md)
- 짧은글 덱 설계·구현 계획: [`docs/superpowers/`](docs/superpowers)
- 출시 가이드·스토어 문구·심사 메모: [`docs/release-guide.md`](docs/release-guide.md), [`docs/store-listing.md`](docs/store-listing.md), [`docs/review-notes.md`](docs/review-notes.md)
- 출처·라이선스 고지: [`NOTICES.md`](NOTICES.md)

## 원칙과 알려 둘 점

- 일본어 정확성이 속도보다 우선입니다. 생성 모델(Claude)과 다른 모델(Codex)이 교차 검수하고 읽기를 자동 대조합니다. **원어민 검수는 하지 않았으므로** 틀린 곳이 있을 수 있습니다. 오류는 [지원 페이지](https://seongholim-11.github.io/lingoloop-ja-site/support/)의 안내에 따라 알려 주세요.
- 콘텐츠는 모두 직접 작성했고 외부 사전·교재·시험 기출은 포함하지 않았습니다. N5·N4·N3 표시는 비공식 구분이며 JLPT 주최 측과 관계가 없습니다.
- 영어 앱 폴더는 읽기만 하고 수정하지 않습니다. 키·비밀번호는 코드나 채팅에 적지 않고, 결제·계정·로그인은 사용자가 직접 합니다.
- 이 저장소에는 라이선스 파일이 없어 콘텐츠·음성·코드의 재사용 조건이 정해져 있지 않습니다.
