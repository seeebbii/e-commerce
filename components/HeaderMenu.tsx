"use client";

import { headerMenuData } from "@/constants/header-menu.data";
import Link from "next/link";
import { usePathname } from "next/navigation";
import React from "react";

const HeaderMenu = () => {
	// Check current active path
	const pathName = usePathname();
	const isActive = (path: string) => {
		return pathName === path;
	};
	return (
		<div className="hidden md:inline-flex w-1/3 gap-7 items-center text-sm capitalize font-semibold text-light">
			{headerMenuData.map((item, index) => {
				return (
					<Link
						key={index}
						href={item.href}
						className={`hover:text-shop-light-green hoverEffect relative group ${
							isActive(item.href) && "text-shop-light-green"
						}`}
					>
						{item.title}
						<span
							className={`absolute bottom-0.5 left-1/2 w-0 h-0.5 bg-shop-light-green group-hover:w-1/2 hoverEffect group-hover:left-0 ${
								isActive(item.href) && "w-1/2"
							}`}
						></span>
						<span
							className={`absolute bottom-0.5 right-1/2 w-0 h-0.5 bg-shop-light-green group-hover:w-1/2 hoverEffect group-hover:right-0 ${
								isActive(item.href) && "w-1/2"
							}`}
						></span>
					</Link>
				);
			})}
		</div>
	);
};

export default HeaderMenu;
