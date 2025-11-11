import Image from 'next/image';
import Link from 'next/link';
import { HiCheckCircle } from 'react-icons/hi2';
import SectionHeading from './_components/shared/SectionHeading';
import SectionHeadingsWrapper from './_components/shared/SectionHeadingsWrapper';
import SectionSubHeading from './_components/shared/SectionSubHeading';
import SectionWrapper from './_components/shared/SectionWrapper';
import BrowseByCategorySection from './_components/ui/BrowseByCategorySection';
import JobsCategory from './_components/ui/JobsCategory';
import MenuDown from './_components/ui/Menu';

export default function Home() {
  return (
    <main className={'space-y-16'}>
      <HeroSectionBG />

      {/* <HeroSection /> */}
      <section className={''}>
        <SectionWrapper>
          <SectionHeadingsWrapper>
            <SectionHeading>Browse by category</SectionHeading>
            <SectionSubHeading>
              Find the job that&apos;s perfect for you. about 800+ new jobs
              everyday
            </SectionSubHeading>
          </SectionHeadingsWrapper>

          <BrowseByCategorySection />
        </SectionWrapper>
      </section>

      <section>
        <SectionWrapper>
          <HiringBanner />
        </SectionWrapper>
      </section>

      <section className={''}>
        <SectionWrapper>
          <SectionHeadingsWrapper>
            <SectionHeading>Jobs of the day</SectionHeading>
            <SectionSubHeading>
              Search and connect with the right candidates faster
            </SectionSubHeading>
          </SectionHeadingsWrapper>

          <JobsCategory />
        </SectionWrapper>
      </section>

      <section>
        <SectionWrapper>
          <div className={'grid grid-cols-1 lg:grid-cols-2'}>
            {/* Left side */}
            <div className={'relative h-full w-full'}>
              <Image
                src={'/home/Card-graph.png'}
                alt='Card-graph'
                width={200}
                height={200}
                priority
                className='hidden xl:block object-cover w-64 absolute top-10 left-5 z-[1] rounded-3xl shadow-xl ring-1 ring-stone-400'
              />
              <Image
                src={'/home/Medium_Safety.png'}
                alt='Medium_Safety'
                width={200}
                height={200}
                priority
                className='hidden xl:block object-cover w-64 absolute bottom-10 right-5 z-[1] rounded-3xl shadow-xl ring-1 ring-stone-400'
              />
              <figure className={'aspect-square'}>
                <Image
                  src={
                    'https://jthemes.com/themes/wp/jobbox/wp-content/uploads/2023/03/about-center.png'
                  }
                  alt='cta-banner'
                  fill
                  sizes='(max-width: 640px) 100vw, 640px'
                  priority
                  className='object-cover lg:object-scale-down h-full w-full rounded-[2em]'
                />
              </figure>
            </div>

            {/* Right side */}
            <div className={'grid items-center p-10'}>
              <div className={'grid gap-y-4'}>
                <h3 className={'text-stone-500 font-semibold text-3xl'}>
                  Millions Of Jobs.
                </h3>
                <h1
                  className={
                    'text-stone-950 capitalize font-bold text-5xl leading-tight tracking-wide'
                  }>
                  Find the one that&rsquo;s{' '}
                  <span className={'text-blue-600'}>right</span>{' '}
                  <span>for you</span>
                </h1>
                <p
                  className={
                    'text-lg font-normal tracking-tight leading-tight'
                  }>
                  Search all the open positions on the web. Get your own
                  personalized salary estimate. Read reviews on over 600,000
                  companies worldwide. The right job is out there.
                </p>

                <div className={'flex items-center gap-2 flex-wrap'}>
                  <button
                    className={
                      'bg-blue-600 px-6 py-3 text-white text-sm rounded-md hover:to-blue-600'
                    }>
                    Search Jobs
                  </button>
                  <button
                    className={
                      'bg-blue-50 px-6 py-3 text-stone-600 text-sm rounded-md hover:to-blue-100 hover:text-stone-700'
                    }>
                    Learn more
                  </button>
                </div>
              </div>
            </div>
          </div>
        </SectionWrapper>
      </section>

      <section className={'h-96'}>
        <SectionHeadingsWrapper>
          <SectionHeading>Top Recruiters</SectionHeading>
          <SectionSubHeading>
            Discover your next career move, freelance gig, or internship
          </SectionSubHeading>
        </SectionHeadingsWrapper>
      </section>
    </main>
  );
}

function HeroSectionBG() {
  return (
    <div className={'relative aspect-square lg:aspect-[22/9]'}>
      <Image
        src={'/hero-bg-banner.svg'}
        alt='hero-bg-banner'
        fill
        priority
        className='object-cover h-full w-full'
      />
    </div>
  );
}

