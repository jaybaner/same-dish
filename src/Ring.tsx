import Svg, { Circle, Path } from 'react-native-svg';
import { C } from './theme';

/** The plate. The whole ring is the dish as usual, and the red slice is what one change takes away. */
export function Ring({ share, size, back, pop = 1 }: { share: number; size: number; back: string; pop?: number }) {
  const a = Math.min(0.999, Math.max(0.0001, share)) * 2 * Math.PI;
  const x = 50 + 50 * Math.sin(a);
  const y = 50 - 50 * Math.cos(a);
  const mid = a / 2;
  const wedge = `M50 50 L50 0 A50 50 0 ${a > Math.PI ? 1 : 0} 1 ${x} ${y} Z`;
  return (
    <Svg width={size} height={size} viewBox="-9 -9 118 118" accessible={false}>
      <Circle cx={50} cy={50} r={50} fill="#fff" />
      <Path d={wedge} fill={back} />
      <Path d={wedge} fill={C.chili} transform={`translate(${8 * pop * Math.sin(mid)} ${-8 * pop * Math.cos(mid)})`} />
      <Circle cx={50} cy={50} r={34} fill={back} />
    </Svg>
  );
}
