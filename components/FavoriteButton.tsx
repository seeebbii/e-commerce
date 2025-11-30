import { Heart } from "lucide-react";
import Link from "next/link";
import React from "react";

const FavoriteButton = () => {
	return (
		<Link href={"/favorites"} className="group relative">
			<Heart className="h-5 w-5 hover:text-shop-light-green hoverEffect" />
			<span className="absolute -top-1 -right-1 text-white text-xs font-semibold bg-shop-dark-green rounded-full px-1">
				0
			</span>
		</Link>
	);
};

export default FavoriteButton;
