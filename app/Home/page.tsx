import HeaderFooter from "../../Template/headerfooter";

export default function HomePage() {
	return (
		<HeaderFooter>
			<main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#f8f4ff] px-6 py-16">
				{/* background */}
				<div className="absolute inset-0 bg-[radial-gradient(circle_at_top,#ffffff_0%,#f7f3ff_45%,#eee7ff_100%)]" />

				{/* blur glow */}
				<div className="absolute left-[-100px] top-[-80px] h-80 w-80 rounded-full bg-pink-200/30 blur-3xl" />

				<div className="absolute bottom-[-120px] right-[-100px] h-[26rem] w-[26rem] rounded-full bg-violet-300/20 blur-3xl" />

				<div className="absolute left-1/2 top-1/2 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white/20 blur-3xl" />

				{/* moon */}
				<div className="absolute right-16 top-16 hidden sm:block">
					<div className="relative h-28 w-28 rounded-full bg-[#fffdf9] shadow-[0_0_90px_rgba(255,255,255,0.95)]">
						<div className="absolute inset-y-0 right-0 w-10 rounded-full bg-[#efe9ff]" />
					</div>
				</div>

				{/* stars */}
				<div className="absolute left-20 top-24 text-white/80">
					✦
				</div>

				<div className="absolute right-40 top-44 text-sm text-white/70">
					✧
				</div>

				<div className="absolute bottom-36 left-32 text-white/60">
					✦
				</div>

				{/* glassmorphism card */}
				<section className="relative z-10 w-full max-w-3xl rounded-[32px] border border-white/30 bg-white/15 p-10 shadow-[0_8px_32px_rgba(31,38,135,0.12)] backdrop-blur-xl">
					<p className="mb-4 text-xs uppercase tracking-[0.35em] text-pink-300">
						Home
					</p>

					<h1
						className="text-3xl font-medium tracking-wide text-zinc-800 sm:text-5xl"
						style={{
							fontFamily: "'Cormorant Garamond', serif",
						}}
					>
						 Welcome to my page ✦
					</h1>

					<div className="mt-5 flex items-center gap-3 text-pink-200">
						<div className="h-px w-14 bg-pink-200/50" />
						<span>☾</span>
						<div className="h-px w-14 bg-pink-200/50" />
					</div>

					<div className="mt-7 space-y-6 text-[15px] leading-8 text-zinc-700 sm:text-base">
						<p>
							Hi! My name is Sela. I’m a student who enjoys
							learning new things . In my free time, I love
							listening to music, watching movies, and spending
							time with my friends.
						</p>

						<p>
							I also enjoy trying new experiences because they
							make life more fun and exciting. One of my favorite
							things is expressing myself through social media or
							small creative projects.
						</p>

						<p>
							I like calm moments, good conversations, and
							anything that can make me laugh. My favorite color
							is pink, and I really love matcha and coffee ^^
						</p>
					</div>

					{/* tags */}
					<div className="mt-10 flex flex-wrap gap-3">
						<span className="rounded-full border border-white/30 bg-white/20 px-4 py-2 text-sm text-zinc-700 backdrop-blur-md">
							 coffee lover
						</span>

						<span className="rounded-full border border-white/30 bg-white/20 px-4 py-2 text-sm text-zinc-700 backdrop-blur-md">
							 matcha
						</span>

						<span className="rounded-full border border-white/30 bg-white/20 px-4 py-2 text-sm text-zinc-700 backdrop-blur-md">
							 music
						</span>

						<span className="rounded-full border border-white/30 bg-white/20 px-4 py-2 text-sm text-zinc-700 backdrop-blur-md">
							 movies
						</span>

						<span className="rounded-full border border-white/30 bg-white/20 px-4 py-2 text-sm text-zinc-700 backdrop-blur-md">
							🌸 pink vibes
						</span>
					</div>
				</section>
			</main>
		</HeaderFooter>
	);
}