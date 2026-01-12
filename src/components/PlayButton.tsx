import { usePlayerStore } from "@/store/player";
import { getPlayListInfoById } from "@/services/ApiService";
import { Icon } from "@iconify/react";

interface Props {
	id: string;
	size?: string;
}

const PlayButton = ({ id, size = "small" }: Props) => {
	const { currentMusic, isPlaying, setIsPlaying, setCurrentMusic } =
		usePlayerStore((state) => state);

	const isPlayingPlaylist = isPlaying && currentMusic?.playlist?.id === id;
	const isThisPlaylistInStore = currentMusic?.playlist?.id === id;

	const handleClick = () => {
		if (isThisPlaylistInStore) {
			setIsPlaying(!isPlaying);
			return;
		}

		getPlayListInfoById(id.replace("_more", "").replace("_side", ""))
			.then((data) => {
				const { songs, playlist } = data;
				setCurrentMusic({
					songs: songs,
					playlist: playlist,
					song: songs[0],
				});
			})
			.then(() => {
				setIsPlaying(true);
			});
	};

	const iconClassName = size === "small" ? "w-4 h-4" : "w-10 h-10";

	return (
		<button
			onClick={handleClick}
			className="card-play-button rounded-full text-black bg-green-500 p-2 hover:scale-105 transition hover:bg-green-400 cursor-pointer"
		>
			{isPlayingPlaylist ? (
				<Icon className={iconClassName} icon="mdi:pause" />
			) : (
				<Icon className={iconClassName} icon="mdi:play" />
			)}
		</button>
	);
};

export default PlayButton;
