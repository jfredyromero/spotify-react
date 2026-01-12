import { Slider } from "../ui/slider";
import { useEffect, useState, type RefObject } from "react";

interface Props {
	audio: RefObject<HTMLAudioElement>;
}

export const PlayerSoundControl = ({ audio }: Props) => {
	const [currentTime, setCurrentTime] = useState(0);

	useEffect(() => {
		audio.current.addEventListener("timeupdate", handleTimeUpdate);

		return () => {
			audio.current.removeEventListener("timeupdate", handleTimeUpdate);
		};
	}, []);

	const handleTimeUpdate = () => {
		setCurrentTime(audio.current.currentTime);
	};

	const formatTime = (time: number) => {
		if (time == null) return `0:00`;

		const seconds = Math.floor(time % 60);
		const minutes = Math.floor(time / 60);

		return `${minutes}:${seconds.toString().padStart(2, "0")}`;
	};

	const duration = audio?.current?.duration ?? 0;

	return (
		<div className="flex gap-x-3 text-xs pt-1">
			<span className="opacity-50 w-12 text-right">
				{formatTime(currentTime)}
			</span>

			<Slider
				value={[currentTime]}
				max={audio?.current?.duration ?? 0}
				min={0}
				className="w-100"
				onValueChange={(value) => {
					const [newCurrentTime] = value;
					audio.current.currentTime = newCurrentTime;
				}}
			/>

			<span className="opacity-50 w-12">
				{duration ? formatTime(duration) : "0:00"}
			</span>
		</div>
	);
};
