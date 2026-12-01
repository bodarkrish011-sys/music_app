// MusicList.jsx
import { useEffect, useState } from "react";
import axios from "axios";
import MusicCard from "./MusicCard";

function MusicList() {
  const [songs, setSongs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchSongs = async () => {
      try {
        const res = await axios.get("http://localhost:5000/api/songs");
        setSongs(res.data);
      } catch (err) {
        setError("Could not load songs");
      } finally {
        setLoading(false);
      }
    };

    fetchSongs();
  }, []);

  if (loading) return <p className="text-white p-6">Loading...</p>;
  if (error) return <p className="text-red-500 p-6">{error}</p>;

  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4 p-6">
      {songs.map((song) => (
        <MusicCard
          key={song._id}
          title={song.title}
          artist={song.artist}
          cover={song.coverUrl}
        />
      ))}
    </div>
  );
}

export default MusicList;
