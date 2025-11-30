import Link from "next/link";
import { usePathname } from "next/navigation";
import React, { FC } from "react";
import Logo from "./Logo";
import { headerMenuData } from "@/constants/header-menu.data";
import SocialMedia from "./SocialMedia";
import { useOutsideClick } from "@/hooks/useOutsideClick";

interface SidebarProps {
	isOpen: boolean;
	onClose: () => void;
}

const SideMenu: FC<SidebarProps> = ({ isOpen, onClose }) => {
	// Check current active path
	const pathName = usePathname();
	const isActive = (path: string) => {
		return pathName === path;
	};

	const sideBarRef = useOutsideClick<HTMLDivElement>(onClose);

	return (
		<div
			className={`fixed inset-y-0 h-screen left-0 z-50 w-full bg-black/50 text-white/70 shadow-xl ${isOpen ? "translate-x-0" : "-translate-x-full"} hoverEffect`}
		>
			<div
				ref={sideBarRef}
				className="min-w-65 max-w-85 bg-black h-screen p-10 border-r border-r-shop-light-green flex flex-col gap-6"
			>
				<div className="flex justify-between items-center gap-5">
					<Logo className="text-white" spanDesign="group-hover:text-white" />
					<button
						className="hover:text-shop-light-green hoverEffect"
						onClick={onClose}
					>
						X
					</button>
				</div>
				<div className="flex flex-col space-y-3.5 font-semibold tracking-wide">
					{headerMenuData.map((item, index) => (
						<Link
							key={index}
							href={item.href}
							className={`hover:text-shop-light-green hoverEffect text-sm  ${
								isActive(item.href) && "text-shop-light-green"
							}`}
						>
							{item.title}
						</Link>
					))}
				</div>
				<SocialMedia />
			</div>
		</div>
	);
};

export default SideMenu;
