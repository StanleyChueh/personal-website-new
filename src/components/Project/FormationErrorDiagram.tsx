import {FC, memo} from 'react';

const INK = '#e5e5e5';
const MUTED = '#a3a3a3';
const SLOT = '#d4d4d4';
const ERROR = '#fb923c';

const FormationErrorDiagram: FC = memo(() => (
  <div className="grid grid-cols-1 items-center gap-6 md:grid-cols-2">
    <svg
      aria-label="Top view: the leader at the front, two assigned slots behind it, and each follower a short distance from its slot"
      className="w-full rounded-lg bg-neutral-800/60"
      role="img"
      viewBox="0 0 420 320">
      <path d="M210 62 L92 214 M210 62 L328 214" fill="none" stroke={MUTED} strokeDasharray="5 6" strokeWidth="1.5" />
      <path d="M92 214 H328" fill="none" stroke={MUTED} strokeDasharray="5 6" strokeWidth="1.5" />
      <path d="M210 36 L194 72 H226 Z" fill="#ea580c" />
      <text fill={INK} fontSize="18" fontWeight="600" x="236" y="62">
        Leader
      </text>
      <circle cx="92" cy="214" fill="none" r="17" stroke={SLOT} strokeWidth="2.5" />
      <circle cx="328" cy="214" fill="none" r="17" stroke={SLOT} strokeWidth="2.5" />
      <text fill={MUTED} fontSize="16" textAnchor="middle" x="210" y="206">
        assigned slots
      </text>
      <path d="M92 214 L60 264 M328 214 L350 246" fill="none" stroke={ERROR} strokeWidth="3.5" />
      <circle cx="60" cy="264" fill="#fafafa" r="10" />
      <circle cx="350" cy="246" fill="#fafafa" r="10" />
      <text fill={ERROR} fontSize="20" fontWeight="700" x="88" y="256">
        e₁
      </text>
      <text fill={ERROR} fontSize="20" fontWeight="700" textAnchor="end" x="326" y="256">
        e₂
      </text>
      <text fill={INK} fontSize="16" x="30" y="298">
        Follower
      </text>
      <text fill={INK} fontSize="16" textAnchor="end" x="392" y="284">
        Follower
      </text>
    </svg>
    <div className="space-y-3">
      <p>
        Each follower has an assigned slot <strong className="text-white">22 m behind</strong> and{' '}
        <strong className="text-white">13 m to the side</strong> of the leader, and the slots move with it. The error is
        how far the followers are from their slots:
      </p>
      <p className="rounded-lg bg-neutral-800/60 px-4 py-3 text-center font-mono text-white">
        error = √((e₁² + e₂²) / 2)
      </p>
      <p className="text-sm text-neutral-400">
        RMSE is that error averaged over the run after start-up. The formation counts as broken above 10 m. Positions
        come from the simulator and are used for scoring only; the boats never see them.
      </p>
    </div>
  </div>
));

FormationErrorDiagram.displayName = 'FormationErrorDiagram';
export default FormationErrorDiagram;
