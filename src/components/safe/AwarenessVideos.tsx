"use client";

/**
 * Module 1 — Animated awareness videos.
 *
 * STUB (issue #6): drop the two <3MB clips into /public/videos and wire the
 * <video> players below. Each needs Amharic narration + om/ti subtitle tracks
 * (<track kind="subtitles">), poster images, and a transcript for accessibility.
 */

interface VideoItem {
  id: string;
  title: string;
  src: string; // e.g. "/videos/recognizing-hidden-violence.webm"
}

const VIDEOS: VideoItem[] = [
  { id: "hidden-violence", title: "Recognizing hidden violence", src: "" },
  { id: "rights-reporting", title: "Your rights & safe reporting steps", src: "" },
];

export function AwarenessVideos() {
  return (
    <section>
      <h2 className="text-lg font-bold text-safe-accent">Learn</h2>
      <p className="mt-1 text-sm text-gray-600">
        Short videos in Amharic. Nothing is downloaded or saved to your phone.
      </p>
      <div className="mt-4 space-y-4">
        {VIDEOS.map((v) => (
          <div key={v.id} className="rounded-xl bg-white p-3 shadow-sm">
            <h3 className="mb-2 text-sm font-semibold">{v.title}</h3>
            {v.src ? (
              <video controls preload="none" className="w-full rounded-lg">
                <source src={v.src} type="video/webm" />
                {/* <track kind="subtitles" srcLang="om" src="..." /> */}
              </video>
            ) : (
              <div className="flex aspect-video items-center justify-center rounded-lg bg-gray-100 text-xs text-gray-400">
                Video coming soon (issue #6)
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
