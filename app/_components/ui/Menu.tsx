'use client';

import {
  Menu,
  MenuButton,
  MenuItem,
  MenuItems,
  Transition,
} from '@headlessui/react';

import {
  HiArchiveBoxXMark,
  HiChevronDown,
  HiPencil,
  HiSquare2Stack,
  HiTrash,
} from 'react-icons/hi2';

export default function MenuDown() {
  return (
    <div className='w-fit text-right'>
      <Menu>
        <MenuButton className='inline-flex items-center gap-2 rounded-md bg-gray-800 py-1.5 px-3 text-sm/6 font-semibold text-white shadow-inner shadow-white/10 focus:outline-none data-[hover]:bg-gray-700 data-[open]:bg-blue-700 data-[focus]:outline-1 data-[focus]:outline-white'>
          Options
          <HiChevronDown className='size-4 fill-white/60' />
        </MenuButton>
        <Transition
          enter='transition ease-out duration-75'
          enterFrom='opacity-0 scale-95'
          enterTo='opacity-100 scale-100'
          leave='transition ease-in duration-100'
          leaveFrom='opacity-100 scale-100'
          leaveTo='opacity-0 scale-95'>
          <MenuItems
            anchor='bottom end'
            className='w-52 origin-top-right rounded-xl border border-white/5 bg-blue-500 p-1 text-sm/6 text-white [--anchor-gap:var(--spacing-1)] focus:outline-none'>
            <MenuItem>
              <button className='group flex w-full items-center gap-2 rounded-lg py-1.5 px-3 data-[focus]:bg-white/10'>
                <HiPencil className='size-4 fill-white/30' />
                Edit
                <kbd className='ml-auto hidden font-sans text-xs text-white/50 group-data-[focus]:inline'>
                  ⌘E
                </kbd>
              </button>
            </MenuItem>
            <MenuItem>
              <button className='group flex w-full items-center gap-2 rounded-lg py-1.5 px-3 data-[focus]:bg-white/10'>
                <HiSquare2Stack className='size-4 fill-white/30' />
                Duplicate
                <kbd className='ml-auto hidden font-sans text-xs text-white/50 group-data-[focus]:inline'>
                  ⌘D
                </kbd>
              </button>
            </MenuItem>
            <div className='my-1 h-px bg-white/5' />
            <MenuItem>
              <button className='group flex w-full items-center gap-2 rounded-lg py-1.5 px-3 data-[focus]:bg-white/10'>
                <HiArchiveBoxXMark className='size-4 fill-white/30' />
                Archive
                <kbd className='ml-auto hidden font-sans text-xs text-white/50 group-data-[focus]:inline'>
                  ⌘A
                </kbd>
              </button>
            </MenuItem>
            <MenuItem>
              <button className='group flex w-full items-center gap-2 rounded-lg py-1.5 px-3 data-[focus]:bg-white/10'>
                <HiTrash className='size-4 fill-white/30' />
                Delete
                <kbd className='ml-auto hidden font-sans text-xs text-white/50 group-data-[focus]:inline'>
                  ⌘D
                </kbd>
              </button>
            </MenuItem>
          </MenuItems>
        </Transition>
      </Menu>
    </div>
  );
}
