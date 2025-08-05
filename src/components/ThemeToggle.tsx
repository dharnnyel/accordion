import React, { useState } from 'react'
import { themes } from '../data';
import useTheme from '../hooks/useTheme';

type ThemeToggleProps = {}

const ThemeToggle: React.FC<ThemeToggleProps> = () => {
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const { theme, setTheme } = useTheme();

  const toggleDropdown = () => {
    setDropdownOpen(!dropdownOpen);
  }

  const handleThemeChange = (newTheme: ThemeName) => {
		console.log(newTheme);
    setTheme(newTheme);
    setDropdownOpen(false);
  };

  return (
		<div className='place-items-end place-self-end'>
			<button
				className='flex items-center gap-2 py-2 px-6 rounded border-[1.5px] border-gray-300 cursor-pointer'
				onClick={toggleDropdown}
			>
				{Object.entries(themes).map(
					([key, { name, Icon }]) =>
						name === theme && (
							<Icon
								key={key}
								className='w-4 h-4'
							/>
						)
				)}
				<span className='text-sm capitalize'>{theme}</span>
			</button>
			{dropdownOpen && (
				<div className='absolute bg-white/40 backdrop-filter bg-opacity-10 bg-clip-padding backdrop-blur-sm z-50 w-36 shadow-lg border border-gray-300 rounded-lg mt-2 p-0.5'>
					{Object.entries(themes).map(
						([key, { name, Icon }]) => (
							<button
								key={key}
								className={`flex items-center gap-2 p-2 hover:bg-gray-300 w-full text-left rounded-md ${theme === 'dark' && 'hover:text-black'}`}
								onClick={() => handleThemeChange(name)}
							>
								<Icon className='w-4 h-4' />
								<span className='capitalize'>{name}</span>
							</button>
						)
					)}
				</div>
			)}
		</div>
	);
}

export default ThemeToggle

