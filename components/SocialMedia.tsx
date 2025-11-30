import { socialLinksData } from "@/constants/social-links.data";
import React, { FC } from "react";
import {
	Tooltip,
	TooltipContent,
	TooltipProvider,
	TooltipTrigger,
} from "./ui/tooltip";
import { cn } from "@/lib/utils";
import Link from "next/link";

interface Props {
	className?: string;
	iconClassName?: string;
	linkClassName?: string;
	tooltipClassName?: string;
}

const SocialMedia: FC<Props> = ({
	className,
	iconClassName,
	linkClassName,
	tooltipClassName,
}: Props) => {
	return (
		<TooltipProvider>
			<div className={cn("flex items-center gap-3.5", className)}>
				{socialLinksData.map((item, index) => {
					return (
						<Tooltip key={index}>
							<TooltipContent
								className={cn(
									"text-dark bg-white font-semibold",
									tooltipClassName
								)}
							>
								{item.title}
							</TooltipContent>
							<TooltipTrigger asChild>
								<Link
									key={index}
									href={item.href}
									target="_blank"
									rel="noopener noreferrer"
									className={cn(
										"group p-2 border rounded-full hoverEffect hover:border-shop-light-green",
										linkClassName
									)}
								>
									<item.icon
										className={cn(
											"text-light-text group-hover:text-white hoverEffect h-4 w-4",
											iconClassName
										)}
									/>
								</Link>
							</TooltipTrigger>
						</Tooltip>
					);
				})}
			</div>
		</TooltipProvider>
	);
};

export default SocialMedia;
