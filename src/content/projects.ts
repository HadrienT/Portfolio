/**
 * Projects shown on the home page. `slug` set → the project has its own page
 * under /projects/<slug>.
 */

export interface Metric {
	value: string;
	label: string;
}

export interface Project {
	slug?: string;
	name: string;
	tagline: string;
	description: string;
	tags: string[];
	metrics: Metric[];
	links: { label: string; href: string }[];
	featured?: boolean;
	/** Card spanning both columns, without the flagship label. */
	wide?: boolean;
}

export const QUANT_APP_URL = "https://quant.tramonihadrien.com";

export const projects: Project[] = [
	{
		slug: "quant-modeling",
		name: "quant-modeling",
		tagline: "A derivatives pricing library, from the C++ core to a web app.",
		description:
			"C++20 core split into instruments, models, engines and pricers. " +
			"Payoff scripts are compiled at run time for two V100s, with their " +
			"adjoint Greeks generated from the same code; results are " +
			"bit-identical across GPU counts and within 1e-12 of the CPU. An xVA " +
			"layer sits on top. Carried through pybind11 and FastAPI to a React " +
			"app, where an assistant (Claude Haiku) drafts payoff scripts and the " +
			"real parser checks them.",
		tags: ["C++20", "CUDA", "AAD", "pybind11", "FastAPI", "React"],
		metrics: [
			{ value: "~105k", label: "lines of C++, comments excluded" },
			{
				value: "×800",
				label: "two V100s vs one CPU core, on a daily barrier option",
			},
			{ value: "1e-12", label: "GPU / CPU agreement" },
		],
		links: [
			{ label: "Live app", href: QUANT_APP_URL },
			{ label: "Scripting assistant", href: `${QUANT_APP_URL}/scripting` },
			{
				label: "Source",
				href: "https://github.com/HadrienT/quant-modeling",
			},
		],
		featured: true,
	},
	{
		name: "quant-backtest",
		tagline: "A backtesting engine that asks whether a result is just luck.",
		description:
			"C++20 engine on point-in-time data, with a book kept in shares and " +
			"cash and explicit trading costs. Performance metrics come with a " +
			"confidence interval, and strategies face overfitting tests: deflated " +
			"Sharpe ratio, purged cross-validation, corrections for the number of " +
			"trials. It also backtests option hedges, in simulated markets, and " +
			"VaR models.",
		tags: ["C++20", "pybind11", "Statistics", "Overfitting tests"],
		metrics: [],
		links: [
			{
				label: "Source",
				href: "https://github.com/HadrienT/quant-backtest",
			},
		],
	},
	{
		name: "quant-microstructure",
		tagline: "A study of the limit order book, in C++20.",
		description:
			"Order book and price-time matching engine, order flow simulators " +
			"(zero-intelligence, Hawkes, queue-reactive), market impact, optimal " +
			"execution and market making. The engine handles about 9 million " +
			"commands per second on one thread, on a synthetic flow. The models " +
			"have only been run on simulated markets so far.",
		tags: ["C++20", "Matching engine", "Hawkes", "Market making"],
		metrics: [],
		links: [
			{
				label: "Source",
				href: "https://github.com/HadrienT/quant-microstructure",
			},
		],
	},
	{
		name: "AgenticEnv",
		tagline: "A self-hosted RAG over quant papers and regulation.",
		description:
			"The research base my coding agent searches while we work on " +
			"quant-modeling. Papers and regulatory texts are split so that each " +
			"equation keeps its context, then searched by meaning and by keyword " +
			"(bge-m3 embeddings and full-text on pgvector) and reordered by a " +
			"reranker. Every passage comes back with its source. The models run " +
			"locally, and the agent reaches the base over MCP.",
		tags: ["RAG", "pgvector", "Reranking", "MCP", "llama.cpp"],
		metrics: [
			{ value: "525", label: "documents at the last benchmark" },
			{ value: "88%", label: "right passage in the top 5" },
			{ value: "143", label: "generated test questions" },
		],
		links: [
			{ label: "Source", href: "https://github.com/HadrienT/AgenticEnv" },
		],
	},
	{
		name: "text-signals",
		tagline:
			"A small research study: does an LLM reading of Fed statements explain bond moves?",
		description:
			"A local 14B model (Phi-4) reads 250 FOMC statements (1994–2026) into " +
			"structured extractions with verbatim evidence. Its tone score is " +
			"tested against the 2-year yield's move in the 30 minutes around each " +
			"release, with the test fixed before any score met market data. The " +
			"effect is small but robust; its limits are reported, along with " +
			"look-ahead bias tests on anonymised and rewritten statements.",
		tags: ["Python", "Local LLMs", "Event study", "Look-ahead bias"],
		metrics: [
			{ value: "250", label: "FOMC statements read" },
			{ value: "+1.03", label: "bp on the 2-year yield per SD of tone" },
			{ value: "1", label: "primary test, fixed in advance" },
		],
		links: [
			{
				label: "White paper (PDF)",
				href: "https://github.com/HadrienT/text-signals/blob/main/reports/fomc_whitepaper.pdf",
			},
			{
				label: "Source",
				href: "https://github.com/HadrienT/text-signals",
			},
		],
	},
	{
		name: "quant-platform + data-ingest",
		tagline: "The infrastructure behind the pricers: data in, audit trail out.",
		description:
			"data-ingest runs Airflow pipelines that load prices, option chains, " +
			"rate curves, SEC filings and DTCC derivatives trades into Postgres. " +
			"quant-platform records every valuation with its inputs through Kafka " +
			"into an append-only audit store, so it can be replayed, and collects " +
			"metrics, logs and traces with OpenTelemetry and Grafana.",
		tags: ["Airflow", "Postgres", "Kafka", "OpenTelemetry", "Grafana"],
		metrics: [],
		links: [
			{
				label: "quant-platform source",
				href: "https://github.com/HadrienT/quant-platform",
			},
			{
				label: "data-ingest source",
				href: "https://github.com/HadrienT/data-ingest",
			},
		],
		wide: true,
	},
];
