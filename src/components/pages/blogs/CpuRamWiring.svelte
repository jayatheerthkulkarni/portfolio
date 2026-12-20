<script>
	import { onMount } from "svelte";
	import { gsap } from "gsap";
	import Navbar from "../../Navbar.svelte";
	import Footer from "../../Footer.svelte";

	onMount(() => {
		window.scrollTo(0, 0);

		const tl = gsap.timeline();
		tl.from(".back-link", {
			opacity: 0,
			x: -20,
			duration: 0.5,
			ease: "power2.out"
		});
		tl.from(".post-header *", {
			opacity: 0,
			y: 25,
			duration: 0.8,
			stagger: 0.15,
			ease: "power3.out"
		}, "-=0.3");
		tl.from(".post-content > *", {
			opacity: 0,
			y: 20,
			duration: 0.6,
			stagger: 0.06,
			ease: "power2.out"
		}, "-=0.4");
	});
</script>

<Navbar />

<div class="blog-post-page">
	<div class="article-wrapper">
		<a href="#/blogs" class="back-link">
			<span class="arrow">←</span> Back to Archive
		</a>

		<article class="blog-post-container">
			<header class="post-header">
				<div class="post-meta">
					<span class="category-badge">Systems and Architecture</span>
					<span class="date">December 2026</span>
				</div>
				<h1 class="post-title">The wiring between the CPU and the RAM</h1>
			</header>

			<section class="post-content">
				<p class="lead">
					One could easily argue it is a joke how we learn about memory when we start programming.
				</p>

				<p>
					The easy abstractions make a person reluctant to go in depth about the internals, which is fair for most people who are working with a scripting language.
				</p>

				<p>
					That said, I often look at people who are delving deeper into lower level languages and concepts, and yet I have found a lot of them lacking important concepts.
				</p>

				<p>
					This blog covers one such concept.
				</p>

				<p>
					The wiring between the RAM and the CPU is one of the most intricate parts of computer architecture.
				</p>

				<p>
					It often goes into why a system is called "32-bit" or why we needed "64-bit" in the first place.
				</p>

				<p>
					To dive right in, I want to explain what an address bus is and what a data bus is.
				</p>

				<p>
					An address bus is basically the set of wires that carries memory addresses from the CPU to the Memory Controller (which is usually built right into the CPU on modern chips). The Memory Controller is the component that translates requests from the CPU into electrical signals that the RAM can actually understand.
				</p>

				<p>
					If we look at a 32-bit system, we will find that the address bus has 32 wires. Now, these 32 wires can be used to access anything in the system's address space.
				</p>

				<p>
					Basically, each unique number those 32 bits represent points to one byte of storage somewhere. It can be the RAM, the flash storage, or even external peripherals (a technique known as Memory-Mapped I/O, or MMIO, where hardware devices share the same address space as RAM).
				</p>

				<p>
					So, the maximum number of bytes a 32-bit system can represent without any tricks is quite literally 2<sup>32</sup>. There are tricks (like PAE) using which you can represent much more storage, but let's keep this simple for now.
				</p>

				<p>
					Now, 2<sup>32</sup> gives us ~4 GB of addressable space. So, the maximum cumulative memory a 32-bit system can address without using any tricks would be a mere 4 GB.
				</p>

				<p>
					Similarly, if you look at a 64-bit system, the number should be 2<sup>64</sup> on paper, but the actual number of physical address wires is usually 48. Sometimes, in a server environment, we have 52 wires etched onto the hardware.
				</p>

				<p>
					For reference, 48 wires give ~256 Terabytes of representation. That is way more than any average person would use right now.
				</p>

				<p>
					For a server, 52 wires give ~4 Petabytes of representation. Someone with a full 64-wire layout would be able to address a whopping ~16 Exabytes.
				</p>

				<p>
					Most consumer hardware almost always uses a 48-wire physical address bus. The reason is that most of the 64-bit space is unused already. Reducing the number from 64 to 48 reduces the amount of power it uses and also lowers the complexity of designing the silicon itself.
				</p>

				<!-- Diagram 1: Address Bus Wire Widths -->
				<figure class="diagram">
					<div class="wire-chart">
						<div class="wire-row">
							<div class="wire-arch">32-bit</div>
							<div class="wire-track">
								<div class="wire-fill wire-fill-cream" style="width: 50%;"></div>
							</div>
							<div class="wire-meta">32 wires · ~4 GB</div>
						</div>

						<div class="wire-row wire-row-highlight">
							<div class="wire-arch">64-bit Consumer</div>
							<div class="wire-track">
								<div class="wire-fill wire-fill-gold" style="width: 75%;"></div>
							</div>
							<div class="wire-meta">48 wires · ~256 TB</div>
						</div>

						<div class="wire-row">
							<div class="wire-arch">64-bit Server</div>
							<div class="wire-track">
								<div class="wire-fill wire-fill-cream" style="width: 81.25%;"></div>
							</div>
							<div class="wire-meta">52 wires · ~4 PB</div>
						</div>

						<div class="wire-row">
							<div class="wire-arch">64-bit On Paper</div>
							<div class="wire-track">
								<div class="wire-fill wire-fill-dim" style="width: 100%;"></div>
							</div>
							<div class="wire-meta">64 wires · ~16 EB</div>
						</div>
					</div>
					<figcaption class="diagram-caption">
						Physical address wires etched onto silicon vs. maximum addressable space
					</figcaption>
				</figure>

				<p>
					Now that we understand the address bus in detail, let us move on to the data bus. The data bus is closely tied to the architecture. For instance, a classic 32-bit system has 32 wires etched onto the silicon as a data bus, while a modern 64-bit DDR memory channel uses 64 data wires.
				</p>

				<p>
					Alongside the address and data buses, there are also control wires. Because a bus can be shared among multiple components, the CPU sends specific signals via the control lines to tell a component that it is being selected and whether the CPU wants to read or write data. These signals vary depending on the hardware and memory standard, but in a nutshell, they coordinate the timing and direction of the data.
				</p>

				<p>
					So, when the RAM is being accessed, the control lines signal the RAM to let it know that the CPU is trying to read from or write to it.
				</p>

				<!-- Diagram 2: Three Buses -->
				<figure class="diagram">
					<div class="bus-layout">
						<div class="bus-endpoint">
							<span class="endpoint-name">CPU</span>
							<span class="endpoint-sub">Memory Controller</span>
						</div>

						<div class="bus-channels">
							<div class="bus-line-group">
								<div class="bus-line-label">
									<span class="bus-name-gold">Address Bus <span class="bus-dir-mobile" aria-hidden="true">↓</span></span>
									<span class="bus-detail">48 or 32 wires · target location</span>
								</div>
								<svg class="bus-arrow" viewBox="0 0 240 12" preserveAspectRatio="none" aria-hidden="true">
									<line x1="0" y1="6" x2="232" y2="6" stroke="#dccb8e" stroke-width="1.5" />
									<polygon points="231,2 239,6 231,10" fill="#dccb8e" />
								</svg>
							</div>

							<div class="bus-line-group">
								<div class="bus-line-label">
									<span class="bus-name-cream">Control Wires <span class="bus-dir-mobile" aria-hidden="true">↓</span></span>
									<span class="bus-detail">select · read / write · timing</span>
								</div>
								<svg class="bus-arrow" viewBox="0 0 240 12" preserveAspectRatio="none" aria-hidden="true">
									<line x1="0" y1="6" x2="232" y2="6" stroke="#f3ebd8" stroke-opacity="0.7" stroke-width="1.3" />
									<polygon points="231,2 239,6 231,10" fill="#f3ebd8" fill-opacity="0.7" />
								</svg>
							</div>

							<div class="bus-line-group">
								<div class="bus-line-label">
									<span class="bus-name-gold">Data Bus <span class="bus-dir-mobile" aria-hidden="true">↕</span></span>
									<span class="bus-detail">64 or 32 wires · 1s and 0s</span>
								</div>
								<svg class="bus-arrow" viewBox="0 0 240 12" preserveAspectRatio="none" aria-hidden="true">
									<polygon points="9,2 1,6 9,10" fill="#dccb8e" />
									<line x1="8" y1="6" x2="232" y2="6" stroke="#dccb8e" stroke-width="1.5" />
									<polygon points="231,2 239,6 231,10" fill="#dccb8e" />
								</svg>
							</div>
						</div>

						<div class="bus-endpoint">
							<span class="endpoint-name">RAM</span>
							<span class="endpoint-sub">DIMM</span>
						</div>
					</div>
					<figcaption class="diagram-caption">
						The three wire bundles connecting the Memory Controller and RAM
					</figcaption>
				</figure>

				<p>
					Meanwhile, the Memory Controller translates the CPU's address into a specific row and column inside the RAM.
				</p>

				<p>
					To understand how that works, it helps to know that RAM is divided into multiple parts.
				</p>

				<p>
					What you hold in your hand is called a RAM stick (or DIMM). A RAM stick is organized into ranks. On a dual-rank 16 GB stick, for example, the memory is divided into two separate 8 GB ranks.
				</p>

				<p>
					Having multiple ranks can help the Memory Controller access the RAM more efficiently by interleaving requests between them, though we do not need to confuse ourselves with those optimizations right now.
				</p>

				<p>
					Now, inside each of these ranks, you have the actual black chips you see soldered onto the stick.
				</p>

				<p>
					And inside each of those chips, the memory is organized into banks. Think of a bank like a giant Excel spreadsheet, made up of rows and columns.
				</p>

				<!-- Diagram 3: RAM Hierarchy -->
				<figure class="diagram">
					<div class="hierarchy-flow">
						<div class="hier-stage">
							<div class="hier-visual dimm-shape" aria-hidden="true">
								<span class="chip-dot"></span>
								<span class="chip-dot"></span>
								<span class="chip-dot"></span>
								<span class="chip-dot"></span>
							</div>
							<span class="hier-title">DIMM</span>
							<span class="hier-sub">16 GB stick</span>
						</div>

						<span class="hier-arrow" aria-hidden="true">→</span>

						<div class="hier-stage">
							<div class="hier-visual ranks-shape">
								<div class="rank-pill rank-active">Rank 0 · 8 GB</div>
								<div class="rank-pill">Rank 1 · 8 GB</div>
							</div>
							<span class="hier-title">Ranks</span>
							<span class="hier-sub">Soldered chips</span>
						</div>

						<span class="hier-arrow" aria-hidden="true">→</span>

						<div class="hier-stage">
							<div class="hier-visual banks-shape">
								<div class="bank-quad bank-active">B0</div>
								<div class="bank-quad">B1</div>
								<div class="bank-quad">B2</div>
								<div class="bank-quad">B3</div>
							</div>
							<span class="hier-title">Banks</span>
							<span class="hier-sub">Inside each chip</span>
						</div>

						<span class="hier-arrow" aria-hidden="true">→</span>

						<div class="hier-stage">
							<div class="hier-visual grid-shape" aria-hidden="true">
								<div class="grid-cell"></div>
								<div class="grid-cell"></div>
								<div class="grid-cell grid-col"></div>
								<div class="grid-cell"></div>

								<div class="grid-cell grid-row"></div>
								<div class="grid-cell grid-row"></div>
								<div class="grid-cell grid-hit"></div>
								<div class="grid-cell grid-row"></div>

								<div class="grid-cell"></div>
								<div class="grid-cell"></div>
								<div class="grid-cell grid-col"></div>
								<div class="grid-cell"></div>
							</div>
							<span class="hier-title">Spreadsheet</span>
							<span class="hier-sub">Rows × Columns</span>
						</div>
					</div>
					<figcaption class="diagram-caption">
						How memory is organized from a physical DIMM down to rows and columns inside a bank
					</figcaption>
				</figure>

				<p>
					When the CPU wants to grab a piece of data, it does not just magically teleport to the exact byte. It has to do a little dance with the Memory Controller.
				</p>

				<p>
					First, the Memory Controller takes the address from the CPU and splits it up. It sends the row address down the wires and flips a control line to tell the RAM, "Hey, open this specific row."
				</p>

				<p>
					Once that row is activated, the entire row gets copied into a tiny temporary buffer inside the RAM chips. On a typical modern RAM stick, a single row activation loads about 8 KB (8,192 bytes) of data across the rank into that buffer all at once.
				</p>

				<p>
					Next, it sends the column address down the wires and flips another control line to say, "Okay, from that row you just opened, give me this exact column."
				</p>

				<p>
					This two-step process is actually why RAM has timings like CL16 or CL18 printed on the box. Those numbers are literally just how many clock cycles the CPU has to sit there and wait while the RAM opens a row and finds the column.
				</p>

				<p>
					Now, once the RAM finally locates that column, it pushes the electrical signals (the 1s and 0s) onto the data bus.
				</p>

				<p>
					On a modern 64-bit memory channel, the data bus between the Memory Controller and the RAM is 64 wires wide, so a single column points to 8 bytes (64 bits) of data.
				</p>

				<p>
					In reality, a single column activation does not just stop at one 8-byte chunk. Since opening a row takes time, the hardware is smart enough to trigger a burst that grabs 64 bytes total (8 consecutive transfers of 8 bytes, which neatly fills up a CPU cache line) and streams them across those 64 wires one after another.
				</p>

				<!-- Diagram 4: Row-Column Dance & 64-Byte Burst -->
				<figure class="diagram">
					<div class="dance-steps">
						<div class="dance-row">
							<span class="dance-num">01</span>
							<div class="dance-body">
								<span class="dance-title">Row Activation</span>
								<span class="dance-desc">Row address + control line loads ~8 KB (8,192 bytes) across the rank into a temporary buffer</span>
							</div>
						</div>

						<div class="dance-row">
							<span class="dance-num">02</span>
							<div class="dance-body">
								<span class="dance-title">Column Selection · CL16 / CL18 Wait</span>
								<span class="dance-desc">Column address + control line waits for the row to open and the exact column to be found</span>
							</div>
						</div>

						<div class="dance-row">
							<span class="dance-num">03</span>
							<div class="dance-body">
								<span class="dance-title">64-Byte Burst Across 64 Wires</span>
								<div class="burst-strip">
									<span class="burst-chunk">8B</span>
									<span class="burst-chunk">8B</span>
									<span class="burst-chunk">8B</span>
									<span class="burst-chunk">8B</span>
									<span class="burst-chunk">8B</span>
									<span class="burst-chunk">8B</span>
									<span class="burst-chunk">8B</span>
									<span class="burst-chunk">8B</span>
									<span class="burst-arrow" aria-hidden="true">→</span>
									<span class="burst-total">64 B Cache Line</span>
								</div>
							</div>
						</div>
					</div>
					<figcaption class="diagram-caption">
						Two-step row and column selection followed by an 8 × 8-byte burst
					</figcaption>
				</figure>

				<p>
					And all of this (the address wires lighting up, the control lines toggling, the 8 KB rows opening, the 64-byte column bursts firing back) happens billions of times every single second.
				</p>

				<p>
					So the next time you allocate an array or dereference a pointer in C or Rust, remember that it is not just some abstract box in memory.
				</p>

				<p>
					You are quite literally sending voltage down a specific set of physical copper traces on your motherboard, waking up a specific rank, opening a row in a silicon grid, and waiting for those 64 data wires to bring your bytes home.
				</p>

				<p>
					Once you see the wires, memory stops feeling like abra ka dabra (The word magic is taken over by LLMs), and you start writing much better code because of it.
				</p>
			</section>
		</article>

		<div class="rule divider">
			<span>❈</span>
			<div class="line"></div>
			<span>❈</span>
		</div>
	</div>
