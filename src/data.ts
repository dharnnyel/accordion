import { LaptopMinimal, Moon, Sun } from 'lucide-react';

const themes: Themes = {
	light: { name: 'light', Icon: Sun },
	dark: { name: 'dark', Icon: Moon },
	system: { name: 'system', Icon: LaptopMinimal },
};

const accordionItem: AccordionItem[] = [
	{
		id: 1,
		title:
			'Lorem ipsum dolor, sit amet consectetur adipisicing elit.',
		content: `Lorem ipsum dolor sit amet consectetur adipisicing
				elit. Est minus ea laborum labore reprehenderit,
				atque vitae natus repudiandae suscipit rerum error
				nobis hic, accusamus officia eveniet repellendus,
				molestias vero perspiciatis.`,
	},
	{
		id: 2,
		title:
			'Lorem ipsum dolor, sit amet consectetur adipisicing elit.',
		content: `Lorem ipsum dolor sit amet consectetur adipisicing
				elit. Ipsa accusantium ut voluptate illum ab aliquid
				rerum illo, eos modi atque ullam cum nemo tempora
				consequatur distinctio ratione ipsum quaerat. Id
				quasi unde a commodi itaque fugit voluptatibus
				totam, amet modi explicabo qui rem obcaecati
				delectus est illo, recusandae libero. Illo.`,
	},
	{
		id: 3,
		title:
			'Lorem ipsum dolor, sit amet consectetur adipisicing elit.',
		content: `Lorem ipsum, dolor sit amet consectetur adipisicing
				elit. Odio tempora, eum aliquam asperiores natus sit
				aliquid, qui quas dolore consequatur incidunt enim
				nobis omnis tenetur?`,
	},
	{
		id: 4,
		title:
			'Lorem ipsum dolor, sit amet consectetur adipisicing elit.',
		content: `Lorem ipsum, dolor sit amet consectetur adipisicing
				elit.`,
	},
	{
		id: 5,
		title:
			'Lorem ipsum dolor, sit amet consectetur adipisicing elit.',
		content: `Lorem ipsum dolor sit amet consectetur adipisicing
				elit. Accusamus fugiat autem non sunt ipsam sequi
				possimus doloremque ex eos veritatis. Velit sunt,
				atque ut veniam iste repudiandae reprehenderit? Quos
				accusantium quasi fugiat dolor doloremque placeat
				quod molestias beatae rerum cumque!`,
	},
];

export { themes, accordionItem };
