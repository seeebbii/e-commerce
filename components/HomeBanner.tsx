import React from "react";
import { Title } from "./ui/text";
import Link from "next/link";
import Image from "next/image";
import { banner_1 } from "@/images";

const HomeBanner = () => {
	return (
		<div className="bg-shop-light-pink rounded-md p-y-16 md:p-y-0 px-10 lg:px-24 flex items-center justify-between">
			<div className="space-y-5">
				<Title>
					Grab Upto 50% Off on <br /> Selected headphone
				</Title>
				<Link
					href={"/shop"}
					className="bg-shop-dark-green/90 text-white/90 px-5 py-2 rounded-md text-sm font-semibold hover:text-white hover:bg-shop-dark-green hoverEffect"
				>
					Buy Now
				</Link>
			</div>
			<div>
				<Image
					className="hidden md:inline-flex w-96"
					src={banner_1}
					alt="banner_1"
					width={500}
					height={500}
					priority
				/>
			</div>
		</div>
	);
};

export default HomeBanner;
