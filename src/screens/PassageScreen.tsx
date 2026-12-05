import { activateKeepAwakeAsync, deactivateKeepAwake } from 'expo-keep-awake';
import { ComponentRef, useEffect, useRef, useState } from 'react';
import { AppState, Platform, Pressable, ScrollView, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Btn, IconButton } from '../components/Bits';
import { SpeakerIcon } from '../components/Icons';
import { Txt } from '../components/Txt';
import { Passage, Sentence } from '../data/passages';
import { ReadingMode } from '../progress';
import { releaseSpeech, speak, stopSpeech } from '../speech';
import { colors, createStyles } from '../theme';
import type { HideMode } from './DialogueScreen';

const HIDE_OPTIONS: { id: HideMode; label: string }[] = [
  { id: 'all', label: '모두 가림' },
  { id: 'ja', label: '일본어 가림' },
  { id: 'ko', label: '한글 가림' },
  { id: 'none', label: '모두 보기' },
];

type Props = {
  passage: Passage;
  index: number;
  count: number;
  round: number;
  hide: HideMode;
  shown: Record<number, boolean>;
  onHide: (mode: HideMode) => void;
  onToggleLine: (i: number) => void;
  onReset: () => void;
  onDone: () => void;
  onBack: () => void;
  rate: number;
  reading: ReadingMode;
};

// all: 전체 듣기, shadow: 따라 읽기(문장마다 따라 말할 시간을 준다)
type Mode = 'all' | 'shadow';

const LINE_GAP_MS = 400;
const LINE_MAX_MS = 20000;
// 따라 읽기의 쉼: 재생 시간의 1.2배, 1.2~12초
const restOf = (ms: number) => Math.min(12000, Math.max(1200, Math.round(ms * 1.2)));
const AWAKE_TAG = 'passage-playback';

// 화면을 켜 둔 채 듣는다. 지원하지 않는 환경이면 조용히 넘어간다
const keepAwake = (on: boolean) => {
  if (Platform.OS === 'web') return;
  (on ? activateKeepAwakeAsync(AWAKE_TAG) : deactivateKeepAwake(AWAKE_TAG)).catch(() => {});
};

