import { Clock, Mail, MapPin, Phone } from "lucide-react";

export interface ContactItemData {
	title: string;
	subtitle: string;
	icon: React.ReactNode;
}

export const contactItemsData: ContactItemData[] = [
	{
		title: "Visit Us",
		subtitle: "New Orlean, USA",
		icon: (
			<MapPin className="h-6 w-6 text-gray-600 group-hover:text-primary transition-colors" />
		),
	},
	{
		title: "Call Us",
		subtitle: "+12 958 648 597",
		icon: (
			<Phone className="h-6 w-6 text-gray-600 group-hover:text-primary transition-colors" />
		),
	},
	{
		title: "Working Hours",
		subtitle: "Mon - Sat: 10:00 AM - 7:00 PM",
		icon: (
			<Clock className="h-6 w-6 text-gray-600 group-hover:text-primary transition-colors" />
		),
	},
	{
		title: "Email Us",
		subtitle: "Shopcart@gmail.com",
		icon: (
			<Mail className="h-6 w-6 text-gray-600 group-hover:text-primary transition-colors" />
		),
	},
];
