'use client';

import { useState } from 'react';

export default function DropdownButton() {
  const [isOpen, setIsOpen] = useState(false);

  function toggleMenu() {
    setIsOpen((prev) => !prev);
  }

  return (
    <>
      <button
        type='button'
        className='relative inline-flex cursor-pointer select-none items-center rounded-lg bg-blue-600 px-4 py-2.5 text-center text-sm font-medium text-white focus:outline-none focus:ring-4 focus:ring-blue-300 hover:bg-blue-700'
        onClick={toggleMenu}>
        <label
          htmlFor='dropdown-open'
          className='absolute left-0 block h-full w-full cursor-pointer'>
          {' '}
        </label>
        Dropdown button{' '}
        <svg
          className='ml-2 h-4 w-4'
          aria-hidden='true'
          fill='none'
          stroke='currentColor'
          viewBox='0 0 24 24'
          xmlns='http://www.w3.org/2000/svg'>
          <path
            stroke-linecap='round'
            stroke-linejoin='round'
            stroke-width='2'
            d='M19 9l-7 7-7-7'></path>
        </svg>
      </button>
      <input
        type='checkbox'
        className='peer hidden'
        id='dropdown-open'
        checked={isOpen}
      />
    </>
  );
}
