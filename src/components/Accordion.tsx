import React from 'react';
import { accordionItem } from '../data';
import AccordionItem from './AccordionItem';

type AccordionProps = {};

const Accordion: React.FC<AccordionProps> = () => {
	return (
    <div className='p-4'>
			{accordionItem.map(
				({ id, title, content }: AccordionItem) => (
					<AccordionItem
						key={id}
						title={title}
						content={content}
						id={id}
					/>
				)
			)}
		</div>
	);
};

export default Accordion;
