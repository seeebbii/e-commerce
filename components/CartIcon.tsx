import React from "react";

import Link from "next/link";
import { ShoppingBag } from "lucide-react";

const CartIcon = () => {
	return (
		<Link href={"/cart"} className="group relative">
			<ShoppingBag className="h-5 w-5 hover:text-shop-light-green hoverEffect" />
			<span className="absolute -top-1 -right-1 text-white text-xs font-semibold bg-shop-dark-green rounded-full px-1">
				0
			</span>
		</Link>
	);
};

export default CartIcon;
