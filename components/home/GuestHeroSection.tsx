import { Film, Search, UserPlus } from "lucide-react";
import { Button } from "../ui/Button";

export function GuestHeroSection() {
	return (
		<section className="w-full bg-white border-b border-[#e0e0e0] py-16 md:py-20 px-4 text-center">
			<div className="inline-flex items-center justify-center h-14 w-14 rounded-full bg-[#f5f5f7] mb-6">
				<Film className="w-7 h-7 text-[#1d1d1f]" />
			</div>
			<h1 className="text-3xl md:text-[56px] font-semibold tracking-[-0.015em] leading-[1.07] text-[#1d1d1f] max-w-3xl mx-auto">
				Discover movies worth watching.
			</h1>
			<p className="text-base md:text-[24px] font-normal leading-[1.35] text-[#7a7a7a] mt-4 max-w-2xl mx-auto">
				Search millions of titles, build your watchlist and share it with friends.
			</p>
			<div className="flex flex-wrap items-center justify-center gap-3.5 mt-8">
				<Button
					href="/search"
					varient="primary"
					size="md"
					icon={<Search className="w-5 h-5" />}
				>
					Browse movies
				</Button>
				<Button
					href="/signup"
					varient="outline"
					size="md"
					icon={<UserPlus className="w-5 h-5" />}
				>
					Create account
				</Button>
			</div>
		</section>
	);
}
