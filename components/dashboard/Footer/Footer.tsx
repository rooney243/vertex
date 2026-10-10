"use client";

import Link from "next/link";

export default function Footer() {
	return (
		<footer className="border-t bg-background/60 ">
			<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
				<div className="flex flex-col md:flex-row items-center justify-between gap-4">
					<div className="text-sm text-muted-foreground">© {new Date().getFullYear()} MyApp. All rights reserved.</div>

					<nav className="flex items-center gap-4">
						<Link href="/about" className="text-sm hover:underline">About</Link>
						<Link href="/docs" className="text-sm hover:underline">Docs</Link>
						<Link href="/privacy" className="text-sm hover:underline">Privacy</Link>
						<Link href="/terms" className="text-sm hover:underline">Terms</Link>
					</nav>
				</div>
			</div>
		</footer>
	);
}