export function PassageScreen(props: Props) {
  const { passage, index, count, round, hide, shown, onHide, onToggleLine, onReset, onDone, onBack, rate, reading } = props;
  const insets = useSafeAreaInsets();
  const total = passage.sentences.length;

  const [mode, setMode] = useState<Mode | null>(null);
  const [line, setLine] = useState(0);
  const [resting, setResting] = useState(false);
  // 재생을 멈추거나 새로 시작할 때마다 올려, 이전 재생의 콜백·타이머를 무시한다
  const run = useRef(0);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const scroll = useRef<ComponentRef<typeof ScrollView>>(null);
  const ys = useRef<Record<number, number>>({});

  const clearTimer = () => {
    if (timer.current) clearTimeout(timer.current);
    timer.current = null;
  };

  const finish = () => {
    run.current++;
    clearTimer();
    keepAwake(false);
    setMode(null);
    setResting(false);
  };

  const stop = () => {
    finish();
    stopSpeech();
  };

  const playFrom = (i: number, m: Mode, id: number) => {
    if (id !== run.current) return;
    if (i >= total) return finish();
    setLine(i);
    setResting(false);
    clearTimer();
    // 끝났다는 알림이 오지 않으면 다음 문장으로 넘어간다
    timer.current = setTimeout(() => playFrom(i + 1, m, id), LINE_MAX_MS);
    scroll.current?.scrollTo({ y: Math.max(0, (ys.current[i] ?? 0) - 12), animated: true });
    speak(passage.sentences[i].ja, rate, 'main', (ms) => {
      if (id !== run.current) return;
      clearTimer();
      if (m === 'shadow') setResting(true);
      timer.current = setTimeout(() => playFrom(i + 1, m, id), m === 'shadow' ? restOf(ms) : LINE_GAP_MS);
    });
  };

  const toggle = (m: Mode) => {
    if (mode === m) return stop();
    stop();
    setMode(m);
    keepAwake(true);
    playFrom(0, m, run.current);
  };

  // 앱이 백그라운드로 가면 멈춘다 (iOS의 잠깐의 inactive 상태는 그대로 둔다). 화면을 나갈 때도 모두 정리한다
  useEffect(() => {
    const sub = AppState.addEventListener('change', (state) => {
      if (state !== 'background') return;
      finish();
      releaseSpeech();
    });
    return () => {
      sub.remove();
      run.current++;
      clearTimer();
      keepAwake(false);
      stopSpeech();
    };
  }, []);

  const press = (i: number) => {
    const s = passage.sentences[i];
    const open = !!shown[i];
    if (mode !== null) stop();
    // 누른 뒤에 일본어가 보이는 상태라면 발음도 들려준다
    if (!open || hide === 'ko' || hide === 'none') speak(s.ja, rate);
    if (hide !== 'none') onToggleLine(i);
  };

  const status = mode === null ? ' ' : resting ? `따라 읽어 보세요 · ${line + 1} / ${total}` : `듣는 중 · ${line + 1} / ${total}`;

  return (
    <View style={[styles.root, { paddingTop: insets.top + 8, paddingBottom: Math.max(insets.bottom, 30) }]}>
      <View style={styles.header}>
        <IconButton label="짧은글 목록으로" onPress={onBack} />
        <View style={{ flex: 1, gap: 2 }}>
          <Txt size={16} weight={600}>
            {passage.title}
          </Txt>
          <Txt size={12} color={colors.muted}>
            {`${passage.level} · ${round}회독 · ${total}문장`}
          </Txt>
        </View>
        <Txt size={15} weight={600} tabular>
          {`${index + 1} / ${count}`}
        </Txt>
      </View>

      <ScrollView ref={scroll} style={{ flex: 1 }}>
        <View style={styles.paper}>
          {passage.sentences.map((s, i) => (
            <View key={i} onLayout={(e) => (ys.current[i] = e.nativeEvent.layout.y)}>
              <Row sentence={s} open={!!shown[i]} hide={hide} reading={reading} active={mode !== null && line === i} first={i === 0} onPress={() => press(i)} />
            </View>
          ))}
        </View>
      </ScrollView>

      <View style={{ gap: 6 }}>
        <Txt size={13} weight={600} color={colors.accent} tabular style={{ textAlign: 'center' }}>
          {status}
        </Txt>
        <View style={styles.actions}>
          <PlayButton label="전체 듣기" on={mode === 'all'} onPress={() => toggle('all')} />
          <PlayButton label="따라 읽기" on={mode === 'shadow'} onPress={() => toggle('shadow')} />
        </View>
      </View>

      <View accessibilityRole="radiogroup" accessibilityLabel="가리기 방식" style={styles.segment}>
        {HIDE_OPTIONS.map((o) => {
          const on = o.id === hide;
          return (
            <Pressable key={o.id} accessibilityRole="radio" accessibilityState={{ selected: on }} onPress={() => onHide(o.id)} style={[styles.segBtn, on && styles.segOn]}>
              <Txt size={13} weight={600} color={on ? colors.ink : colors.muted} numberOfLines={2} style={{ textAlign: 'center' }}>
                {o.label}
              </Txt>
            </Pressable>
          );
        })}
      </View>

      <View style={styles.actions}>
        <Btn label="다시 가리기" height={42} size={15} onPress={onReset} style={{ flex: 1 }} />
        <Btn
          label="다 외웠어요"
          height={42}
          size={15}
          primary
          onPress={() => {
            stop();
            onDone();
          }}
          style={{ flex: 1, borderWidth: 0 }}
        />
      </View>
    </View>
  );
}

