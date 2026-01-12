import type { Song } from "@/lib/data";
import { usePlayerStore } from "@/store/player";
import { Icon } from "@iconify/react";
import { MusicsTablePlay } from "./MusicsTablePlay";

interface Props {
	songs: Song[];
}

const MusicsTable = ({ songs }: Props) => {
	const { currentMusic } = usePlayerStore((state) => state);
	const { song, playlist } = currentMusic;
	const isCurrentSong = (currentSong: Song) => {
		return (
			song?.id == currentSong.id &&
			playlist?.albumId == currentSong.albumId
		);
	};

	return (
		<table className="table-auto text-left min-w-full divide-y-2 divide-gray-500/30">
			<thead>
				<tr className="text-gray-300">
					<th className="font-normal px-4 py-2 whitespace-nowrap">
						#
					</th>
					<th className="font-normal px-4 py-2 whitespace-nowrap">
						Title
					</th>
					<th className="font-normal px-4 py-2 whitespace-nowrap">
						Album
					</th>
					<th className="font-normal px-4 py-2 whitespace-nowrap text-right">
						<Icon
							icon="carbon:time"
							className="inline-block h-5 w-5"
						/>
					</th>
				</tr>
			</thead>
			<tbody>
				{songs.map((song, index) => (
					<tr
						className="group hover:bg-gray-500/20 cursor-pointer"
						key={"song-" + song.id}
					>
						<td className="relative whitespace-nowrap px-4 py-2">
							<span className="text-gray-300 hover:underline group-hover:opacity-0 text-sm">
								{index + 1}
							</span>
							<div className="absolute top-1/2 -translate-y-1/2 opacity-0 transition-all group-hover:opacity-100">
								<MusicsTablePlay song={song} />
							</div>
						</td>
						<td className="whitespace-nowrap px-4 py-2 flex gap-3 items-center">
							<div className="h-10 w-10">
								<img
									src={song.image}
									alt={song.title}
									className="rounded object-cover h-full w-full shadow-[5px_0_30px_0px_rgba(0,0,0,0.3)]"
								/>
							</div>
							<div className="leading-none">
								<div
									className={`text-gray-300 hover:underline text-sm ${
										isCurrentSong(song)
											? "text-green-400"
											: "text-White"
									}`}
								>
									{song.title}
								</div>
								<div className="text-sm text-gray-300 group-hover:text-white">
									{song.artists?.map((artist, index) => {
										return (
											<div key={`${artist}-${index}`}>
												<div className="hover:underline">
													{artist}
												</div>
												<span className="text-gray-300">
													{index ===
													song.artists!.length - 1
														? " "
														: ", "}
												</span>
											</div>
										);
									})}
								</div>
							</div>
						</td>
						<td className="whitespace-nowrap px-4 py-2">
							<div className="text-gray-300 group-hover:text-white hover:underline text-sm">
								{song.album}
							</div>
						</td>
						<td className="whitespace-nowrap px-4 py-2 text-right">
							{song.duration}
						</td>
					</tr>
				))}
			</tbody>
		</table>
	);
};

export default MusicsTable;
