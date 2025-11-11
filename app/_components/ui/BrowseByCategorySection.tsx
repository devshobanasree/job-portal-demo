'use client';

import Image from 'next/image';

// Import Swiper React components
import { Swiper, SwiperSlide } from 'swiper/react';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

import {
  A11y,
  Autoplay,
  FreeMode,
  Navigation,
  Pagination,
  Thumbs,
} from 'swiper/modules';

const categories = [
  {
    id: crypto.randomUUID(),
    title: 'Content Writer',
    openJobs: 4,
    logo: 'https://jthemes.com/themes/wp/jobbox/wp-content/uploads/2023/03/content-writer.svg',
  },
  {
    id: crypto.randomUUID(),
    title: 'Human Resource',
    openJobs: 0,
    logo: 'https://jthemes.com/themes/wp/jobbox/wp-content/uploads/2023/03/human-resource.svg',
  },
  {
    id: crypto.randomUUID(),
    title: 'Market Research',
    openJobs: 1,
    logo: 'https://jthemes.com/themes/wp/jobbox/wp-content/uploads/2023/03/customer-service.svg',
  },
  {
    id: crypto.randomUUID(),
    title: 'Retail & Product',
    openJobs: 0,
    logo: 'https://jthemes.com/themes/wp/jobbox/wp-content/uploads/2023/03/retail.svg',
  },
  {
    id: crypto.randomUUID(),
    title: 'Finance',
    openJobs: 2,
    logo: 'https://jthemes.com/themes/wp/jobbox/wp-content/uploads/2023/03/finance.svg',
  },
  {
    id: crypto.randomUUID(),
    title: 'Management',
    openJobs: 0,
    logo: 'https://jthemes.com/themes/wp/jobbox/wp-content/uploads/2023/03/management.svg',
  },
  {
    id: crypto.randomUUID(),
    title: 'Marketing & Sales',
    openJobs: 0,
    logo: 'https://jthemes.com/themes/wp/jobbox/wp-content/uploads/2023/03/sale.svg',
  },
  {
    id: crypto.randomUUID(),
    title: 'Software',
    openJobs: 0,
    logo: 'https://jthemes.com/themes/wp/jobbox/wp-content/uploads/2023/03/marketing.svg',
  },
];

export default function BrowseByCategorySection() {
  return (
    <>
      <div className={'py-4 px-4'}>
        <div className={'grid grid-cols-4 gap-4 hover:cursor-pointer'}>
          {categories.map((category) => (
            <figure
              key={category.id}
              className={
                'bg-white ring-1 ring-blue-500 rounded-md py-4 px-4 hover:cursor-pointer shadow-md hover:shadow-lg transition-all delay-150 duration-300 ease-in-out'
              }>
              <div className={'flex gap-x-4'}>
                <div>
                  <Image
                    src={category.logo}
                    alt={category.title}
                    width={50}
                    height={50}
                    priority
                    className='object-contain w-full h-full'
                  />
                </div>
                <div>
                  <figcaption
                    className={'text-base font-medium hover:text-blue-600'}>
                    {category.title}
                  </figcaption>
                  <p className={'text-xs hover:text-blue-600'}>
                    {category.openJobs <= 0 ? 'No' : category.openJobs} Job
                    Available
                  </p>
                </div>
              </div>
            </figure>
          ))}
        </div>
      </div>
      <Swiper
        rewind={true}
        spaceBetween={0}
        slidesPerView={1}
        navigation={true}
        pagination={{ clickable: true }}
        // grabCursor={true}
        loop={true}
        autoplay={{ delay: 5000, disableOnInteraction: true }}
        freeMode={true}
        // thumbs={{ swiper: thumbsSwiper }}
        modules={[Navigation, Pagination, Thumbs, A11y, Autoplay, FreeMode]}
        className='w-full h-full'
        // onSlideChange={() => console.log('slide change')}
        // onSwiper={(swiper) => console.log(swiper)}
      >
        {Array.from({ length: 5 }).map((_, index) => (
          <SwiperSlide key={index} className={'py-8 px-8'}>
            <div className={'py-4 px-4'}>
              <div className={'grid grid-cols-4 gap-8'}>
                {categories.map((category) => (
                  <figure
                    key={category.id}
                    className={
                      'bg-white ring-1 ring-blue-500 rounded-md py-4 px-4 shadow-md hover:cursor-pointer hover:shadow-lg transition-all delay-150 duration-300 ease-in-out'
                    }>
                    <div className={'flex gap-x-4'}>
                      <div>
                        <Image
                          src={category.logo}
                          alt={category.title}
                          width={50}
                          height={50}
                          priority
                        />
                      </div>
                      <div>
                        <figcaption>{category.title}</figcaption>
                        <p>
                          {category.openJobs <= 0 ? 'No' : category.openJobs}{' '}
                          Job Available
                        </p>
                      </div>
                    </div>
                  </figure>
                ))}
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>

      <div className={'py-4 px-4'}>
        <div className={'grid grid-cols-4 gap-4 hover:cursor-pointer'}>
          {categories.map((category) => (
            <figure
              key={category.id}
              className={
                'bg-white ring-1 ring-blue-500 rounded-md py-4 px-4 shadow-md hover:cursor-pointer hover:shadow-lg transition-all delay-150 duration-300 ease-in-out'
              }>
              <div className={'flex gap-x-4'}>
                <div>
                  <Image
                    src={category.logo}
                    alt={category.title}
                    width={50}
                    height={50}
                    priority
                    className='object-contain w-full h-full'
                  />
                </div>
                <div>
                  <figcaption
                    className={'text-base font-medium hover:text-blue-600'}>
                    {category.title}
                  </figcaption>
                  <p className={'text-xs hover:text-blue-600'}>
                    {category.openJobs <= 0 ? 'No' : category.openJobs} Job
                    Available
                  </p>
                </div>
              </div>
            </figure>
          ))}
        </div>
      </div>
    </>
  );
}
