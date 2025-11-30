import React from "react";
import Container from "./Container";
import MobileMenu from "./MobileMenu";
import CartIcon from "./CartIcon";
import FavoriteButton from "./FavoriteButton";
import HeaderMenu from "./HeaderMenu";
import Logo from "./Logo";
import SearchBar from "./SearchBar";
import { currentUser } from "@clerk/nextjs/server";
import SignIn from "./SignIn";
import { ClerkLoaded, SignedIn, UserButton } from "@clerk/nextjs";

const Header = async () => {
	const user = await currentUser();

	return (
		<header className="bg-white py-5">
			<Container className="flex justify-between items-center text-light">
				<div className="w-auto md:w-1/3 md:gap-0 flex justify-start items-center gap-2.5">
					<MobileMenu />
					<Logo />
				</div>
				{/* NavButton */}
				<HeaderMenu />
				<div className="w-auto md:w-1/3 flex justify-end items-center gap-5">
					<SearchBar />
					<CartIcon />
					<FavoriteButton />
					<ClerkLoaded>
						<SignedIn>
							<UserButton />
						</SignedIn>
						{!user && <SignIn />}
					</ClerkLoaded>
				</div>
				{/* NavAdmin */}
			</Container>
		</header>
	);
};

export default Header;
