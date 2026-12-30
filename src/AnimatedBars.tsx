import {AbsoluteFill, Easing, interpolate, useCurrentFrame, useVideoConfig} from 'remotion';
import {chartMax, formatValue, type ChartProps} from './chart';

type BarProps = ChartProps['bars'][number] & {index: number; maximum: number};
const AnimatedBar = ({index, label, value, maximum}: BarProps) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const start = (0.45 + index * 0.2) * fps;
  const progress = interpolate(frame, [start, start + 1.25 * fps], [0, 1], {
    extrapolateLeft: 'clamp', extrapolateRight: 'clamp',
    easing: Easing.bezier(0.22, 1, 0.36, 1),
  });
  const height = (value / maximum) * 310 * progress;
  return (
    <div style={{flex: 1, minWidth: 0, height: 380, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'flex-end'}}>
      <div style={{color: '#ecfdf5', fontSize: 25, lineHeight: 1, fontWeight: 700, paddingBottom: 10, opacity: progress > 0 ? 1 : 0, fontVariantNumeric: 'tabular-nums'}}>
        {formatValue(Math.round(value * progress))}
      </div>
      <div style={{width: 112, height, borderRadius: '11px 11px 2px 2px', background: index === 4 ? 'linear-gradient(180deg,#5eead4,#0d9488)' : 'linear-gradient(180deg,#64a4ff,#3457d9)'}} />
      <div style={{height: 1, width: '100%', backgroundColor: '#334155'}} />
      <div style={{width: '100%', paddingTop: 14, height: 48, textAlign: 'center', fontSize: 20, fontWeight: 600, color: '#b8c7dc', overflowWrap: 'anywhere', lineHeight: 1.08, boxSizing: 'border-box'}}>{label}</div>
    </div>
  );
};

export const AnimatedBars = ({title, subtitle, unit, bars}: ChartProps) => {
  const maximum = chartMax(bars.map((bar) => bar.value));
  return (
    <AbsoluteFill style={{background: 'radial-gradient(ellipse at 95% 0%, #193854, #101828 60%)', fontFamily: 'Arial, sans-serif', padding: '52px 72px', color: '#f8fafc'}}>
      <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 18, fontSize: 16, fontWeight: 700, letterSpacing: 3, color: '#5eead4'}}>
        <span>PROJECT SIDE / MOTION DATA</span>
        <span style={{letterSpacing: 1, color: '#a2b5cb'}}>{unit}</span>
      </div>
      <div style={{fontSize: 48, fontWeight: 800, letterSpacing: -1.6, lineHeight: 1.12, overflowWrap: 'anywhere'}}>{title}</div>
      <div style={{fontSize: 22, lineHeight: 1.2, color: '#a2b5cb', marginTop: 8, overflowWrap: 'anywhere'}}>{subtitle}</div>
      <div style={{position: 'absolute', left: 72, right: 72, bottom: 88, height: 380, display: 'flex', alignItems: 'flex-end'}}>
        <div style={{position: 'relative', width: 112, height: 380, flexShrink: 0}}>
          {[0, 1, 2, 3, 4].map((tick) => <div key={tick} style={{position: 'absolute', right: 12, bottom: 49 + tick * 77.5 - 8, color: '#8ba1ba', fontSize: 16, fontVariantNumeric: 'tabular-nums'}}>{formatValue(Math.round(maximum * tick / 4))}</div>)}
        </div>
        <div style={{flex: 1, position: 'relative', height: 380, display: 'flex', alignItems: 'flex-end'}}>
          {[1, 2, 3, 4].map((tick) => <div key={tick} style={{position: 'absolute', left: 0, right: 0, bottom: 49 + tick * 77.5, height: 1, backgroundColor: '#2d4057'}} />)}
          <div style={{display: 'flex', flex: 1, position: 'relative', alignItems: 'flex-end'}}>{bars.map((bar, index) => <AnimatedBar key={index} {...bar} index={index} maximum={maximum} />)}</div>
        </div>
      </div>
      <div style={{position: 'absolute', left: 72, right: 72, bottom: 42, height: 1, backgroundColor: '#334155'}} />
      <div style={{position: 'absolute', left: 72, bottom: 14, fontSize: 14, color: '#8ba1ba'}}>ANIMATED CHART · 01</div>
    </AbsoluteFill>
  );
};
