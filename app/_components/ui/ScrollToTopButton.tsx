'use client';

import { LuArrowUpCircle } from 'react-icons/lu';

export default function ScrollToTopButton() {
  function handleToScrollTop() {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  }

  return (
    <div
      className={'fixed bottom-4 right-4 rounded-full bg-blue-500 shadow-lg'}>
      <button className={'p-2'} onClick={handleToScrollTop}>
        <span className={'sr-only'}>Scroll</span>
        <span>
          <LuArrowUpCircle
            className={
              'size-4 xs:size-6 md:size-8 lg:size-10 stroke-1 stroke-blue-50'
            }
          />
        </span>
      </button>
    </div>
  );
}
