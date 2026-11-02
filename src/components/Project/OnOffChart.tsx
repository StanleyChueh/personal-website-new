import classNames from 'classnames';
import {FC, memo, useState} from 'react';

// From Experiments/KalmanStudy/robust_evaluation/e07_vision_only_on_off (make_on_off_chart.py): formation RMSE in metres, one value per run.
const rows = [
  {label: 'Heavy rain', on: [2.08, 2.59], off: [4.19, 4.29]},
  {label: 'Night', on: [3.52, 4.25], off: [7.67, 8.26]},
  {label: 'Night + rain', on: [3.27, 4.04], off: [6.38, 7.68]},
  {label: 'Dark storm', on: [3.18, 3.88], off: [6.55, 7.6]},
  {label: 'Clear, speed changes', on: [8.46, 9.12, 7.44], off: [18.43, 10.39, 7.82]},
  {label: 'Huge waves', on: [891.13, 3.55], off: [6.92, 7.6]},
  {label: 'Huge waves, speed changes', on: [14.73, 100.66, 14.13], off: [105.56, 15.53, 80.91]},
];
const TICKS = [
  {value: 2, always: true},
  {value: 5, always: false},
  {value: 10, always: true},
  {value: 20, always: false},
  {value: 50, always: false},
  {value: 100, always: true},
  {value: 200, always: false},
  {value: 500, always: false},
  {value: 1000, always: true},
];
const MIN = Math.log10(1.6);
const MAX = Math.log10(1300);
const ON = '#199e70';
const OFF = '#3987e5';
const position = (value: number) => `${(100 * (Math.log10(value) - MIN)) / (MAX - MIN)}%`;
const DEFAULT_HINT = 'Each mark is one run. Hover or tap a mark for its value.';

const Mark: FC<{value: number; label: string; kalman: boolean; onShow: (text: string) => void}> = memo(
  ({value, label, kalman, onShow}) => {
    const text = `${label}, Kalman ${kalman ? 'ON' : 'OFF'}: ${value.toFixed(2)} m`;
    return (
      <button
        aria-label={text}
        className={classNames(
          'absolute flex h-6 w-6 -translate-x-1/2 -translate-y-1/2 items-center justify-center',
          kalman ? 'top-[30%]' : 'top-[70%]',
        )}
        onClick={() => onShow(text)}
        onFocus={() => onShow(text)}
        onMouseEnter={() => onShow(text)}
        style={{left: position(value)}}
        type="button">
        <span
          className={classNames(
            'block ring-2 ring-neutral-900',
            kalman ? 'h-3 w-3 rounded-full' : 'h-2.5 w-2.5 rotate-45',
          )}
          style={{backgroundColor: kalman ? ON : OFF}}
        />
      </button>
    );
  },
);
Mark.displayName = 'Mark';

const OnOffChart: FC = memo(() => {
  const [hint, setHint] = useState(DEFAULT_HINT);
  return (
    <figure className="space-y-3">
      <figcaption className="space-y-2">
        <p className="text-lg font-semibold text-white">
          Kalman about halves the error in rain and darkness. Huge waves are unsolved.
        </p>
        <div className="flex flex-wrap items-center gap-x-5 gap-y-1 text-sm text-neutral-300">
          <span className="flex items-center gap-2">
            <span className="h-3 w-3 rounded-full" style={{backgroundColor: ON}} />
            Kalman ON
          </span>
          <span className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 rotate-45" style={{backgroundColor: OFF}} />
            Kalman OFF
          </span>
          <span aria-live="polite" className="text-neutral-400">
            {hint}
          </span>
        </div>
      </figcaption>
      <div onMouseLeave={() => setHint(DEFAULT_HINT)}>
        {rows.map(row => (
          <div
            className="grid grid-cols-1 items-center border-b border-neutral-800 py-1 sm:grid-cols-[11rem_1fr] sm:gap-3"
            key={row.label}>
            <span className="text-sm text-neutral-200">{row.label}</span>
            <div className="relative h-12">
              <span className="absolute inset-y-0 w-px bg-neutral-500" style={{left: position(10)}} />
              {row.on.map((value, index) => (
                <Mark kalman key={`on-${index}`} label={row.label} onShow={setHint} value={value} />
              ))}
              {row.off.map((value, index) => (
                <Mark kalman={false} key={`off-${index}`} label={row.label} onShow={setHint} value={value} />
              ))}
            </div>
          </div>
        ))}
        <div className="grid grid-cols-1 sm:grid-cols-[11rem_1fr] sm:gap-3">
          <span className="hidden sm:block" />
          <div className="relative h-6 text-xs text-neutral-400">
            {TICKS.map(tick => (
              <span
                className={classNames(
                  'absolute top-1 -translate-x-1/2',
                  tick.value === 10 && 'font-semibold text-neutral-200',
                  !tick.always && 'hidden sm:block',
                )}
                key={tick.value}
                style={{left: position(tick.value)}}>
                {tick.value}
              </span>
            ))}
          </div>
        </div>
      </div>
      <p className="text-sm text-neutral-400">
        Formation RMSE per run in metres, on a log scale. Lower is better; the vertical line marks 10 m. Both methods
        are vision-only. The detector was trained and tested on the same simulated weather.
      </p>
      <details className="text-sm text-neutral-300">
        <summary className="cursor-pointer text-neutral-400 hover:text-white">View the numbers</summary>
        <div className="mt-2 overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-neutral-700 text-left text-neutral-400">
                <th className="py-1.5 pr-4 font-semibold">Condition</th>
                <th className="py-1.5 pr-4 text-right font-semibold">Kalman ON (m)</th>
                <th className="py-1.5 text-right font-semibold">Kalman OFF (m)</th>
              </tr>
            </thead>
            <tbody>
              {rows.map(row => (
                <tr className="border-b border-neutral-800" key={row.label}>
                  <td className="py-1.5 pr-4">{row.label}</td>
                  <td className="py-1.5 pr-4 text-right">{row.on.join(' / ')}</td>
                  <td className="py-1.5 text-right">{row.off.join(' / ')}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </details>
    </figure>
  );
});

OnOffChart.displayName = 'OnOffChart';
export default OnOffChart;
