export {};

declare global {
	type ThemeName = 'light' | 'dark' | 'system';

	type Theme = {
		name: ThemeName;
		Icon: React.ComponentType<React.SVGProps<SVGSVGElement>>;
	};

	type Themes = Record<ThemeName, Theme>;

	type AccordionItem = {
		id: number;
		title: string;
		content: string;
	}

	interface ChangeHandlerEvent extends Event {
		matches: boolean;
	}
}
