import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { Link } from "react-router";
import { profile } from "@/content/profile";
import { Container } from "./Container";
import { ThemeToggle } from "./ThemeToggle";

const NAV = [
	{ label: "Projects", to: "/#projects" },
	{ label: "Experience", to: "/#experience" },
	{ label: "Contact", to: "/#contact" },
];

export function Header() {
	// Below `sm` the links do not fit next to the name: they go in a menu.
	const [open, setOpen] = useState(false);
	const close = () => setOpen(false);

	useEffect(() => {
		if (!open) return;
		const onKey = (e: KeyboardEvent) => {
			if (e.key === "Escape") setOpen(false);
		};
		document.addEventListener("keydown", onKey);
		return () => document.removeEventListener("keydown", onKey);
	}, [open]);

	return (
		<header className="sticky top-0 z-40 border-b border-line/70 bg-canvas/80 backdrop-blur">
			<Container className="flex h-14 items-center justify-between gap-4">
				<Link
					to="/"
					onClick={close}
					className="py-2 font-mono text-sm font-medium tracking-tight text-ink"
				>
					{profile.name.toLowerCase().replace(" ", ".")}
				</Link>
				<nav aria-label="Main" className="flex items-center gap-1 sm:gap-3">
					{NAV.map((item) => (
						<Link
							key={item.to}
							to={item.to}
							className="hidden rounded px-2 py-1 text-sm text-ink-secondary transition-colors hover:text-ink sm:inline"
						>
							{item.label}
						</Link>
					))}
					<ThemeToggle />
					<button
						type="button"
						onClick={() => setOpen(!open)}
						aria-label={open ? "Close menu" : "Open menu"}
						aria-expanded={open}
						aria-controls="mobile-menu"
						className="-mr-3 rounded-md p-3 text-ink-secondary transition-colors hover:text-ink sm:hidden"
					>
						{open ? <X className="size-5" /> : <Menu className="size-5" />}
					</button>
				</nav>
			</Container>
			{open && (
				<nav
					id="mobile-menu"
					aria-label="Mobile"
					className="absolute inset-x-0 top-full border-y border-line bg-canvas py-2 sm:hidden"
				>
					<Container>
						{NAV.map((item) => (
							<Link
								key={item.to}
								to={item.to}
								onClick={close}
								className="block py-3 text-base text-ink"
							>
								{item.label}
							</Link>
						))}
					</Container>
				</nav>
			)}
		</header>
	);
}