</div>

<Footer />

<style>
	.blog-post-page {
		max-width: 100%;
		padding: 4rem 1.5rem;
		box-sizing: border-box;
	}

	.article-wrapper {
		max-width: 760px;
		margin: 0 auto;
	}

	.back-link {
		display: inline-flex;
		align-items: center;
		gap: 0.5rem;
		color: #dccb8e;
		text-decoration: none;
		font-family: "Inter", sans-serif;
		font-size: 0.9rem;
		transition: all 0.3s ease;
		margin-bottom: 3rem;
	}

	.back-link:hover {
		color: #f3ebd8;
		transform: translateX(-4px);
	}

	.back-link .arrow {
		transition: transform 0.3s ease;
	}

	.post-header {
		margin-bottom: 3.5rem;
	}

	.post-meta {
		display: flex;
		align-items: center;
		gap: 1rem;
		margin-bottom: 1.5rem;
	}

	.category-badge {
		font-family: "Inter", sans-serif;
		font-size: 0.75rem;
		text-transform: uppercase;
		letter-spacing: 0.15em;
		color: #dccb8e;
		font-weight: 500;
	}

	.date {
		font-family: "Inter", sans-serif;
		font-size: 0.85rem;
		color: rgba(243, 235, 216, 0.4);
	}

	.post-title {
		font-size: clamp(2rem, 5vw, 3.2rem);
		font-weight: 300;
		line-height: 1.25;
		margin: 0;
		color: #f3ebd8;
		letter-spacing: -0.02em;
	}

	.post-content {
		font-family: "Inter", sans-serif;
		color: rgba(243, 235, 216, 0.85);
	}

	.post-content p {
		font-size: 1.05rem;
		line-height: 1.8;
		margin: 0 0 1.75rem 0;
		font-family: "Inter", sans-serif;
	}

	.post-content p.lead {
		font-size: 1.2rem;
		line-height: 1.7;
		color: #f3ebd8;
		font-style: italic;
		margin-bottom: 2.5rem;
		font-family: "Cormorant Garamond", serif;
	}

	/* Clean, minimal diagram framing (strictly Ancient Indian UI palette) */
	.diagram {
		margin: 2.75rem 0;
		padding: 1.75rem 0;
		border-top: 1px solid rgba(220, 203, 142, 0.18);
		border-bottom: 1px solid rgba(220, 203, 142, 0.18);
	}

	.diagram-caption {
		margin-top: 1.35rem;
		font-family: "Inter", sans-serif;
		font-size: 0.82rem;
		color: rgba(243, 235, 216, 0.5);
		text-align: center;
		letter-spacing: 0.02em;
	}

	/* Diagram 1: Physical wire bars */
	.wire-chart {
		display: flex;
		flex-direction: column;
		gap: 1rem;
	}

	.wire-row {
		display: grid;
		grid-template-columns: 135px 1fr 150px;
		align-items: center;
		gap: 1rem;
	}

	.wire-arch {
		font-family: "Inter", sans-serif;
		font-size: 0.88rem;
		color: rgba(243, 235, 216, 0.85);
	}

	.wire-row-highlight .wire-arch,
	.wire-row-highlight .wire-meta {
		color: #dccb8e;
		font-weight: 500;
	}

	.wire-track {
		height: 8px;
		border-radius: 4px;
		background: rgba(243, 235, 216, 0.07);
		overflow: hidden;
	}

	.wire-fill {
		height: 100%;
		border-radius: 4px;
	}

	.wire-fill-gold {
		background: #dccb8e;
	}

	.wire-fill-cream {
		background: rgba(243, 235, 216, 0.55);
	}

	.wire-fill-dim {
		background: rgba(243, 235, 216, 0.25);
	}

	.wire-meta {
		font-family: "Courier New", Courier, monospace;
		font-size: 0.82rem;
		color: rgba(243, 235, 216, 0.72);
		text-align: right;
		white-space: nowrap;
	}

	/* Diagram 2: Three buses */
	.bus-layout {
		display: grid;
		grid-template-columns: 148px 1fr 116px;
		align-items: center;
		gap: 1.25rem;
	}

	.bus-endpoint {
		border: 1px solid rgba(220, 203, 142, 0.35);
		border-radius: 8px;
		padding: 1.5rem 0.75rem;
		text-align: center;
		display: flex;
		flex-direction: column;
		gap: 0.35rem;
	}

	.endpoint-name {
		font-family: "Cormorant Garamond", serif;
		font-size: 1.5rem;
		font-weight: 500;
		color: #f3ebd8;
		line-height: 1.1;
	}

	.endpoint-sub {
		font-family: "Inter", sans-serif;
		font-size: 0.78rem;
		color: #dccb8e;
	}

	.bus-channels {
		display: flex;
		flex-direction: column;
		gap: 1.35rem;
	}

	.bus-line-group {
		display: flex;
		flex-direction: column;
		gap: 0.35rem;
	}

	.bus-line-label {
		display: flex;
		justify-content: space-between;
		align-items: baseline;
		gap: 0.75rem;
		flex-wrap: wrap;
	}

	.bus-name-gold {
		font-size: 0.85rem;
		font-weight: 600;
		color: #dccb8e;
	}

	.bus-name-cream {
		font-size: 0.85rem;
		font-weight: 500;
		color: #f3ebd8;
	}

	.bus-detail {
		font-family: "Courier New", Courier, monospace;
		font-size: 0.76rem;
		color: rgba(243, 235, 216, 0.58);
	}

	.bus-arrow {
		width: 100%;
		height: 12px;
		display: block;
	}

	.bus-dir-mobile {
		display: none;
		margin-left: 0.25rem;
	}

	/* Diagram 3: RAM hierarchy */
	.hierarchy-flow {
		display: grid;
		grid-template-columns: 1fr auto 1fr auto 1fr auto 1.15fr;
		align-items: center;
		gap: 0.65rem;
	}

	.hier-stage {
		display: flex;
		flex-direction: column;
		align-items: center;
		gap: 0.5rem;
		text-align: center;
	}

	.hier-visual {
		width: 100%;
		height: 76px;
		display: flex;
		align-items: center;
		justify-content: center;
		box-sizing: border-box;
	}

	.dimm-shape {
		border: 1px solid rgba(220, 203, 142, 0.45);
		border-bottom: 2px solid #dccb8e;
		border-radius: 5px;
		height: 44px;
		margin: 16px 0;
		gap: 6px;
		padding: 0 10px;
	}

	.chip-dot {
		flex: 1;
		height: 22px;
		border-radius: 2px;
		background: rgba(220, 203, 142, 0.18);
		border: 1px solid rgba(220, 203, 142, 0.4);
	}

	.ranks-shape {
		flex-direction: column;
		gap: 8px;
	}

	.rank-pill {
		width: 100%;
		padding: 0.42rem 0.5rem;
		border-radius: 5px;
		font-family: "Courier New", Courier, monospace;
		font-size: 0.74rem;
		border: 1px solid rgba(243, 235, 216, 0.25);
		color: rgba(243, 235, 216, 0.75);
		box-sizing: border-box;
	}

	.rank-active {
		border-color: rgba(220, 203, 142, 0.75);
		background: rgba(220, 203, 142, 0.12);
		color: #dccb8e;
	}

	.banks-shape {
		display: grid;
		grid-template-columns: 1fr 1fr;
		gap: 5px;
		padding: 4px;
	}

	.bank-quad {
		height: 30px;
		border-radius: 4px;
		border: 1px solid rgba(243, 235, 216, 0.25);
		display: flex;
		align-items: center;
		justify-content: center;
		font-family: "Courier New", Courier, monospace;
		font-size: 0.72rem;
		color: rgba(243, 235, 216, 0.72);
	}

	.bank-active {
		border-color: #dccb8e;
		background: rgba(220, 203, 142, 0.18);
		color: #dccb8e;
	}

	.grid-shape {
		display: grid;
		grid-template-columns: repeat(4, 1fr);
		gap: 3px;
		padding: 4px;
	}

	.grid-cell {
		height: 20px;
		border-radius: 2px;
		border: 1px solid rgba(243, 235, 216, 0.18);
	}

	.grid-row,
	.grid-col {
		background: rgba(220, 203, 142, 0.12);
		border-color: rgba(220, 203, 142, 0.3);
	}

	.grid-hit {
		background: rgba(220, 203, 142, 0.45);
		border-color: #dccb8e;
	}

	.hier-title {
		font-family: "Cormorant Garamond", serif;
		font-size: 1.15rem;
		color: #f3ebd8;
		font-weight: 500;
		margin-top: 0.15rem;
	}

	.hier-sub {
		font-family: "Inter", sans-serif;
		font-size: 0.75rem;
		color: rgba(243, 235, 216, 0.52);
	}

	.hier-arrow {
		color: #dccb8e;
		font-size: 1rem;
		margin-bottom: 2.2rem;
	}

	/* Diagram 4: Row-Column Dance */
	.dance-steps {
		display: flex;
		flex-direction: column;
	}

	.dance-row {
		display: grid;
		grid-template-columns: 36px 1fr;
		gap: 1rem;
		align-items: start;
		padding: 1rem 0;
		border-bottom: 1px solid rgba(243, 235, 216, 0.08);
	}

	.dance-row:first-child {
		padding-top: 0.25rem;
	}

	.dance-row:last-child {
		border-bottom: none;
		padding-bottom: 0.25rem;
	}

	.dance-num {
		font-family: "Cormorant Garamond", serif;
		font-size: 1.45rem;
		color: #dccb8e;
		line-height: 1.2;
	}

	.dance-body {
		display: flex;
		flex-direction: column;
		gap: 0.4rem;
	}

	.dance-title {
		font-size: 0.95rem;
		font-weight: 600;
		color: #f3ebd8;
	}

	.dance-desc {
		font-size: 0.88rem;
		line-height: 1.6;
		color: rgba(243, 235, 216, 0.68);
	}

	.burst-strip {
		display: flex;
		align-items: center;
		gap: 0.35rem;
		flex-wrap: wrap;
		margin-top: 0.25rem;
	}

	.burst-chunk {
		font-family: "Courier New", Courier, monospace;
		font-size: 0.78rem;
		color: #f3ebd8;
		background: rgba(220, 203, 142, 0.12);
		border: 1px solid rgba(220, 203, 142, 0.4);
		border-radius: 4px;
		padding: 0.25rem 0.45rem;
	}

	.burst-arrow {
		color: #dccb8e;
		margin: 0 0.25rem;
	}

	.burst-total {
		font-family: "Courier New", Courier, monospace;
		font-size: 0.82rem;
		color: #dccb8e;
		font-weight: 600;
		border: 1px solid rgba(220, 203, 142, 0.65);
		border-radius: 4px;
		padding: 0.25rem 0.6rem;
	}

	.rule {
		display: flex;
		align-items: center;
		gap: 0.75rem;
		width: 100%;
		margin: 5rem 0 2rem 0;
	}

	.line {
		flex: 1;
		height: 1px;
		background: rgba(243, 235, 216, 0.15);
	}

	.rule span {
		color: #dccb8e;
		font-size: 0.8rem;
		line-height: 1;
		flex-shrink: 0;
	}

	@media (max-width: 768px) {
		.blog-post-page {
			padding: 2.5rem 1rem;
		}

		.post-header {
			margin-bottom: 2.5rem;
		}

		.post-content p.lead {
			font-size: 1.1rem;
		}

		.post-content p {
			font-size: 1rem;
		}

		.wire-row {
			grid-template-columns: 1fr auto;
			gap: 0.45rem 1rem;
		}

		.wire-track {
			grid-column: 1 / -1;
			order: 3;
		}

		.bus-layout {
			grid-template-columns: 1fr;
			gap: 1.25rem;
		}

		.bus-endpoint {
			padding: 0.85rem;
		}

		.bus-arrow {
			display: none;
		}

		.bus-dir-mobile {
			display: inline;
		}

		.bus-line-group {
			padding: 0.55rem 0;
			border-bottom: 1px solid rgba(243, 235, 216, 0.08);
		}

		.bus-line-group:last-child {
			border-bottom: none;
		}

		.hierarchy-flow {
			grid-template-columns: 1fr 1fr;
			gap: 1.5rem 1rem;
		}

		.hier-arrow {
			display: none;
		}
	}
</style>
