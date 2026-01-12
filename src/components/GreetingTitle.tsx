import { useEffect, useState } from "react";

const GreetingTitle = () => {
	const [greeting, setGreeting] = useState("");

	useEffect(() => {
		const currentHour = new Date().getHours();

		if (currentHour >= 5 && currentHour < 12) {
			setGreeting("Good morning");
		} else if (currentHour >= 12 && currentHour < 18) {
			setGreeting("Good afternoon");
		} else {
			setGreeting("Good night");
		}
	}, []);

	return <h1 className="text-3xl font-bold">{greeting}</h1>;
};

export default GreetingTitle;
