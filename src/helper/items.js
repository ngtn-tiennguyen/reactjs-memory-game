const ITEMS = [
	{
		name: 'Horse',
		image: 'https://www.stardewvalleywiki.com/mediawiki/images/c/c3/Horse.png',
	},
	{
		name: 'Chicken',
		image: 'https://www.stardewvalleywiki.com/mediawiki/images/2/22/White_Chicken.png',
	},
	{
		name: 'Peach',
		image: 'https://www.stardewvalleywiki.com/mediawiki/images/e/e2/Peach.png',
	},
	{
		name: 'Mushroom',
		image: 'https://www.stardewvalleywiki.com/mediawiki/images/4/4b/Purple_Mushroom.png',
	},
	{
		name: 'Apple',
		image: 'https://www.stardewvalleywiki.com/mediawiki/images/7/7d/Apple.png',
	},
	{
		name: 'Salad',
		image: 'https://www.stardewvalleywiki.com/mediawiki/images/7/7e/Salad.png',
	},
	{
		name: 'Mayonnaise',
		image: 'https://www.stardewvalleywiki.com/mediawiki/images/4/4e/Mayonnaise.png',
	},
	{
		name: 'Star',
		image: 'https://www.stardewvalleywiki.com/mediawiki/images/c/cd/Achievement_Star_09.png',
	},
];

const getItems = (count = 2) => {
	const res = [];
	for (let i = 0; i < count; i++) {
		res.push({
			name: ITEMS[i].name,
			image: ITEMS[i].image,
			status: '',
		});
		res.push({
			name: ITEMS[i].name,
			image: ITEMS[i].image,
			status: '',
		});
	}

	return res.sort(() => Math.random() - 0.5);
};

export { getItems };