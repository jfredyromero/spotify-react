import { useCurrentMusic } from "@/hooks/UseCurrentMusic";
import { useEffect, useRef } from "react";
import { usePlayerStore } from "@/store/player";
import PlayerCurrentSong from "./PlayerCurrentSong";
import PlayerControlButtonBar from "./PlayerControlButtonBar";
import { PlayerVolumeControl } from "./PlayerVolumeControl";
import { PlayerSoundControl } from "./PlayerSoundControl";

const Player = () => {
	const { currentMusic, isPlaying, volume, setCurrentMusic } = usePlayerStore(
		(state) => state
	);
	const audioRef = useRef<HTMLAudioElement>(null!);
	const { getNextSong } = useCurrentMusic(currentMusic);

	useEffect(() => {
		if (!currentMusic.song) {
			return;
		}
		isPlaying ? play() : audioRef.current!!.pause();
	}, [isPlaying]);

	useEffect(() => {
		audioRef.current!.volume = volume;
	}, [volume]);

	useEffect(() => {
		const { song, playlist } = currentMusic;
		if (song) {
			audioRef.current!.src = `/music/${playlist?.id}/0${song.id}.mp3`;
			play();
		}
	}, [currentMusic]);

	const play = () => {
		audioRef
			.current!.play()
			.catch((e) => console.log("error playing: ", e));
	};

	function onNextSong() {
		const nextSong = getNextSong();
		if (nextSong) {
			setCurrentMusic({ ...currentMusic, song: nextSong });
		}
	}

	return (
		<div className="flex flex-row justify-between w-full h-full px-1 z-50">
			<div className="w-50">
				<PlayerCurrentSong {...currentMusic.song} />
			</div>

			<div className="flex justify-center flex-col items-center">
				<PlayerControlButtonBar />
				<PlayerSoundControl audio={audioRef} />
				<audio ref={audioRef} onEnded={onNextSong} />
			</div>

			<div className="grid place-content-center">
				<PlayerVolumeControl />
			</div>
		</div>
	);
};

export default Player;
