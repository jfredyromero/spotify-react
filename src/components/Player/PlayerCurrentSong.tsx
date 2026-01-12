import type { Song } from "@/lib/data";

const PlayerCurrentSong = ({ image, title, artists }: Song) => {
	return (
		<div className="flex items-center h-full gap-5 relative overflow-hidden">
			{image && (
				<picture className="w-16 h-16 bg-zinc-800 rounded-md shadow-lg overflow-hidden">
					<img src={image} alt={title} />
				</picture>
			)}
			<div className="flex flex-col">
				<h3 className="font-semibold text-sm block">{title}</h3>
				<span className="text-xs opacity-80">
					{artists?.join(", ")}
				</span>
			</div>
		</div>
	);
};

export default PlayerCurrentSong;
