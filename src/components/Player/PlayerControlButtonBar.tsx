import { useCurrentMusic } from "@/hooks/UseCurrentMusic";
import { usePlayerStore } from "@/store/player";
import { Icon } from "@iconify/react";

const PlayerControlButtonBar = () => {
	const { currentMusic, isPlaying, setIsPlaying, setCurrentMusic } =
		usePlayerStore((state) => state);
	const { getNextSong, getPreviousSong } = useCurrentMusic(currentMusic);
	const iconClassName = "w-5 h-5";

	const onPlayPause = () => {
		if (currentMusic.song === null) return;
		setIsPlaying(!isPlaying);
	};

	const onNextSong = () => {
		const nextSong = getNextSong();
		if (nextSong) {
			setCurrentMusic({ ...currentMusic, song: nextSong });
		}
	};

	const onPrevSong = () => {
		const prevSong = getPreviousSong();
		if (prevSong) {
			setCurrentMusic({ ...currentMusic, song: prevSong });
		}
	};

	return (
		<div className="flex justify-center flex-row flex-nowrap items-center gap-4">
			<button
				className="hover:scale-110"
				onClick={onPrevSong}
				title="Previous song"
			>
				<Icon icon="mdi:skip-previous" className={iconClassName} />
			</button>
			<button
				className="bg-white text-black rounded-full p-2 hover:scale-110"
				onClick={onPlayPause}
			>
				{isPlaying ? (
					<Icon icon="mdi:pause" className={iconClassName} />
				) : (
					<Icon icon="mdi:play" className={iconClassName} />
				)}
			</button>
			<button
				className="hover:scale-110"
				onClick={onNextSong}
				title="Next song"
			>
				<Icon icon="mdi:skip-next" className={iconClassName} />
			</button>
		</div>
	);
};

export default PlayerControlButtonBar;
