import { useState } from "react";
import { Play } from "lucide-react";

type VideoEmbedProps = {
  /** YouTube video id, e.g. "dQw4w9WgXcQ". Empty string = not uploaded yet. */
  youtubeId: string;
  title: string;
};

export function VideoEmbed({ youtubeId, title }: VideoEmbedProps) {
  const [playing, setPlaying] = useState(false);

  if (!youtubeId) {
    return (
      <div className="relative flex h-full flex-col items-center justify-center gap-5 p-6 text-center">
        <span className="bg-gold flex h-16 w-16 items-center justify-center rounded-full text-primary-foreground sm:h-20 sm:w-20">
          <Play className="ml-1 h-8 w-8" />
        </span>
        <p className="max-w-sm text-sm text-muted-foreground sm:text-base">
          The full session film is being uploaded right now. It plays here, free, the moment it goes live.
        </p>
      </div>
    );
  }

  if (playing) {
    return (
      <iframe
        className="absolute inset-0 h-full w-full"
        src={`https://www.youtube-nocookie.com/embed/${youtubeId}?autoplay=1&rel=0`}
        title={title}
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
        allowFullScreen
      />
    );
  }

  return (
    <button
      type="button"
      onClick={() => setPlaying(true)}
      className="group absolute inset-0 flex flex-col items-center justify-center gap-5 p-6 text-center"
    >
      <span className="bg-gold flex h-16 w-16 items-center justify-center rounded-full text-primary-foreground transition group-hover:scale-110 sm:h-20 sm:w-20">
        <Play className="ml-1 h-8 w-8" />
      </span>
      <span className="text-xs uppercase tracking-[0.25em] text-primary sm:text-sm">
        Play the full session
      </span>
    </button>
  );
}
