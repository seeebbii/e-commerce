import type { Metadata } from "next";
import "../globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { ClerkProvider } from "@clerk/nextjs";
import { Poppins } from "next/font/google";

const poppins = Poppins({
	subsets: ["latin"],
	variable: "--font-poppins",
	weight: ["300"],
	display: "swap",
});

export const metadata: Metadata = {
	title: {
		default: "Shopcart online store",
		template: "%s | Shopcart online store",
	},
	description: "Shopcart online store, Your one stop shop for all your needs",
};

export default function RootLayout({
	children,
}: Readonly<{
	children: React.ReactNode;
}>) {
	return (
		<ClerkProvider>
			<html lang="en">
				<body className={`antialiased ${poppins.variable}`}>
					<div className="flex flex-col min-h-screen">
						<Header />
						<main className="flex-1">{children}</main>
						<Footer />
					</div>
				</body>
			</html>
		</ClerkProvider>
	);
}
