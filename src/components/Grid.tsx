import { ReactNode } from 'react';
import { LayoutChangeEvent, View } from 'react-native';

const GAP = 12;

// 2열 카드 격자. ScrollView의 style에 gridScroll, contentContainerStyle에 grid를, 카드마다 GridCell을 쓴다.
// 바깥으로 넓히는 음수 여백은 ScrollView 자체에 준다. 내용에 주면 내용이 화면보다 넓어져 iOS에서 좌우로도 끌린다
export const gridScroll = { flex: 1, marginHorizontal: -GAP / 2 } as const;
export const grid = { flexDirection: 'row', flexWrap: 'wrap', rowGap: GAP } as const;

export function GridCell({ children, onLayout }: { children: ReactNode; onLayout?: (e: LayoutChangeEvent) => void }) {
  return (
    <View onLayout={onLayout} style={{ width: '50%', paddingHorizontal: GAP / 2 }}>
      {children}
    </View>
  );
}
