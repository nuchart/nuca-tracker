import {
  Heart,
} from "lucide-react";

export default function Footer() {
  return (
    <footer className="mt-16 border-t border-slate-800 pt-10 pb-8">

      <div className="mx-auto max-w-3xl text-center">

        {/* Logo */}
        <h2 className="text-2xl font-bold text-white">
          Nuchart Streams
        </h2>

        <p className="mt-2 text-slate-400">
          Spotify Performance Tracker for Nuca
        </p>

        {/* Made With */}
        <div className="mt-8 flex items-center justify-center gap-2 text-sm text-slate-500">

          <span>Made with</span>

          <Heart
            size={15}
            className="fill-red-500 text-red-500"
          />

          <span>for Nuca Fans</span>

        </div>

        <p className="mt-4 text-xs text-slate-600">
          © 2026 Nuchart Streams. All rights reserved.
        </p>

      </div>

    </footer>
  );
}