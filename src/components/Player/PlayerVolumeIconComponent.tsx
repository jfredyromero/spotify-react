import { usePlayerStore } from "@/store/player";
import { Icon } from "@iconify/react";

export const PlayerVolumeIconComponent = () => {
	const volume = usePlayerStore((state) => state.volume);
	const iconClassName = "w-5 h-5";

	return (
		<>
			{volume <= 0 && (
				<Icon icon="mdi:volume-variant-off" className={iconClassName} />
			)}
			{volume > 0 && volume < 0.3 && (
				<Icon icon="mdi:volume-low" className={iconClassName} />
			)}
			{volume >= 0.3 && volume < 0.7 && (
				<Icon icon="mdi:volume-medium" className={iconClassName} />
			)}
			{volume >= 0.7 && (
				<Icon icon="mdi:volume-high" className={iconClassName} />
			)}
		</>
	);
};
