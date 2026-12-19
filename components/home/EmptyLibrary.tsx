import { BookmarkPlus, Search } from "lucide-react";
import { Button } from "../ui/Button";

export function EmptyLibrary() {
	return (
		<div className="w-full py-16 px-4 flex flex-col items-center justify-center text-center">
			<BookmarkPlus className="w-12 h-12 text-[#d2d2d7]" />
			<h2 className="text-xl md:text-2xl font-semibold tracking-[-0.02em] text-[#1d1d1f] mt-3">
				Your watchlist is empty
			</h2>
			<p className="text-sm text-[#7a7a7a] mt-1 max-w-xs">
				Search for movies and TV shows to start building your library.
			</p>
			<Button
				href="/search"
				className="mt-6"
				icon={<Search className="w-4 h-4" />}
			>
				Browse movies
			</Button>
		</div>
	);
}