function PlayButton({ label, on, onPress }: { label: string; on: boolean; onPress: () => void }) {
  return (
    <Pressable accessibilityRole="button" accessibilityLabel={on ? `${label} 멈추기` : label} onPress={onPress} style={({ pressed }) => [styles.play, on && styles.playOn, pressed && { opacity: 0.85 }]}>
      <SpeakerIcon size={18} color={on ? '#FFFFFF' : colors.accent} />
      <Txt size={14} weight={600} color={on ? '#FFFFFF' : colors.ink}>
        {on ? '멈추기' : label}
      </Txt>
    </Pressable>
  );
}

function Row({ sentence, open, hide, reading, active, first, onPress }: { sentence: Sentence; open: boolean; hide: HideMode; reading: ReadingMode; active: boolean; first: boolean; onPress: () => void }) {
  const showJa = open || hide === 'ko' || hide === 'none';
  const showKo = open || hide === 'ja' || hide === 'none';
  // '모두 보기'에서는 숨김이 아니면 항상, 가리기 모드에서는 항상 또는 펼친 문장만
  const showReading = showJa && sentence.reading !== sentence.ja && reading !== 'hidden' && (reading === 'always' || open || hide === 'none');

  return (
    <Pressable accessibilityRole="button" accessibilityState={{ selected: active }} onPress={onPress} style={[styles.row, !first && styles.rowLine, active && styles.rowActive]}>
      {showJa ? (
        <Txt size={16} weight={500} lineHeight={1.5}>
          {sentence.ja}
        </Txt>
      ) : (
        <Hidden label="일본어 문장 · 탭해서 보기" />
      )}
      {showReading ? (
        <Txt size={12} lineHeight={1.4} color={colors.muted}>
          {sentence.reading}
        </Txt>
      ) : null}
      {showKo ? (
        <Txt size={13} lineHeight={1.4} color={colors.muted}>
          {sentence.ko}
        </Txt>
      ) : (
        <Hidden label="한국어 · 탭해서 보기" />
      )}
    </Pressable>
  );
}

function Hidden({ label }: { label: string }) {
  return (
    <View style={styles.hidden}>
      <Txt size={13} lineHeight={1.4} color={colors.muted}>
        {label}
      </Txt>
    </View>
  );
}

const styles = createStyles(() => ({
  root: { flex: 1, paddingHorizontal: 20, gap: 16 },
  header: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  paper: { padding: 6, borderRadius: 20, backgroundColor: colors.white, borderWidth: 1, borderColor: colors.border },
  // 강조 테두리를 늘 2px로 두고 색만 바꿔, 재생 중에도 글자 위치가 흔들리지 않게 한다
  row: { gap: 4, paddingVertical: 9, paddingHorizontal: 10, borderWidth: 2, borderColor: 'transparent', borderRadius: 12 },
  rowLine: { marginTop: 2 },
  rowActive: { borderColor: colors.accent },
  hidden: { alignSelf: 'flex-start', paddingHorizontal: 10, paddingVertical: 4, borderRadius: 8, borderWidth: 1, borderStyle: 'dashed', backgroundColor: colors.hiddenBg, borderColor: colors.hiddenBorder },
  actions: { flexDirection: 'row', gap: 10 },
  play: { flex: 1, minHeight: 40, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8, borderRadius: 14, backgroundColor: colors.white, borderWidth: 1, borderColor: colors.border },
  playOn: { backgroundColor: colors.accent, borderColor: colors.accent },
  segment: { flexDirection: 'row', gap: 4, padding: 4, borderRadius: 14, backgroundColor: colors.segment },
  segBtn: { flex: 1, minHeight: 34, paddingVertical: 6, paddingHorizontal: 4, borderRadius: 11, alignItems: 'center', justifyContent: 'center' },
  segOn: { backgroundColor: colors.white, boxShadow: '0 1px 3px rgba(21,23,28,0.12)' },
}));
