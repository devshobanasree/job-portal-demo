'use client';

import { categroies } from '@/constants';
import Image from 'next/image';

import 'swiper/css';
import 'swiper/css/scrollbar';

import { Swiper, SwiperSlide } from 'swiper/react';

import { Scrollbar } from 'swiper/modules';

export default function JobsCategory() {
  return (
    <div className={'space-y-8'}>
      <Swiper
        scrollbar={{
          hide: true,
        }}
        grabCursor={true}
        slidesPerView={6}
        spaceBetween={10}
        modules={[Scrollbar]}
        className=''>
        {categroies.map((category) => (
          <SwiperSlide key={category.id} className={'my-4 mx-4 h-full w-full'}>
            <button
              className={
                'flex w-full h-full items-center justify-center gap-x-4 bg-stone-100 px-2 py-2 rounded-md ring-1 ring-stone-300 hover:ring-blue-500 hover:shadow-lg transition-all delay-150 duration-300 ease-in-out hover:cursor-pointer'
              }>
              <span className={'aspect-square'}>
                <Image
                  src={category.logo}
                  alt={category.title}
                  width={32}
                  height={32}
                  priority
                  className='object-cover w-full h-full'
                />
              </span>
              <span className={'text-xs font-normal'}>{category.title}</span>
            </button>
          </SwiperSlide>
        ))}
      </Swiper>
      <div className={'flex justify-center gap-4 bg-red-500 w-full py-4'}>
        {categroies.map((category) => (
          <button
            className={
              'flex items-center gap-x-2 bg-stone-100 px-4 py-2 rounded-md ring-1 ring-stone-300 hover:ring-blue-500 hover:shadow-lg transition-all delay-150 duration-300 ease-in-out hover:cursor-pointer'
            }
            key={category.id}>
            <span>
              <Image
                src={category.logo}
                alt={category.title}
                width={32}
                height={32}
                priority
                className='object-scale-down w-full h-full'
              />
            </span>
            <span className={'text-xs font-normal'}>{category.title}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
