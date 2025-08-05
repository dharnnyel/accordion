import { Accordion, ThemeToggle } from './components';

function App() {
	return (
		<main className='min-h-screen py-3 px-8'>
			<ThemeToggle />
			<section className='max-w-4xl mx-auto py-6'>
				<h1 className='text-center text-2xl sm:text-3xl font-semibold text-heading mb-5'>Frequently asked questions</h1>
				<Accordion />
			</section>
		</main>
	);
}

export default App;
