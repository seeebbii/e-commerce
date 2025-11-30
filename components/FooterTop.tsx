import {
	ContactItemData,
	contactItemsData,
} from "@/constants/contact-items.data";
import React from "react";

const FooterTop = () => {
	return (
		<div className="grid grid-cols-2 lg:grid-cols-4 gap-8 border-b">
			{contactItemsData?.map((item, index) => (
				<ContactItem key={index} item={item} />
			))}
		</div>
	);
};

const ContactItem = ({ item }: { item: ContactItemData }) => {
	return (
		<div className=" flex items-center gap-3 group hover:bg-gray-50 p-4 transition-colors hoverEffect">
			<div>{item.icon}</div>
			<div className="flex flex-col">
				<h3 className="font-semibold text-gray-900 group-hover:text-black hoverEffect">
					{item.title}
				</h3>
				<p className="text-gray-600 text-sm mt-1 group-hover:text-gray-900 hoverEffect">
					{item.subtitle}
				</p>
			</div>
		</div>
	);
};

export default FooterTop;
