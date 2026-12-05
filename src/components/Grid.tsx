import { ReactNode } from 'react';
import { LayoutChangeEvent, View } from 'react-native';

const GAP = 12;

// 2열 카드 격자. ScrollView의 contentContainerStyle에 grid를, 카드마다 GridCell을 쓴다
export const grid = { flexDirection: 'row', flexWrap: 'wrap', marginHorizontal: -GAP / 2, rowGap: GAP } as const;

export function GridCell({ children, onLayout }: { children: ReactNode; onLayout?: (e: LayoutChangeEvent) => void }) {
  return (
    <View onLayout={onLayout} style={{ width: '50%', paddingHorizontal: GAP / 2 }}>
      {children}
    </View>
  );
}
