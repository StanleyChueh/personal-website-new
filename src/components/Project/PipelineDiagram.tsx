import {ArrowDownIcon, ArrowRightIcon} from '@heroicons/react/24/outline';
import {FC, Fragment, memo} from 'react';

const steps = [
  {name: 'Camera', detail: 'One forward view from each follower'},
  {name: 'YOLOv8', detail: "Finds the leader's bounding box"},
  {name: 'Kalman filter', detail: 'Estimates range and leader speed, and predicts when the box is missing'},
  {name: 'Controller', detail: 'Sets throttle and steering to hold the slot'},
];
const notUsed = ['Leader speed', 'Leader position', 'Speed sensor', 'Heading', 'GPS position'];

const PipelineDiagram: FC = memo(() => (
  <div className="space-y-3">
    <div className="flex flex-col items-stretch gap-2 md:flex-row md:items-center">
      {steps.map((step, index) => (
        <Fragment key={step.name}>
          {index > 0 && (
            <div className="flex shrink-0 justify-center text-orange-400">
              <ArrowRightIcon aria-hidden className="hidden h-5 w-5 md:block" />
              <ArrowDownIcon aria-hidden className="h-5 w-5 md:hidden" />
            </div>
          )}
          <div className="flex-1 self-stretch rounded-lg border border-neutral-700 bg-neutral-800/60 p-3">
            <p className="font-semibold text-white">{step.name}</p>
            <p className="mt-1 text-sm text-neutral-300">{step.detail}</p>
          </div>
        </Fragment>
      ))}
    </div>
    <p className="rounded-lg border border-dashed border-orange-400/60 px-3 py-2 text-center text-sm text-neutral-300">
      Throttle commands feed back into the filter, so it can tell the boat&apos;s own motion from the leader&apos;s
    </p>
    <div className="flex flex-wrap items-center gap-2 pt-1 text-sm">
      <span className="text-neutral-400">Not used:</span>
      {notUsed.map(item => (
        <span className="rounded-full border border-neutral-700 px-2.5 py-0.5 text-neutral-300" key={item}>
          {item}
        </span>
      ))}
    </div>
  </div>
));

PipelineDiagram.displayName = 'PipelineDiagram';
export default PipelineDiagram;
