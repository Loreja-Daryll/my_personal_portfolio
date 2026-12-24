import { Play } from 'lucide-react';

export default function PlayIcon({ size }: { size: number }) {
  return (
    <span className="play" style={{ width: size, height: size }} aria-hidden="true">
      <Play size={size * 0.38} fill="currentColor" strokeWidth={0} />
    </span>
  );
}
