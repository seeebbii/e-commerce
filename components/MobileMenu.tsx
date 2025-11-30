"use client";

import { AlignLeft } from "lucide-react";
import React, { useState } from "react";
import SideMenu from "./SideMenu";

const MobileMenu = () => {
	const [isSidebarOpen, setSideBarOpen] = useState(false);

	return (
		<>
			<button onClick={() => setSideBarOpen(!isSidebarOpen)}>
				<AlignLeft className="hover:text-dark hoverEffect md:hidden cursor-pointer" />
			</button>
			<div className="md:hidden">
				<SideMenu
					isOpen={isSidebarOpen}
					onClose={() => setSideBarOpen(false)}
				/>
			</div>
		</>
	);
};

export default MobileMenu;
