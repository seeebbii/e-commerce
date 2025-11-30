import { useEffect, useRef } from "react";

export function useOutsideClick<T extends HTMLElement>(callback: () => void) {
	const ref = useRef<T>(null);

	useEffect(() => {
		const handler = (e: MouseEvent | TouchEvent) => {
			if (ref.current && !ref.current.contains(e.target as Node)) {
				callback();
			}
		};

		document.addEventListener("mousedown", handler, true);
		document.addEventListener("touchstart", handler, true);

		return () => {
			document.removeEventListener("mousedown", handler, true);
			document.removeEventListener("touchstart", handler, true);
		};
	}, [callback]);

	return ref;
}
