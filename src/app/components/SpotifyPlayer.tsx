import { useMemo, useState } from 'react';
import { ExternalLink, Music2, Shuffle, X } from 'lucide-react';
import { Button } from './ui/button';

const playlistId = '299ErNIPI1CG5jZKgGSj3e';

const moodNotes = [
  'Modo despecho activado.',
  'Una canción triste, una mesa lista.',
  'Ponle soundtrack al corazón roto.',
  'Ideal para reservar con drama elegante.',
];

export function SpotifyPlayer() {
  const [isOpen, setIsOpen] = useState(false);
  const [noteIndex, setNoteIndex] = useState(0);

  const moodNote = useMemo(() => moodNotes[noteIndex % moodNotes.length], [noteIndex]);

  return (
    <>
      <div className="fixed bottom-4 right-4 z-40 sm:bottom-5 sm:right-5">
        <Button
          type="button"
          size="icon"
          aria-label={isOpen ? 'Minimizar música del desamor' : 'Abrir música del desamor'}
          onClick={() => setIsOpen((value) => !value)}
          className="h-12 w-12 rounded-full border border-red-400/40 bg-black/85 text-red-100 shadow-[0_0_35px_rgba(220,38,38,0.28)] backdrop-blur-md hover:bg-red-950/80 sm:h-14 sm:w-14"
        >
          <Music2 className="h-5 w-5 text-red-400" />
        </Button>
      </div>

      <div
        className={`fixed bottom-18 left-3 right-3 z-40 overflow-hidden rounded-3xl border border-red-900/50 bg-black/92 shadow-[0_18px_65px_rgba(0,0,0,0.45)] backdrop-blur-xl transition-all duration-300 sm:bottom-20 sm:left-auto sm:right-4 sm:w-[340px] ${
          isOpen
            ? 'translate-y-0 opacity-100 pointer-events-auto'
            : 'translate-y-3 opacity-0 pointer-events-none'
        }`}
      >
        <div className="flex items-center justify-between gap-3 border-b border-red-900/40 px-4 py-3">
          <div className="min-w-0">
            <p className="truncate text-sm font-semibold text-red-300">Música del Desamor</p>
            <p className="truncate text-xs text-gray-400">{moodNote}</p>
          </div>

          <div className="flex items-center gap-1">
            <Button
              type="button"
              variant="ghost"
              size="icon"
              aria-label="Cambiar ambiente"
              onClick={() => setNoteIndex((value) => value + 1)}
              className="text-gray-400 hover:text-white"
            >
              <Shuffle className="h-4 w-4" />
            </Button>
            <Button
              type="button"
              variant="ghost"
              size="icon"
              aria-label="Cerrar reproductor"
              onClick={() => setIsOpen(false)}
              className="text-gray-400 hover:text-white"
            >
              <X className="h-4 w-4" />
            </Button>
          </div>
        </div>

        <div className="p-3">
          <iframe
            title="Playlist Corazón Roto en Spotify"
            src={`https://open.spotify.com/embed/playlist/${playlistId}?utm_source=generator&theme=0`}
            width="100%"
            height="152"
            allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
            loading="lazy"
            className="rounded-2xl"
          />

          <div className="mt-3 flex items-center justify-between gap-3 rounded-2xl border border-red-900/30 bg-red-950/20 p-3 text-xs text-gray-300">
            <p>Si ya empezó a sonar, debería seguir mientras navegas en la app.</p>
            <a
              href="https://open.spotify.com/playlist/299ErNIPI1CG5jZKgGSj3e?si=0c8274781d634e30"
              target="_blank"
              rel="noreferrer"
              className="inline-flex shrink-0 items-center gap-1 text-red-300 hover:text-red-200"
            >
              Abrir
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </div>
    </>
  );
}