function HeroSection() {
  return (
    <section className={'absolute top-0 h-full w-full'}>
      <div className={' grid items-center'}>
        <div className={'grid grid-cols-1 lg:grid-cols-2'}>
          {/* LEFT SIDE */}
          <div className={'grid gap-y-8 p-4 md:p-6 lg:p-12'}>
            <h1
              className={
                'text-stone-800 text-6xl font-bold leading-tight tracking-tight'
              }>
              The{' '}
              <span className={'inline-block text-blue-600'}>Easiest Way</span>
              <span className={'inline-block'}>to Get Your New Job</span>
            </h1>

            <p className={'text-xl font-semibold'}>
              Each month, more than 3 million job seekers turn to website in
              their search for work, making over 140,000 applications every
              single day
            </p>

            <div className={'relative isolate bg-white'}>
              <form action='#'>
                <div className='bg-white flex items-center justify-center border py-2 px-2 rounded-2xl gap-2 shadow-2xl'>
                  <MenuDown />
                  <MenuDown />
                  <MenuDown />
                  <label
                    className='relative bg-white flex flex-col md:flex-row items-center justify-center border rounded-2xl gap-2 shadow-2xl focus-within:border-gray-300'
                    htmlFor='search-bar'>
                    <input
                      id='search-bar'
                      placeholder='your keyword here'
                      name='q'
                      className='px-6 py-2 w-full rounded-md flex-1 outline-none bg-white'
                      required={true}
                    />

                    <button
                      type='submit'
                      className='w-full md:w-auto px-6 py-3 bg-black border-black text-white fill-white active:scale-95 duration-100 border will-change-transform overflow-hidden relative rounded-xl transition-all'>
                      <div className='flex items-center transition-all opacity-1'>
                        <span className='text-sm font-semibold whitespace-nowrap truncate mx-auto'>
                          Search
                        </span>
                      </div>
                    </button>
                  </label>
                </div>
              </form>
            </div>

            <div className='animate__ animate__fadeInUp py-4'>
              <strong>Popular Searches:</strong>
              <Link
                className={'underline hover:no-underline'}
                href='https://jthemes.com/themes/wp/jobbox/jobs/?search_category=content-writer'>
                Content Writer
              </Link>
              ,
              <Link
                className={'underline hover:no-underline'}
                href='https://jthemes.com/themes/wp/jobbox/jobs/?search_category=finance'>
                Finance
              </Link>
              ,
              <Link
                className={'underline hover:no-underline'}
                href='https://jthemes.com/themes/wp/jobbox/jobs/?search_category=human-resource'>
                Human Resource
              </Link>
              ,
              <Link
                className={'underline hover:no-underline'}
                href='https://jthemes.com/themes/wp/jobbox/jobs/?search_category=management'>
                Management
              </Link>
            </div>
          </div>

          {/* RIGHT SIDE */}
          <div className={'justify-self-center self-center p-4'}>
            <Image
              src={'/hero-image.png'}
              alt='hero_image'
              width={520}
              height={484}
              priority
              className={'object-cover h-full w-full'}
            />
          </div>
        </div>
      </div>
    </section>
  );
}

