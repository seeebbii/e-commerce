import React from "react";
import Logo from "./Logo";
import SocialMedia from "./SocialMedia";
import { SubText, SubTitle } from "./ui/text";
import { categoriesData, quickLinksData } from "../constants/header-menu.data";
import Link from "next/link";
import { Input } from "./ui/input";
import { Button } from "./ui/button";

const FooterBottom = () => {
	return (
		<div className="py-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 border-b items-start">
			{/* Logo */}
			<div className="space-y-4">
				<Logo />
				<SubText>
					Discover curated furniture collections at Shopcart, blending style and
					comfort to elevate your living spaces.
				</SubText>
				<SocialMedia
					className="text-dark/60"
					linkClassName="hover:border-dark"
					iconClassName="group-hover:text-shop-dark-green"
					tooltipClassName="bg-dark text-white"
				/>
			</div>

			{/* Quick Links */}
			<div>
				<SubTitle>Quick Links</SubTitle>
				<ul className="space-y-3 mt-4">
					{quickLinksData?.map((item, index) => (
						<li className="mb-2" key={index}>
							<Link href={item.href}>
								<SubText className="hover:text-shop-light-green hoverEffect font-medium">
									{item.title}
								</SubText>
							</Link>
						</li>
					))}
				</ul>
			</div>

			{/* Categories */}
			<div>
				<SubTitle>Categories</SubTitle>
				<ul className="space-y-3 mt-4">
					{categoriesData?.map((item, index) => (
						<li className="mb-2" key={index}>
							<Link href={`/category/${item.href}`}>
								<SubText className="hover:text-shop-light-green hoverEffect font-medium">
									{item.title}
								</SubText>
							</Link>
						</li>
					))}
				</ul>
			</div>
			{/* News Leter */}
			<div className="space-y-4">
				<SubTitle>News Letter</SubTitle>
				<SubText>
					Subscribe to our newsletter to receive updates and exclusive offers.
				</SubText>
				<form className="space-y-3" action="">
					<Input
						className="w-full"
						placeholder="Enter your email"
						type="email"
						required
					></Input>
					<Button className="w-full">Subscribe</Button>
				</form>
			</div>
		</div>
	);
};

export default FooterBottom;
