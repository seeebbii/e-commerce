import { SignInButton } from "@clerk/nextjs";
import React from "react";

const SignIn = () => {
	return (
		<SignInButton mode="modal">
			<button className="text-sm font-semibold hover:text-dark hover:cursor-pointer text-light hoverEffect">
				Login
			</button>
		</SignInButton>
	);
};

export default SignIn;
