interface SoundWaveProps {
  isPlaying: boolean;
  className?: string;
}

export function SoundWave({ isPlaying, className = '' }: SoundWaveProps) {
  return (
    <span
      className={`inline-flex items-end gap-[3px] h-4 ${className}`}
      aria-hidden="true"
    >
      <span
        className={`w-[3px] h-full rounded-full bg-current ${
          isPlaying ? 'animate-wave-1' : 'scale-y-50 origin-bottom'
        }`}
      />
      <span
        className={`w-[3px] h-full rounded-full bg-current ${
          isPlaying ? 'animate-wave-2' : 'scale-y-75 origin-bottom'
        }`}
      />
      <span
        className={`w-[3px] h-full rounded-full bg-current ${
          isPlaying ? 'animate-wave-3' : 'scale-y-40 origin-bottom'
        }`}
      />
      <span
        className={`w-[3px] h-full rounded-full bg-current ${
          isPlaying ? 'animate-wave-4' : 'scale-y-60 origin-bottom'
        }`}
      />
    </span>
  );
}
