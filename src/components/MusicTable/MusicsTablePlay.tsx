import { type Song } from "@/lib/data";
import { usePlayerStore, type CurrentMusic } from "@/store/player.ts";
import { getPlayListInfoById } from "@/services/ApiService";
import { Icon } from "@iconify/react";

interface Props {
	song: Song;
}

const isNewSongOfAnotherPlaylist = (currentMusic: CurrentMusic, song: Song) => {
	return currentMusic.playlist?.id != song.albumId;
};

const setNewCurrentMusic = (
	song: Song,
	setIsPlaying: (isPlaying: boolean) => void,
	setCurrentMusic: (currentMusic: CurrentMusic) => void
): void => {
	getPlayListInfoById(song.albumId + "")
		.then((data) => {
			const { songs, playlist } = data;
			console.log(data);
			setCurrentMusic({ songs: songs, playlist: playlist, song: song });
		})
		.then(() => {
			setIsPlaying(true);
		});
};

export const MusicsTablePlay = ({ song }: Props) => {
	const { currentMusic, isPlaying, setIsPlaying, setCurrentMusic } =
		usePlayerStore((state) => state);

	const isCurrentSongRunning = (song: Song) => {
		return (
			currentMusic.song?.id == song.id &&
			currentMusic.playlist?.albumId == song.albumId &&
			isPlaying
		);
	};

	const handleClick = (song: Song) => {
		if (isCurrentSongRunning(song)) {
			setIsPlaying(false);
			return;
		}

		if (isNewSongOfAnotherPlaylist(currentMusic, song)) {
			setNewCurrentMusic(song, setIsPlaying, setCurrentMusic);
			return;
		}

		// the playlist is the same, but the song is different
		if (currentMusic.song?.id !== song.id) {
			setCurrentMusic({
				songs: currentMusic.songs,
				playlist: currentMusic.playlist,
				song: song,
			});
		}
		setIsPlaying(true);
	};

	const className = "hover:scale-125 w-5 h-5";
	return (
		<button
			className="text-white cursor-pointer"
			onClick={() => handleClick(song)}
		>
			{isCurrentSongRunning(song) ? (
				<Icon icon="mdi:pause" className={className} />
			) : (
				<Icon icon="mdi:play" className={className} />
			)}
		</button>
	);
};
