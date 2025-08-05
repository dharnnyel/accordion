import { motion, AnimatePresence } from 'framer-motion';
import { Minus, Plus } from 'lucide-react';
import React, { useState } from 'react';

const AccordionItem: React.FC<AccordionItem> = ({
	id,
	title,
	content,
}) => {
	const [isOpen, setIsOpen] = useState(false);
	return (
		<div className='py-3.5 pr-2.5 pl-1 odd:border-t odd:border-b odd:border-border flex flex-col gap-4'>
			<div
				onClick={() => setIsOpen(!isOpen)}
				className='flex items-center justify-between w-full cursor-pointer'
			>
				<span className='text-sm sm:text-base md:text-lg tracking-tight text-left font-medium'>
					Q{id}. {title}
				</span>
				<div className='relative w-8 h-8'>
					<Plus
						className={`absolute inset-0 font-bold transition-opacity duration-500  ${
							isOpen ? 'opacity-0' : 'opacity-100'
              }`}
            size={28}
					/>
					<Minus
						className={`absolute inset-0 transition-opacity duration-500 ${
							isOpen ? 'opacity-100' : 'opacity-0'
              }`}
            size={28}
					/>
				</div>
				{/* <span className='transition-transform duration-500 ml-10 font-semibold'>
					{isOpen ? (
						<Minus className='transition-transform duration-500' />
					) : (
						<Plus className='transition-transform duration-500' />
					)}
				</span> */}
			</div>
			<AnimatePresence initial={false}>
				{isOpen && (
					<motion.div
						key='content'
						initial={{ height: 0, opacity: 0 }}
						animate={{ height: 'auto', opacity: 1 }}
						exit={{ height: 0, opacity: 0 }}
						transition={{
							duration: 0.3,
							ease: 'easeInOut',
						}}
						className='overflow-hidden text-left text-sm'
					>
						<p className='py-2'>{content}</p>
					</motion.div>
				)}
			</AnimatePresence>
		</div>
	);
};

export default AccordionItem;
