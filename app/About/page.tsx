// app/about/page.jsx

import HeaderFooter from "@/Template/headerfooter";

export default function AboutPage() {
	return (
		<HeaderFooter>
			<main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#f5f2ff] px-6 py-16">
				{/* background gradient */}
				<div className="absolute inset-0 bg-[radial-gradient(circle_at_top,#ffffff_0%,#f4f1ff_40%,#ece7ff_100%)]" />

				{/* blur glow */}
				<div className="absolute left-[-120px] top-[-100px] h-80 w-80 rounded-full bg-violet-300/30 blur-3xl" />
				<div className="absolute bottom-[-140px] right-[-120px] h-[28rem] w-[28rem] rounded-full bg-indigo-300/20 blur-3xl" />
				<div className="absolute left-1/2 top-1/2 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white/30 blur-3xl" />

				{/* moon */}
				<div className="absolute right-16 top-16 hidden sm:block">
					<div className="relative h-28 w-28 rounded-full bg-[#fffdf8] shadow-[0_0_90px_rgba(255,255,255,0.95)]">
						<div className="absolute inset-y-0 right-0 w-10 rounded-full bg-[#ece8ff]" />
					</div>
				</div>

				{/* stars */}
				<div className="absolute left-20 top-28 text-white/80">
					✦
				</div>

				<div className="absolute right-40 top-44 text-sm text-white/70">
					✧
				</div>

				<div className="absolute bottom-36 left-32 text-white/60">
					✦
				</div>

				{/* glass card */}
				<section className="relative z-10 w-full max-w-2xl rounded-[32px] border border-white/30 bg-white/15 p-10 shadow-[0_8px_32px_rgba(31,38,135,0.12)] backdrop-blur-xl">
					<p className="mb-4 text-xs uppercase tracking-[0.35em] text-violet-300">
						About
					</p>

					<h1 className="text-3xl font-medium tracking-wide text-zinc-800 sm:text-4xl">
						See there ella ✦
					</h1>

					<div className="mt-5 flex items-center gap-3 text-violet-200">
						<div className="h-px w-14 bg-violet-200/50" />
						<span>☾</span>
						<div className="h-px w-14 bg-violet-200/50" />
					</div>

					<p className="mt-7 text-[15px] leading-8 text-zinc-700 sm:text-base">
						Elita Ansela, affectionately known as Sela, was born
						under the soft glow of the First Quarter Moon. Carrying
						a soul woven from moonlight and quiet summer skies, she
						brings warmth, wonder, and a little bit of magic into
						every heart she touches.
					</p>
				</section>
			</main>
		</HeaderFooter>
	);
}