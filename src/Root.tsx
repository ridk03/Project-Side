import {Composition, Folder} from 'remotion';
import {AnimatedBars} from './AnimatedBars';
import {chartSchema} from './chart';

export function Root() {
  return (
    <Folder name="Templates">
      <Composition
        id="AnimatedBars"
        component={AnimatedBars}
        schema={chartSchema}
        width={1280}
        height={720}
        fps={60}
        durationInFrames={330}
        defaultProps={{
          title: 'Pesanan mingguan',
          subtitle: 'Data contoh untuk demonstrasi animasi',
          unit: 'Pesanan',
          bars: [
            {label: 'Senin', value: 32},
            {label: 'Selasa', value: 48},
            {label: 'Rabu', value: 40},
            {label: 'Kamis', value: 66},
            {label: 'Jumat', value: 80},
          ],
        }}
      />
    </Folder>
  );
}
