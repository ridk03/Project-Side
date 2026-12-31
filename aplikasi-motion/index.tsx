import {AbsoluteFill, Composition, interpolate, registerRoot, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {z} from 'zod';

const schema = z.object({
  judul: z.string().trim().min(1).max(16),
  subjudul: z.string().trim().min(1).max(36),
});

function Intro({judul, subjudul}: z.infer<typeof schema>) {
  const frame = useCurrentFrame();
  const {fps, durationInFrames} = useVideoConfig();
  const masuk = spring({frame, fps, config: {damping: 16}});
  const keluar = interpolate(frame, [durationInFrames - 24, durationInFrames - 1], [1, 0], {
    extrapolateLeft: 'clamp',
  });

  return (
    <AbsoluteFill style={{background: 'radial-gradient(circle at 24% 50%, #203457, #080c19 70%)'}}>
      <AbsoluteFill style={{opacity: keluar, justifyContent: 'center', fontFamily: 'sans-serif'}}>
        <svg width="560" height="720" viewBox="-280 -360 560 720" style={{position: 'absolute'}}>
          {Array.from({length: 14}, (_, i) => (
            <ellipse key={i} rx="202" ry="82" fill="none" strokeWidth="3"
              stroke={i % 3 === 0 ? '#ff9978' : '#6fffe2'}
              transform={`rotate(${frame * 0.65 + i * 13}) scale(${masuk * (1 - i * 0.032)})`} />
          ))}
        </svg>
        <div style={{marginLeft: 560, color: 'white', transform: `translateY(${(1 - masuk) * 90}px)`, opacity: masuk}}>
          <div style={{fontWeight: 800, fontSize: Math.min(92, 640 / judul.length)}}>{judul}</div>
          <div style={{color: '#6fffe2', fontSize: 28, marginTop: 14,
            opacity: spring({frame: frame - 18, fps, config: {damping: 22}})}}>{subjudul}</div>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
}

registerRoot(() => (
  <Composition id="Intro" component={Intro} schema={schema}
    width={1280} height={720} fps={60} durationInFrames={240}
    defaultProps={{judul: 'Motion', subjudul: 'Ide dalam gerak'}} />
));
