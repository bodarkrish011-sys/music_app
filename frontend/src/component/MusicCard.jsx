import { Play, Heart } from "lucide-react";

function MusicCard() {
  return (
    <div className="group w-48 p-3 rounded-xl bg-neutral-900 hover:bg-neutral-800 transition-colors duration-300 cursor-pointer">
      <div className="relative">
        <img
          src={cover}
          alt="Album cover"
          className="w-full aspect-square object-cover rounded-lg shadow-lg"
        />

        <button className="absolute bottom-2 right-2 p-3 rounded-full bg-green-500 text-black shadow-xl opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 hover:scale-105">
          <Play size={18} fill="currentColor" />
        </button>
      </div>

      <div className="mt-3">
        <h3 className="text-white font-semibold text-sm truncate">
          Song Title
        </h3>
        <p className="text-neutral-400 text-xs truncate">Artist Name</p>
      </div>
    </div>
  );
}

export default MusicCard;
