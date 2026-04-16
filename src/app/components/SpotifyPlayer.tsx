import { useMemo, useState } from 'react';
import { Music2, Shuffle, ExternalLink, X } from 'lucide-react';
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
  const moodNote = useMemo(
    () => moodNotes[Math.floor(Math.random() * moodNotes.length)],
    [isOpen],
  );

  return (
    <>
      <div className="fixed right-4 bottom-4 z-40">
        <Button
          type="button"
          onClick={() => setIsOpen((value) => !value)}
          className="h-14 rounded-full border border-red-400/40 bg-black/80 px-5 text-red-100 shadow-[0_0_35px_rgba(220,38,38,0.28)] backdrop-blur-md hover:bg-red-950/80"
        >
          <Music2 className="w-5 h-5 text-red-400" />
          <span className="font-semibold">Música del Desamor</span>
        </Button>
      </div>

      {isOpen && (
        <div className="fixed right-4 bottom-22 z-40 w-[min(92vw,380px)] overflow-hidden rounded-3xl border border-red-900/50 bg-black/90 shadow-[0_18px_65px_rgba(0,0,0,0.45)] backdrop-blur-xl">
          <div className="border-b border-red-900/40 bg-gradient-to-r from-red-950/80 via-black to-red-950/70 p-5">
            <div className="flex items-start justify-between gap-4">
              <div>
                <div className="mb-2 flex items-center gap-2 text-red-400">
                  <Shuffle className="w-4 h-4" />
                  <span className="text-xs uppercase tracking-[0.3em]">Playlist</span>
                </div>
                <h3 className="text-lg font-bold text-white">Banda sonora para la cita</h3>
                <p className="mt-1 text-sm text-gray-300">{moodNote}</p>
              </div>

              <Button
                type="button"
                variant="ghost"
                size="icon"
                onClick={() => setIsOpen(false)}
                className="text-gray-400 hover:text-white"
              >
                <X className="w-4 h-4" />
              </Button>
            </div>
          </div>

          <div className="p-4">
            <iframe
              title="Playlist Corazón Roto en Spotify"
              src={`https://open.spotify.com/embed/playlist/${playlistId}?utm_source=generator&theme=0`}
              width="100%"
              height="352"
              allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
              loading="lazy"
              className="rounded-2xl"
            />

            <div className="mt-4 flex items-center justify-between gap-3 rounded-2xl border border-red-900/30 bg-red-950/20 p-3 text-sm text-gray-300">
              <p>Spotify controla la cola y la reproducción según tu cuenta y dispositivo.</p>
              <a
                href="https://open.spotify.com/playlist/299ErNIPI1CG5jZKgGSj3e?si=0c8274781d634e30"
                target="_blank"
                rel="noreferrer"
                className="inline-flex shrink-0 items-center gap-2 text-red-300 hover:text-red-200"
              >
                Abrir
                <ExternalLink className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