function Test() {
  return (
    <div className=''>
      <div className='relative isolate overflow-hidden bg-white sm:shadow-sm'>
        <div className='animate__ animate__fadeIn animated'>
          <form method='get' action='#'>
            <div className='job_filters_wrap d-md-flex'>
              <div className='box-industry'>
                <select
                  className='form-input mr-10 select-active input-industry select2-hidden-accessible'
                  name='search_category'
                  tabIndex={-1}
                  aria-hidden='true'>
                  <option value=''>Industry</option>
                  <option value='content-writer'>Content Writer</option>
                  <option value='finance'>Finance</option>
                  <option value='human-resource'>Human Resource</option>
                  <option value='management'>Management</option>
                  <option value='market-research'>Market Research</option>
                  <option value='marketing-sale'>Marketing &amp; Sale</option>
                  <option value='retail-products'>Retail &amp; Products</option>
                  <option value='software'>Software</option>
                </select>
                <span
                  className='select2 select2-container select2-container--default select2-container--below'
                  dir='ltr'
                  style={{ width: '136.562px;' }}>
                  <span className='selection'>
                    <span
                      className='select2-selection select2-selection--single'
                      role='combobox'
                      aria-haspopup='true'
                      aria-expanded='false'
                      tabIndex={0}
                      aria-labelledby='select2-search_category-zc-container'>
                      <span
                        className='select2-selection__rendered'
                        id='select2-search_category-zc-container'
                        title='Industry'>
                        Industry
                      </span>
                      <span
                        className='select2-selection__arrow'
                        role='presentation'>
                        <b role='presentation'></b>
                      </span>
                    </span>
                  </span>
                  <span className='dropdown-wrapper' aria-hidden='true'></span>
                </span>
              </div>

              <select
                className='form-input mr-10 select-active select2-hidden-accessible'
                name='search_location'
                id='search_location'
                tabIndex={-1}
                aria-hidden='true'>
                <option value=''>Location</option>
                <option value='Denmark'>Denmark</option>
                <option value='New York, Germany'>New York, Germany</option>
                <option value='Paris, France'>Paris, France</option>
                <option value='USA'>USA</option>
                <option value='Australia'>Australia</option>
                <option value='London'>London</option>
                <option value='Holland'>Holland</option>
                <option value='Chicago'>Chicago</option>
                <option value='Germany'>Germany</option>
                <option value='Dallas, Texas'>Dallas, Texas</option>
              </select>
              <span
                className='select2 select2-container select2-container--default select2-container--below'
                dir='ltr'
                style={{ width: '112.075px;' }}>
                <span className='selection'>
                  <span
                    className='select2-selection select2-selection--single'
                    role='combobox'
                    aria-haspopup='true'
                    aria-expanded='false'
                    tabIndex={0}
                    aria-labelledby='select2-search_location-container'>
                    <span
                      className='select2-selection__rendered'
                      id='select2-search_location-container'
                      title='Location'>
                      Location
                    </span>
                    <span
                      className='select2-selection__arrow'
                      role='presentation'>
                      <b role='presentation'></b>
                    </span>
                  </span>
                </span>
                <span className='dropdown-wrapper' aria-hidden='true'></span>
              </span>

              <input
                className='form-input input-keysearch mr-10 ui-autocomplete-input'
                type='text'
                name='search_keywords'
                id='search_keywords'
                placeholder='Keyword'
                autoComplete='off'
              />

              <input
                className='btn btn-default btn-find font-sm'
                type='submit'
                value='Search'
              />
            </div>
          </form>
        </div>

        <div className='animate__ animate__fadeInUp bg-blue-500 py-4'>
          <strong>Popular Searches:</strong>
          <Link
            className={'underline hover:no-underline'}
            href='https://jthemes.com/themes/wp/jobbox/jobs/?search_category=content-writer'>
            Content Writer
          </Link>
          ,
          <Link
            className={'underline hover:no-underline'}
            href='https://jthemes.com/themes/wp/jobbox/jobs/?search_category=finance'>
            Finance
          </Link>
          ,
          <Link
            className={'underline hover:no-underline'}
            href='https://jthemes.com/themes/wp/jobbox/jobs/?search_category=human-resource'>
            Human Resource
          </Link>
          ,
          <Link
            className={'underline hover:no-underline'}
            href='https://jthemes.com/themes/wp/jobbox/jobs/?search_category=management'>
            Management
          </Link>
        </div>
      </div>
    </div>
  );
}

function HiringBanner() {
  return (
    <div
      className={
        'grid grid-cols-4 p-4 ring-1 ring-stone-700 rounded-lg shadow-lg'
      }>
      <div className={'relative aspect-video'}>
        <Image
          src='https://jthemes.com/themes/wp/jobbox/wp-content/themes/jobbox/assets/imgs/page/homepage1/bg-left-hiring.svg'
          alt='hiring-1'
          fill
          sizes='(max-width: 640px) 100vw, 640px'
          priority
          className='object-contain h-full w-full'
        />
      </div>

      <div className={'self-center justify-self-center'}>
        <h3 className={'text-stone-400 font-semibold capitalize'}>
          We Are
          <span
            className={'block text-4xl font-semibold text-stone-800 uppercase'}>
            Hiring
          </span>
        </h3>
        <p className={'text-sm font-medium'}>
          Let&apos;s Work Together & Explore Opportunities
        </p>
      </div>

      <div className={'self-center justify-self-center'}>
        <button
          className={
            'bg-blue-500 rounded-lg text-sm text-white px-4 py-3 inline-flex gap-x-2 items-center justify-center shadow-md hover:cursor-pointer hover:shadow-lg transition-all delay-150 duration-300 ease-in-out'
          }>
          <span>
            <HiCheckCircle />
          </span>
          <span>Apply Now</span>
        </button>
      </div>
      <div className={'relative aspect-video'}>
        <Image
          src='https://jthemes.com/themes/wp/jobbox/wp-content/themes/jobbox/assets/imgs/page/homepage1/bg-right-hiring.svg'
          alt='Hiring-2'
          fill
          sizes='(max-width: 640px) 100vw, 640px'
          priority
          className='object-contain h-full w-full'
        />
      </div>
    </div>
  );
}
