import { categroies } from '@/constants';
import Image from 'next/image';

export default function Jobs() {
  return <div>Jobs</div>;
}

function JobByCategories() {
  return (
    <div>
      {categroies.map((category) => (
        <ul key={category.id}>
          <li key={category.id}>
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
              <h3>{category.title}</h3>
              <p>{category.details}</p>
            </div>
          </li>
        </ul>
      ))}
    </div>
  );
}

function Job() {
  return <div></div>;
}

function TestData() {
  return (
    <div>
      <div className='mt-30'>
        <div className='tab-content' id='myTabContent-1'>
          <div
            className='tab-pane fade active show'
            id='tab-content-writer'
            role='tabpanel'
            aria-labelledby='tab-content-writer'>
            <div className='row row-cols-1 row-cols-md-2 row-cols-lg-3 row-cols-xxl-4 g-4'>
              <div className='col jobbox-grid-item '>
                <div className='card-grid-2 hover-up'>
                  <div className='card-grid-2-image-left'></div>

                  <div className='card-block-info'>
                    <h6 className='mb-1'>
                      <a href='https://jthemes.com/themes/wp/jobbox/job/five-places-must-visit-in-turkey/'>
                        Figma Designer
                      </a>
                    </h6>

                    <div className='d-flex align-items-center gap-3 font-xs color-text-mutted'>
                      <span>
                        <i className='fi-rr-briefcase ms-0 me-1'></i>Full Time
                      </span>
                      <span>
                        <i className='fi-rr-clock ms-0 me-1'></i>
                        <time dateTime='2023-03-16'>Posted 1 year ago</time>
                      </span>
                    </div>

                    <p className='font-sm color-text-paragraph mt-15'>
                      Lorem ipsum dolor sit amet, consectetur adipisicing elit.
                      Recusandae architecto eveniet, dolor quo repellendus
                      pariatur
                    </p>

                    <div className='mt-30 d-flex flex-wrap gap-5'>
                      <span
                        className='btn btn-grey-small'
                        data-url='https://jthemes.com/themes/wp/jobbox/candidate/skill/app/'>
                        App{' '}
                      </span>
                      <span
                        className='btn btn-grey-small'
                        data-url='https://jthemes.com/themes/wp/jobbox/candidate/skill/figma/'>
                        Figma{' '}
                      </span>
                      <span
                        className='btn btn-grey-small'
                        data-url='https://jthemes.com/themes/wp/jobbox/candidate/skill/psd/'>
                        PSD{' '}
                      </span>
                    </div>

                    <div className='card-2-bottom mt-30'>
                      <div className='row align-items-center'>
                        <div className='col-lg-6 col-7'></div>

                        <div className='col-lg-6 col-5 text-end'>
                          <a
                            className='btn btn-apply-now'
                            href='https://jthemes.com/themes/wp/jobbox/job/five-places-must-visit-in-turkey/'>
                            Apply now
                          </a>{' '}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className='col jobbox-grid-item '>
                <div className='card-grid-2 hover-up'>
                  <div className='card-grid-2-image-left'></div>

                  <div className='card-block-info'>
                    <h6 className='mb-1'>
                      <a href='https://jthemes.com/themes/wp/jobbox/job/full-stack-engineer-3/'>
                        Full Stack Engineer
                      </a>
                    </h6>

                    <div className='d-flex align-items-center gap-3 font-xs color-text-mutted'>
                      <span>
                        <i className='fi-rr-briefcase ms-0 me-1'></i>Full Time
                      </span>
                      <span>
                        <i className='fi-rr-clock ms-0 me-1'></i>
                        <time dateTime='2022-09-22'>Posted 2 years ago</time>
                      </span>
                    </div>

                    <p className='font-sm color-text-paragraph mt-15'>
                      Lorem ipsum dolor sit amet, consectetur adipisicing elit.
                      Recusandae architecto eveniet, dolor quo repellendus
                      pariatur
                    </p>

                    <div className='mt-30 d-flex flex-wrap gap-5'>
                      <span
                        className='btn btn-grey-small'
                        data-url='https://jthemes.com/themes/wp/jobbox/candidate/skill/app/'>
                        App{' '}
                      </span>
                      <span
                        className='btn btn-grey-small'
                        data-url='https://jthemes.com/themes/wp/jobbox/candidate/skill/figma/'>
                        Figma{' '}
                      </span>
                      <span
                        className='btn btn-grey-small'
                        data-url='https://jthemes.com/themes/wp/jobbox/candidate/skill/psd/'>
                        PSD{' '}
                      </span>
                    </div>

                    <div className='card-2-bottom mt-30'>
                      <div className='row align-items-center'>
                        <div className='col-lg-6 col-7'></div>

                        <div className='col-lg-6 col-5 text-end'>
                          <a
                            className='btn btn-apply-now'
                            href='https://jthemes.com/themes/wp/jobbox/job/full-stack-engineer-3/'>
                            Apply now
                          </a>{' '}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className='col jobbox-grid-item '>
                <div className='card-grid-2 hover-up'>
                  <div className='card-grid-2-image-left'></div>

                  <div className='card-block-info'>
                    <h6 className='mb-1'>
                      <a href='https://jthemes.com/themes/wp/jobbox/job/ui-ux-designer-fulltime/'>
                        UI / UX Designer fulltime
                      </a>
                    </h6>

                    <div className='d-flex align-items-center gap-3 font-xs color-text-mutted'>
                      <span>
                        <i className='fi-rr-briefcase ms-0 me-1'></i>Full Time
                      </span>
                      <span>
                        <i className='fi-rr-clock ms-0 me-1'></i>
                        <time dateTime='2022-09-22'>Posted 2 years ago</time>
                      </span>
                    </div>

                    <p className='font-sm color-text-paragraph mt-15'>
                      Lorem ipsum dolor sit amet, consectetur adipisicing elit.
                      Recusandae architecto eveniet, dolor quo repellendus
                      pariatur
                    </p>

                    <div className='mt-30 d-flex flex-wrap gap-5'>
                      <span
                        className='btn btn-grey-small'
                        data-url='https://jthemes.com/themes/wp/jobbox/candidate/skill/adobe-xd/'>
                        Adobe XD{' '}
                      </span>
                      <span
                        className='btn btn-grey-small'
                        data-url='https://jthemes.com/themes/wp/jobbox/candidate/skill/figma/'>
                        Figma{' '}
                      </span>
                    </div>

                    <div className='card-2-bottom mt-30'>
                      <div className='row align-items-center'>
                        <div className='col-lg-6 col-7'></div>

                        <div className='col-lg-6 col-5 text-end'>
                          <a
                            className='btn btn-apply-now'
                            href='https://jthemes.com/themes/wp/jobbox/job/ui-ux-designer-fulltime/'>
                            Apply now
                          </a>{' '}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className='col jobbox-grid-item '>
                <div className='card-grid-2 hover-up'>
                  <div className='card-grid-2-image-left'></div>

                  <div className='card-block-info'>
                    <h6 className='mb-1'>
                      <a href='https://jthemes.com/themes/wp/jobbox/?post_type=job_listing&amp;p=261'>
                        Frontend Developer Private
                      </a>
                    </h6>

                    <div className='d-flex align-items-center gap-3 font-xs color-text-mutted'>
                      <span>
                        <i className='fi-rr-briefcase ms-0 me-1'></i>Full Time
                      </span>
                      <span>
                        <i className='fi-rr-clock ms-0 me-1'></i>
                        <time dateTime='2022-09-12'>Posted 2 years ago</time>
                      </span>
                    </div>

                    <p className='font-sm color-text-paragraph mt-15'>
                      Lorem ipsum dolor sit amet, consectetur adipisicing elit.
                      Recusandae architecto eveniet, dolor quo repellendus
                      pariatur
                    </p>

                    <div className='mt-30 d-flex flex-wrap gap-5'>
                      <span
                        className='btn btn-grey-small'
                        data-url='https://jthemes.com/themes/wp/jobbox/candidate/skill/adobe-xd/'>
                        Adobe XD{' '}
                      </span>
                      <span
                        className='btn btn-grey-small'
                        data-url='https://jthemes.com/themes/wp/jobbox/candidate/skill/figma/'>
                        Figma{' '}
                      </span>
                    </div>

                    <div className='card-2-bottom mt-30'>
                      <div className='row align-items-center'>
                        <div className='col-lg-6 col-7'></div>

                        <div className='col-lg-6 col-5 text-end'>
                          <a
                            className='btn btn-apply-now'
                            href='https://jthemes.com/themes/wp/jobbox/?post_type=job_listing&amp;p=261'>
                            Apply now
                          </a>{' '}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className='col jobbox-grid-item '>
                <div className='card-grid-2 hover-up'>
                  <div className='card-grid-2-image-left'></div>

                  <div className='card-block-info'>
                    <h6 className='mb-1'>
                      <a href='https://jthemes.com/themes/wp/jobbox/?post_type=job_listing&amp;p=260'>
                        Java Software Engineer
                      </a>
                    </h6>

                    <div className='d-flex align-items-center gap-3 font-xs color-text-mutted'>
                      <span>
                        <i className='fi-rr-briefcase ms-0 me-1'></i>Part Time
                      </span>
                      <span>
                        <i className='fi-rr-clock ms-0 me-1'></i>
                        <time dateTime='2022-09-12'>Posted 2 years ago</time>
                      </span>
                    </div>

                    <p className='font-sm color-text-paragraph mt-15'>
                      Lorem ipsum dolor sit amet, consectetur adipisicing elit.
                      Recusandae architecto eveniet, dolor quo repellendus
                      pariatur
                    </p>

                    <div className='mt-30 d-flex flex-wrap gap-5'>
                      <span
                        className='btn btn-grey-small'
                        data-url='https://jthemes.com/themes/wp/jobbox/candidate/skill/digital/'>
                        Digital{' '}
                      </span>
                      <span
                        className='btn btn-grey-small'
                        data-url='https://jthemes.com/themes/wp/jobbox/candidate/skill/java/'>
                        Java{' '}
                      </span>
                    </div>

                    <div className='card-2-bottom mt-30'>
                      <div className='row align-items-center'>
                        <div className='col-lg-6 col-7'></div>

                        <div className='col-lg-6 col-5 text-end'>
                          <a
                            className='btn btn-apply-now'
                            href='https://jthemes.com/themes/wp/jobbox/?post_type=job_listing&amp;p=260'>
                            Apply now
                          </a>{' '}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className='col jobbox-grid-item '>
                <div className='card-grid-2 hover-up'>
                  <div className='card-grid-2-image-left'></div>

                  <div className='card-block-info'>
                    <h6 className='mb-1'>
                      <a href='https://jthemes.com/themes/wp/jobbox/?post_type=job_listing&amp;p=259'>
                        Full Stack Engineer
                      </a>
                    </h6>

                    <div className='d-flex align-items-center gap-3 font-xs color-text-mutted'>
                      <span>
                        <i className='fi-rr-briefcase ms-0 me-1'></i>Full Time
                      </span>
                      <span>
                        <i className='fi-rr-clock ms-0 me-1'></i>
                        <time dateTime='2022-09-12'>Posted 2 years ago</time>
                      </span>
                    </div>

                    <p className='font-sm color-text-paragraph mt-15'>
                      Lorem ipsum dolor sit amet, consectetur adipisicing elit.
                      Recusandae architecto eveniet, dolor quo repellendus
                      pariatur
                    </p>

                    <div className='mt-30 d-flex flex-wrap gap-5'>
                      <span
                        className='btn btn-grey-small'
                        data-url='https://jthemes.com/themes/wp/jobbox/candidate/skill/digital/'>
                        Digital{' '}
                      </span>
                      <span
                        className='btn btn-grey-small'
                        data-url='https://jthemes.com/themes/wp/jobbox/candidate/skill/figma/'>
                        Figma{' '}
                      </span>
                      <span
                        className='btn btn-grey-small'
                        data-url='https://jthemes.com/themes/wp/jobbox/candidate/skill/java/'>
                        Java{' '}
                      </span>
                    </div>

                    <div className='card-2-bottom mt-30'>
                      <div className='row align-items-center'>
                        <div className='col-lg-6 col-7'></div>

                        <div className='col-lg-6 col-5 text-end'>
                          <a
                            className='btn btn-apply-now'
                            href='https://jthemes.com/themes/wp/jobbox/?post_type=job_listing&amp;p=259'>
                            Apply now
                          </a>{' '}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className='col jobbox-grid-item '>
                <div className='card-grid-2 hover-up'>
                  <div className='card-grid-2-image-left'></div>

                  <div className='card-block-info'>
                    <h6 className='mb-1'>
                      <a href='https://jthemes.com/themes/wp/jobbox/?post_type=job_listing&amp;p=246'>
                        Java Software Engineer
                      </a>
                    </h6>

                    <div className='d-flex align-items-center gap-3 font-xs color-text-mutted'>
                      <span>
                        <i className='fi-rr-briefcase ms-0 me-1'></i>Full Time
                      </span>
                      <span>
                        <i className='fi-rr-clock ms-0 me-1'></i>
                        <time dateTime='2022-09-11'>Posted 2 years ago</time>
                      </span>
                    </div>

                    <p className='font-sm color-text-paragraph mt-15'>
                      Lorem ipsum dolor sit amet, consectetur adipisicing elit.
                      Recusandae architecto eveniet, dolor quo repellendus
                      pariatur
                    </p>

                    <div className='mt-30 d-flex flex-wrap gap-5'>
                      <span
                        className='btn btn-grey-small'
                        data-url='https://jthemes.com/themes/wp/jobbox/candidate/skill/app/'>
                        App{' '}
                      </span>
                      <span
                        className='btn btn-grey-small'
                        data-url='https://jthemes.com/themes/wp/jobbox/candidate/skill/digital/'>
                        Digital{' '}
                      </span>
                      <span
                        className='btn btn-grey-small'
                        data-url='https://jthemes.com/themes/wp/jobbox/candidate/skill/java/'>
                        Java{' '}
                      </span>
                    </div>

                    <div className='card-2-bottom mt-30'>
                      <div className='row align-items-center'>
                        <div className='col-lg-6 col-7'></div>

                        <div className='col-lg-6 col-5 text-end'>
                          <a
                            className='btn btn-apply-now'
                            href='https://jthemes.com/themes/wp/jobbox/?post_type=job_listing&amp;p=246'>
                            Apply now
                          </a>{' '}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div
            className='tab-pane fade'
            id='tab-finance'
            role='tabpanel'
            aria-labelledby='tab-finance'>
            <div className='row row-cols-1 row-cols-md-2 row-cols-lg-3 row-cols-xxl-4 g-4'>
              <div className='col jobbox-grid-item '>
                <div className='card-grid-2 hover-up'>
                  <div className='card-grid-2-image-left'></div>

                  <div className='card-block-info'>
                    <h6 className='mb-1'>
                      <a href='https://jthemes.com/themes/wp/jobbox/job/five-places-must-visit-in-turkey/'>
                        Figma Designer
                      </a>
                    </h6>

                    <div className='d-flex align-items-center gap-3 font-xs color-text-mutted'>
                      <span>
                        <i className='fi-rr-briefcase ms-0 me-1'></i>Full Time
                      </span>
                      <span>
                        <i className='fi-rr-clock ms-0 me-1'></i>
                        <time dateTime='2023-03-16'>Posted 1 year ago</time>
                      </span>
                    </div>

                    <p className='font-sm color-text-paragraph mt-15'>
                      Lorem ipsum dolor sit amet, consectetur adipisicing elit.
                      Recusandae architecto eveniet, dolor quo repellendus
                      pariatur
                    </p>

                    <div className='mt-30 d-flex flex-wrap gap-5'>
                      <span
                        className='btn btn-grey-small'
                        data-url='https://jthemes.com/themes/wp/jobbox/candidate/skill/app/'>
                        App{' '}
                      </span>
                      <span
                        className='btn btn-grey-small'
                        data-url='https://jthemes.com/themes/wp/jobbox/candidate/skill/figma/'>
                        Figma{' '}
                      </span>
                      <span
                        className='btn btn-grey-small'
                        data-url='https://jthemes.com/themes/wp/jobbox/candidate/skill/psd/'>
                        PSD{' '}
                      </span>
                    </div>

                    <div className='card-2-bottom mt-30'>
                      <div className='row align-items-center'>
                        <div className='col-lg-6 col-7'></div>

                        <div className='col-lg-6 col-5 text-end'>
                          <a
                            className='btn btn-apply-now'
                            href='https://jthemes.com/themes/wp/jobbox/job/five-places-must-visit-in-turkey/'>
                            Apply now
                          </a>{' '}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className='col jobbox-grid-item '>
                <div className='card-grid-2 hover-up'>
                  <div className='card-grid-2-image-left'></div>

                  <div className='card-block-info'>
                    <h6 className='mb-1'>
                      <a href='https://jthemes.com/themes/wp/jobbox/job/ui-ux-designer-fulltime/'>
                        UI / UX Designer fulltime
                      </a>
                    </h6>

                    <div className='d-flex align-items-center gap-3 font-xs color-text-mutted'>
                      <span>
                        <i className='fi-rr-briefcase ms-0 me-1'></i>Full Time
                      </span>
                      <span>
                        <i className='fi-rr-clock ms-0 me-1'></i>
                        <time dateTime='2022-09-22'>Posted 2 years ago</time>
                      </span>
                    </div>

                    <p className='font-sm color-text-paragraph mt-15'>
                      Lorem ipsum dolor sit amet, consectetur adipisicing elit.
                      Recusandae architecto eveniet, dolor quo repellendus
                      pariatur
                    </p>

                    <div className='mt-30 d-flex flex-wrap gap-5'>
                      <span
                        className='btn btn-grey-small'
                        data-url='https://jthemes.com/themes/wp/jobbox/candidate/skill/adobe-xd/'>
                        Adobe XD{' '}
                      </span>
                      <span
                        className='btn btn-grey-small'
                        data-url='https://jthemes.com/themes/wp/jobbox/candidate/skill/figma/'>
                        Figma{' '}
                      </span>
                    </div>

                    <div className='card-2-bottom mt-30'>
                      <div className='row align-items-center'>
                        <div className='col-lg-6 col-7'></div>

                        <div className='col-lg-6 col-5 text-end'>
                          <a
                            className='btn btn-apply-now'
                            href='https://jthemes.com/themes/wp/jobbox/job/ui-ux-designer-fulltime/'>
                            Apply now
                          </a>{' '}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className='col jobbox-grid-item '>
                <div className='card-grid-2 hover-up'>
                  <div className='card-grid-2-image-left'></div>

                  <div className='card-block-info'>
                    <h6 className='mb-1'>
                      <a href='https://jthemes.com/themes/wp/jobbox/?post_type=job_listing&amp;p=255'>
                        Products Manager
                      </a>
                    </h6>

                    <div className='d-flex align-items-center gap-3 font-xs color-text-mutted'>
                      <span>
                        <i className='fi-rr-briefcase ms-0 me-1'></i>Full Time
                      </span>
                      <span>
                        <i className='fi-rr-clock ms-0 me-1'></i>
                        <time dateTime='2022-09-11'>Posted 2 years ago</time>
                      </span>
                    </div>

                    <p className='font-sm color-text-paragraph mt-15'>
                      Lorem ipsum dolor sit amet, consectetur adipisicing elit.
                      Recusandae architecto eveniet, dolor quo repellendus
                      pariatur
                    </p>

                    <div className='mt-30 d-flex flex-wrap gap-5'>
                      <span
                        className='btn btn-grey-small'
                        data-url='https://jthemes.com/themes/wp/jobbox/candidate/skill/app/'>
                        App{' '}
                      </span>
                      <span
                        className='btn btn-grey-small'
                        data-url='https://jthemes.com/themes/wp/jobbox/candidate/skill/digital/'>
                        Digital{' '}
                      </span>
                      <span
                        className='btn btn-grey-small'
                        data-url='https://jthemes.com/themes/wp/jobbox/candidate/skill/photoshop/'>
                        Photoshop{' '}
                      </span>
                    </div>

                    <div className='card-2-bottom mt-30'>
                      <div className='row align-items-center'>
                        <div className='col-lg-6 col-7'></div>

                        <div className='col-lg-6 col-5 text-end'>
                          <a
                            className='btn btn-apply-now'
                            href='https://jthemes.com/themes/wp/jobbox/?post_type=job_listing&amp;p=255'>
                            Apply now
                          </a>{' '}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className='col jobbox-grid-item '>
                <div className='card-grid-2 hover-up'>
                  <div className='card-grid-2-image-left'></div>

                  <div className='card-block-info'>
                    <h6 className='mb-1'>
                      <a href='https://jthemes.com/themes/wp/jobbox/?post_type=job_listing&amp;p=254'>
                        Senior System Engineer
                      </a>
                    </h6>

                    <div className='d-flex align-items-center gap-3 font-xs color-text-mutted'>
                      <span>
                        <i className='fi-rr-briefcase ms-0 me-1'></i>Freelance
                      </span>
                      <span>
                        <i className='fi-rr-clock ms-0 me-1'></i>
                        <time dateTime='2022-09-11'>Posted 2 years ago</time>
                      </span>
                    </div>

                    <p className='font-sm color-text-paragraph mt-15'>
                      Lorem ipsum dolor sit amet, consectetur adipisicing elit.
                      Recusandae architecto eveniet, dolor quo repellendus
                      pariatur
                    </p>

                    <div className='mt-30 d-flex flex-wrap gap-5'>
                      <span
                        className='btn btn-grey-small'
                        data-url='https://jthemes.com/themes/wp/jobbox/candidate/skill/app/'>
                        App{' '}
                      </span>
                      <span
                        className='btn btn-grey-small'
                        data-url='https://jthemes.com/themes/wp/jobbox/candidate/skill/digital/'>
                        Digital{' '}
                      </span>
                      <span
                        className='btn btn-grey-small'
                        data-url='https://jthemes.com/themes/wp/jobbox/candidate/skill/java/'>
                        Java{' '}
                      </span>
                    </div>

                    <div className='card-2-bottom mt-30'>
                      <div className='row align-items-center'>
                        <div className='col-lg-6 col-7'></div>

                        <div className='col-lg-6 col-5 text-end'>
                          <a
                            className='btn btn-apply-now'
                            href='https://jthemes.com/themes/wp/jobbox/?post_type=job_listing&amp;p=254'>
                            Apply now
                          </a>{' '}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className='col jobbox-grid-item '>
                <div className='card-grid-2 hover-up'>
                  <div className='card-grid-2-image-left'></div>

                  <div className='card-block-info'>
                    <h6 className='mb-1'>
                      <a href='https://jthemes.com/themes/wp/jobbox/?post_type=job_listing&amp;p=253'>
                        React Native Web Developer
                      </a>
                    </h6>

                    <div className='d-flex align-items-center gap-3 font-xs color-text-mutted'>
                      <span>
                        <i className='fi-rr-briefcase ms-0 me-1'></i>Temporary
                      </span>
                      <span>
                        <i className='fi-rr-clock ms-0 me-1'></i>
                        <time dateTime='2022-09-11'>Posted 2 years ago</time>
                      </span>
                    </div>

                    <p className='font-sm color-text-paragraph mt-15'>
                      Lorem ipsum dolor sit amet, consectetur adipisicing elit.
                      Recusandae architecto eveniet, dolor quo repellendus
                      pariatur
                    </p>

                    <div className='mt-30 d-flex flex-wrap gap-5'>
                      <span
                        className='btn btn-grey-small'
                        data-url='https://jthemes.com/themes/wp/jobbox/candidate/skill/adobe-xd/'>
                        Adobe XD{' '}
                      </span>
                      <span
                        className='btn btn-grey-small'
                        data-url='https://jthemes.com/themes/wp/jobbox/candidate/skill/app/'>
                        App{' '}
                      </span>
                      <span
                        className='btn btn-grey-small'
                        data-url='https://jthemes.com/themes/wp/jobbox/candidate/skill/digital/'>
                        Digital{' '}
                      </span>
                    </div>

                    <div className='card-2-bottom mt-30'>
                      <div className='row align-items-center'>
                        <div className='col-lg-6 col-7'></div>

                        <div className='col-lg-6 col-5 text-end'>
                          <a
                            className='btn btn-apply-now'
                            href='https://jthemes.com/themes/wp/jobbox/?post_type=job_listing&amp;p=253'>
                            Apply now
                          </a>{' '}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div
            className='tab-pane fade'
            id='tab-human-resource'
            role='tabpanel'
            aria-labelledby='tab-human-resource'>
            <div className='row row-cols-1 row-cols-md-2 row-cols-lg-3 row-cols-xxl-4 g-4'>
              <div className='col jobbox-grid-item '>
                <div className='card-grid-2 hover-up'>
                  <div className='card-grid-2-image-left'></div>

                  <div className='card-block-info'>
                    <h6 className='mb-1'>
                      <a href='https://jthemes.com/themes/wp/jobbox/?post_type=job_listing&amp;p=525'>
                        React Native Web Developer
                      </a>
                    </h6>

                    <div className='d-flex align-items-center gap-3 font-xs color-text-mutted'>
                      <span>
                        <i className='fi-rr-briefcase ms-0 me-1'></i>Full Time
                      </span>
                      <span>
                        <i className='fi-rr-clock ms-0 me-1'></i>
                        <time dateTime='2022-09-22'>Posted 2 years ago</time>
                      </span>
                    </div>

                    <p className='font-sm color-text-paragraph mt-15'>
                      Lorem ipsum dolor sit amet, consectetur adipisicing elit.
                      Recusandae architecto eveniet, dolor quo repellendus
                      pariatur
                    </p>

                    <div className='mt-30 d-flex flex-wrap gap-5'>
                      <span
                        className='btn btn-grey-small'
                        data-url='https://jthemes.com/themes/wp/jobbox/candidate/skill/app/'>
                        App{' '}
                      </span>
                      <span
                        className='btn btn-grey-small'
                        data-url='https://jthemes.com/themes/wp/jobbox/candidate/skill/digital/'>
                        Digital{' '}
                      </span>
                      <span
                        className='btn btn-grey-small'
                        data-url='https://jthemes.com/themes/wp/jobbox/candidate/skill/photoshop/'>
                        Photoshop{' '}
                      </span>
                    </div>

                    <div className='card-2-bottom mt-30'>
                      <div className='row align-items-center'>
                        <div className='col-lg-6 col-7'></div>

                        <div className='col-lg-6 col-5 text-end'>
                          <a
                            className='btn btn-apply-now'
                            href='https://jthemes.com/themes/wp/jobbox/?post_type=job_listing&amp;p=525'>
                            Apply now
                          </a>{' '}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className='col jobbox-grid-item '>
                <div className='card-grid-2 hover-up'>
                  <div className='card-grid-2-image-left'></div>

                  <div className='card-block-info'>
                    <h6 className='mb-1'>
                      <a href='https://jthemes.com/themes/wp/jobbox/?post_type=job_listing&amp;p=253'>
                        React Native Web Developer
                      </a>
                    </h6>

                    <div className='d-flex align-items-center gap-3 font-xs color-text-mutted'>
                      <span>
                        <i className='fi-rr-briefcase ms-0 me-1'></i>Temporary
                      </span>
                      <span>
                        <i className='fi-rr-clock ms-0 me-1'></i>
                        <time dateTime='2022-09-11'>Posted 2 years ago</time>
                      </span>
                    </div>

                    <p className='font-sm color-text-paragraph mt-15'>
                      Lorem ipsum dolor sit amet, consectetur adipisicing elit.
                      Recusandae architecto eveniet, dolor quo repellendus
                      pariatur
                    </p>

                    <div className='mt-30 d-flex flex-wrap gap-5'>
                      <span
                        className='btn btn-grey-small'
                        data-url='https://jthemes.com/themes/wp/jobbox/candidate/skill/adobe-xd/'>
                        Adobe XD{' '}
                      </span>
                      <span
                        className='btn btn-grey-small'
                        data-url='https://jthemes.com/themes/wp/jobbox/candidate/skill/app/'>
                        App{' '}
                      </span>
                      <span
                        className='btn btn-grey-small'
                        data-url='https://jthemes.com/themes/wp/jobbox/candidate/skill/digital/'>
                        Digital{' '}
                      </span>
                    </div>

                    <div className='card-2-bottom mt-30'>
                      <div className='row align-items-center'>
                        <div className='col-lg-6 col-7'></div>

                        <div className='col-lg-6 col-5 text-end'>
                          <a
                            className='btn btn-apply-now'
                            href='https://jthemes.com/themes/wp/jobbox/?post_type=job_listing&amp;p=253'>
                            Apply now
                          </a>{' '}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className='col jobbox-grid-item '>
                <div className='card-grid-2 hover-up'>
                  <div className='card-grid-2-image-left'></div>

                  <div className='card-block-info'>
                    <h6 className='mb-1'>
                      <a href='https://jthemes.com/themes/wp/jobbox/?post_type=job_listing&amp;p=239'>
                        Full Stack Engineer
                      </a>
                    </h6>

                    <div className='d-flex align-items-center gap-3 font-xs color-text-mutted'>
                      <span>
                        <i className='fi-rr-briefcase ms-0 me-1'></i>Full Time
                      </span>
                      <span>
                        <i className='fi-rr-clock ms-0 me-1'></i>
                        <time dateTime='2022-09-11'>Posted 2 years ago</time>
                      </span>
                    </div>

                    <p className='font-sm color-text-paragraph mt-15'>
                      Lorem ipsum dolor sit amet, consectetur adipisicing elit.
                      Recusandae architecto eveniet, dolor quo repellendus
                      pariatur
                    </p>

                    <div className='mt-30 d-flex flex-wrap gap-5'>
                      <span
                        className='btn btn-grey-small'
                        data-url='https://jthemes.com/themes/wp/jobbox/candidate/skill/figma/'>
                        Figma{' '}
                      </span>
                      <span
                        className='btn btn-grey-small'
                        data-url='https://jthemes.com/themes/wp/jobbox/candidate/skill/photoshop/'>
                        Photoshop{' '}
                      </span>
                      <span
                        className='btn btn-grey-small'
                        data-url='https://jthemes.com/themes/wp/jobbox/candidate/skill/psd/'>
                        PSD{' '}
                      </span>
                    </div>

                    <div className='card-2-bottom mt-30'>
                      <div className='row align-items-center'>
                        <div className='col-lg-6 col-7'></div>

                        <div className='col-lg-6 col-5 text-end'>
                          <a
                            className='btn btn-apply-now'
                            href='https://jthemes.com/themes/wp/jobbox/?post_type=job_listing&amp;p=239'>
                            Apply now
                          </a>{' '}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className='col jobbox-grid-item '>
                <div className='card-grid-2 hover-up'>
                  <div className='card-grid-2-image-left'></div>

                  <div className='card-block-info'>
                    <h6 className='mb-1'>
                      <a href='https://jthemes.com/themes/wp/jobbox/?post_type=job_listing&amp;p=237'>
                        UI / UX Designer
                      </a>
                    </h6>

                    <div className='d-flex align-items-center gap-3 font-xs color-text-mutted'>
                      <span>
                        <i className='fi-rr-briefcase ms-0 me-1'></i>Internship
                      </span>
                      <span>
                        <i className='fi-rr-clock ms-0 me-1'></i>
                        <time dateTime='2022-09-11'>Posted 2 years ago</time>
                      </span>
                    </div>

                    <p className='font-sm color-text-paragraph mt-15'>
                      Lorem ipsum dolor sit amet, consectetur adipisicing elit.
                      Recusandae architecto eveniet, dolor quo repellendus
                      pariatur
                    </p>

                    <div className='mt-30 d-flex flex-wrap gap-5'>
                      <span
                        className='btn btn-grey-small'
                        data-url='https://jthemes.com/themes/wp/jobbox/candidate/skill/adobe-xd/'>
                        Adobe XD{' '}
                      </span>
                      <span
                        className='btn btn-grey-small'
                        data-url='https://jthemes.com/themes/wp/jobbox/candidate/skill/figma/'>
                        Figma{' '}
                      </span>
                    </div>

                    <div className='card-2-bottom mt-30'>
                      <div className='row align-items-center'>
                        <div className='col-lg-6 col-7'></div>

                        <div className='col-lg-6 col-5 text-end'>
                          <a
                            className='btn btn-apply-now'
                            href='https://jthemes.com/themes/wp/jobbox/?post_type=job_listing&amp;p=237'>
                            Apply now
                          </a>{' '}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div
            className='tab-pane fade'
            id='tab-management'
            role='tabpanel'
            aria-labelledby='tab-management'>
            <div className='row row-cols-1 row-cols-md-2 row-cols-lg-3 row-cols-xxl-4 g-4'>
              <div className='col jobbox-grid-item '>
                <div className='card-grid-2 hover-up'>
                  <div className='card-grid-2-image-left'></div>

                  <div className='card-block-info'>
                    <h6 className='mb-1'>
                      <a href='https://jthemes.com/themes/wp/jobbox/?post_type=job_listing&amp;p=526'>
                        Senior System Engineer
                      </a>
                    </h6>

                    <div className='d-flex align-items-center gap-3 font-xs color-text-mutted'>
                      <span>
                        <i className='fi-rr-briefcase ms-0 me-1'></i>Temporary
                      </span>
                      <span>
                        <i className='fi-rr-clock ms-0 me-1'></i>
                        <time dateTime='2022-09-22'>Posted 2 years ago</time>
                      </span>
                    </div>

                    <p className='font-sm color-text-paragraph mt-15'>
                      Lorem ipsum dolor sit amet, consectetur adipisicing elit.
                      Recusandae architecto eveniet, dolor quo repellendus
                      pariatur
                    </p>

                    <div className='mt-30 d-flex flex-wrap gap-5'>
                      <span
                        className='btn btn-grey-small'
                        data-url='https://jthemes.com/themes/wp/jobbox/candidate/skill/digital/'>
                        Digital{' '}
                      </span>
                      <span
                        className='btn btn-grey-small'
                        data-url='https://jthemes.com/themes/wp/jobbox/candidate/skill/figma/'>
                        Figma{' '}
                      </span>
                      <span
                        className='btn btn-grey-small'
                        data-url='https://jthemes.com/themes/wp/jobbox/candidate/skill/photoshop/'>
                        Photoshop{' '}
                      </span>
                    </div>

                    <div className='card-2-bottom mt-30'>
                      <div className='row align-items-center'>
                        <div className='col-lg-6 col-7'></div>

                        <div className='col-lg-6 col-5 text-end'>
                          <a
                            className='btn btn-apply-now'
                            href='https://jthemes.com/themes/wp/jobbox/?post_type=job_listing&amp;p=526'>
                            Apply now
                          </a>{' '}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className='col jobbox-grid-item '>
                <div className='card-grid-2 hover-up'>
                  <div className='card-grid-2-image-left'></div>

                  <div className='card-block-info'>
                    <h6 className='mb-1'>
                      <a href='https://jthemes.com/themes/wp/jobbox/?post_type=job_listing&amp;p=254'>
                        Senior System Engineer
                      </a>
                    </h6>

                    <div className='d-flex align-items-center gap-3 font-xs color-text-mutted'>
                      <span>
                        <i className='fi-rr-briefcase ms-0 me-1'></i>Freelance
                      </span>
                      <span>
                        <i className='fi-rr-clock ms-0 me-1'></i>
                        <time dateTime='2022-09-11'>Posted 2 years ago</time>
                      </span>
                    </div>

                    <p className='font-sm color-text-paragraph mt-15'>
                      Lorem ipsum dolor sit amet, consectetur adipisicing elit.
                      Recusandae architecto eveniet, dolor quo repellendus
                      pariatur
                    </p>

                    <div className='mt-30 d-flex flex-wrap gap-5'>
                      <span
                        className='btn btn-grey-small'
                        data-url='https://jthemes.com/themes/wp/jobbox/candidate/skill/app/'>
                        App{' '}
                      </span>
                      <span
                        className='btn btn-grey-small'
                        data-url='https://jthemes.com/themes/wp/jobbox/candidate/skill/digital/'>
                        Digital{' '}
                      </span>
                      <span
                        className='btn btn-grey-small'
                        data-url='https://jthemes.com/themes/wp/jobbox/candidate/skill/java/'>
                        Java{' '}
                      </span>
                    </div>

                    <div className='card-2-bottom mt-30'>
                      <div className='row align-items-center'>
                        <div className='col-lg-6 col-7'></div>

                        <div className='col-lg-6 col-5 text-end'>
                          <a
                            className='btn btn-apply-now'
                            href='https://jthemes.com/themes/wp/jobbox/?post_type=job_listing&amp;p=254'>
                            Apply now
                          </a>{' '}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className='col jobbox-grid-item '>
                <div className='card-grid-2 hover-up'>
                  <div className='card-grid-2-image-left'></div>

                  <div className='card-block-info'>
                    <h6 className='mb-1'>
                      <a href='https://jthemes.com/themes/wp/jobbox/?post_type=job_listing&amp;p=253'>
                        React Native Web Developer
                      </a>
                    </h6>

                    <div className='d-flex align-items-center gap-3 font-xs color-text-mutted'>
                      <span>
                        <i className='fi-rr-briefcase ms-0 me-1'></i>Temporary
                      </span>
                      <span>
                        <i className='fi-rr-clock ms-0 me-1'></i>
                        <time dateTime='2022-09-11'>Posted 2 years ago</time>
                      </span>
                    </div>

                    <p className='font-sm color-text-paragraph mt-15'>
                      Lorem ipsum dolor sit amet, consectetur adipisicing elit.
                      Recusandae architecto eveniet, dolor quo repellendus
                      pariatur
                    </p>

                    <div className='mt-30 d-flex flex-wrap gap-5'>
                      <span
                        className='btn btn-grey-small'
                        data-url='https://jthemes.com/themes/wp/jobbox/candidate/skill/adobe-xd/'>
                        Adobe XD{' '}
                      </span>
                      <span
                        className='btn btn-grey-small'
                        data-url='https://jthemes.com/themes/wp/jobbox/candidate/skill/app/'>
                        App{' '}
                      </span>
                      <span
                        className='btn btn-grey-small'
                        data-url='https://jthemes.com/themes/wp/jobbox/candidate/skill/digital/'>
                        Digital{' '}
                      </span>
                    </div>

                    <div className='card-2-bottom mt-30'>
                      <div className='row align-items-center'>
                        <div className='col-lg-6 col-7'></div>

                        <div className='col-lg-6 col-5 text-end'>
                          <a
                            className='btn btn-apply-now'
                            href='https://jthemes.com/themes/wp/jobbox/?post_type=job_listing&amp;p=253'>
                            Apply now
                          </a>{' '}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className='col jobbox-grid-item '>
                <div className='card-grid-2 hover-up'>
                  <div className='card-grid-2-image-left'></div>

                  <div className='card-block-info'>
                    <h6 className='mb-1'>
                      <a href='https://jthemes.com/themes/wp/jobbox/?post_type=job_listing&amp;p=239'>
                        Full Stack Engineer
                      </a>
                    </h6>

                    <div className='d-flex align-items-center gap-3 font-xs color-text-mutted'>
                      <span>
                        <i className='fi-rr-briefcase ms-0 me-1'></i>Full Time
                      </span>
                      <span>
                        <i className='fi-rr-clock ms-0 me-1'></i>
                        <time dateTime='2022-09-11'>Posted 2 years ago</time>
                      </span>
                    </div>

                    <p className='font-sm color-text-paragraph mt-15'>
                      Lorem ipsum dolor sit amet, consectetur adipisicing elit.
                      Recusandae architecto eveniet, dolor quo repellendus
                      pariatur
                    </p>

                    <div className='mt-30 d-flex flex-wrap gap-5'>
                      <span
                        className='btn btn-grey-small'
                        data-url='https://jthemes.com/themes/wp/jobbox/candidate/skill/figma/'>
                        Figma{' '}
                      </span>
                      <span
                        className='btn btn-grey-small'
                        data-url='https://jthemes.com/themes/wp/jobbox/candidate/skill/photoshop/'>
                        Photoshop{' '}
                      </span>
                      <span
                        className='btn btn-grey-small'
                        data-url='https://jthemes.com/themes/wp/jobbox/candidate/skill/psd/'>
                        PSD{' '}
                      </span>
                    </div>

                    <div className='card-2-bottom mt-30'>
                      <div className='row align-items-center'>
                        <div className='col-lg-6 col-7'></div>

                        <div className='col-lg-6 col-5 text-end'>
                          <a
                            className='btn btn-apply-now'
                            href='https://jthemes.com/themes/wp/jobbox/?post_type=job_listing&amp;p=239'>
                            Apply now
                          </a>{' '}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div
            className='tab-pane fade'
            id='tab-market-research'
            role='tabpanel'
            aria-labelledby='tab-market-research'>
            <div className='row row-cols-1 row-cols-md-2 row-cols-lg-3 row-cols-xxl-4 g-4'>
              <div className='col jobbox-grid-item '>
                <div className='card-grid-2 hover-up'>
                  <div className='card-grid-2-image-left'></div>

                  <div className='card-block-info'>
                    <h6 className='mb-1'>
                      <a href='https://jthemes.com/themes/wp/jobbox/job/full-stack-engineer-3/'>
                        Full Stack Engineer
                      </a>
                    </h6>

                    <div className='d-flex align-items-center gap-3 font-xs color-text-mutted'>
                      <span>
                        <i className='fi-rr-briefcase ms-0 me-1'></i>Full Time
                      </span>
                      <span>
                        <i className='fi-rr-clock ms-0 me-1'></i>
                        <time dateTime='2022-09-22'>Posted 2 years ago</time>
                      </span>
                    </div>

                    <p className='font-sm color-text-paragraph mt-15'>
                      Lorem ipsum dolor sit amet, consectetur adipisicing elit.
                      Recusandae architecto eveniet, dolor quo repellendus
                      pariatur
                    </p>

                    <div className='mt-30 d-flex flex-wrap gap-5'>
                      <span
                        className='btn btn-grey-small'
                        data-url='https://jthemes.com/themes/wp/jobbox/candidate/skill/app/'>
                        App{' '}
                      </span>
                      <span
                        className='btn btn-grey-small'
                        data-url='https://jthemes.com/themes/wp/jobbox/candidate/skill/figma/'>
                        Figma{' '}
                      </span>
                      <span
                        className='btn btn-grey-small'
                        data-url='https://jthemes.com/themes/wp/jobbox/candidate/skill/psd/'>
                        PSD{' '}
                      </span>
                    </div>

                    <div className='card-2-bottom mt-30'>
                      <div className='row align-items-center'>
                        <div className='col-lg-6 col-7'></div>

                        <div className='col-lg-6 col-5 text-end'>
                          <a
                            className='btn btn-apply-now'
                            href='https://jthemes.com/themes/wp/jobbox/job/full-stack-engineer-3/'>
                            Apply now
                          </a>{' '}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className='col jobbox-grid-item '>
                <div className='card-grid-2 hover-up'>
                  <div className='card-grid-2-image-left'></div>

                  <div className='card-block-info'>
                    <h6 className='mb-1'>
                      <a href='https://jthemes.com/themes/wp/jobbox/?post_type=job_listing&amp;p=258'>
                        UI / UX Designer
                      </a>
                    </h6>

                    <div className='d-flex align-items-center gap-3 font-xs color-text-mutted'>
                      <span>
                        <i className='fi-rr-briefcase ms-0 me-1'></i>Temporary
                      </span>
                      <span>
                        <i className='fi-rr-clock ms-0 me-1'></i>
                        <time dateTime='2022-09-12'>Posted 2 years ago</time>
                      </span>
                    </div>

                    <p className='font-sm color-text-paragraph mt-15'>
                      Lorem ipsum dolor sit amet, consectetur adipisicing elit.
                      Recusandae architecto eveniet, dolor quo repellendus
                      pariatur
                    </p>

                    <div className='mt-30 d-flex flex-wrap gap-5'>
                      <span
                        className='btn btn-grey-small'
                        data-url='https://jthemes.com/themes/wp/jobbox/candidate/skill/figma/'>
                        Figma{' '}
                      </span>
                      <span
                        className='btn btn-grey-small'
                        data-url='https://jthemes.com/themes/wp/jobbox/candidate/skill/photoshop/'>
                        Photoshop{' '}
                      </span>
                      <span
                        className='btn btn-grey-small'
                        data-url='https://jthemes.com/themes/wp/jobbox/candidate/skill/psd/'>
                        PSD{' '}
                      </span>
                    </div>

                    <div className='card-2-bottom mt-30'>
                      <div className='row align-items-center'>
                        <div className='col-lg-6 col-7'></div>

                        <div className='col-lg-6 col-5 text-end'>
                          <a
                            className='btn btn-apply-now'
                            href='https://jthemes.com/themes/wp/jobbox/?post_type=job_listing&amp;p=258'>
                            Apply now
                          </a>{' '}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className='col jobbox-grid-item '>
                <div className='card-grid-2 hover-up'>
                  <div className='card-grid-2-image-left'></div>

                  <div className='card-block-info'>
                    <h6 className='mb-1'>
                      <a href='https://jthemes.com/themes/wp/jobbox/?post_type=job_listing&amp;p=256'>
                        Lead Quality Control QA
                      </a>
                    </h6>

                    <div className='d-flex align-items-center gap-3 font-xs color-text-mutted'>
                      <span>
                        <i className='fi-rr-briefcase ms-0 me-1'></i>Full Time
                      </span>
                      <span>
                        <i className='fi-rr-clock ms-0 me-1'></i>
                        <time dateTime='2022-09-11'>Posted 2 years ago</time>
                      </span>
                    </div>

                    <p className='font-sm color-text-paragraph mt-15'>
                      Lorem ipsum dolor sit amet, consectetur adipisicing elit.
                      Recusandae architecto eveniet, dolor quo repellendus
                      pariatur
                    </p>

                    <div className='mt-30 d-flex flex-wrap gap-5'>
                      <span
                        className='btn btn-grey-small'
                        data-url='https://jthemes.com/themes/wp/jobbox/candidate/skill/app/'>
                        App{' '}
                      </span>
                      <span
                        className='btn btn-grey-small'
                        data-url='https://jthemes.com/themes/wp/jobbox/candidate/skill/digital/'>
                        Digital{' '}
                      </span>
                      <span
                        className='btn btn-grey-small'
                        data-url='https://jthemes.com/themes/wp/jobbox/candidate/skill/java/'>
                        Java{' '}
                      </span>
                    </div>

                    <div className='card-2-bottom mt-30'>
                      <div className='row align-items-center'>
                        <div className='col-lg-6 col-7'></div>

                        <div className='col-lg-6 col-5 text-end'>
                          <a
                            className='btn btn-apply-now'
                            href='https://jthemes.com/themes/wp/jobbox/?post_type=job_listing&amp;p=256'>
                            Apply now
                          </a>{' '}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div
            className='tab-pane fade'
            id='tab-marketing-sale'
            role='tabpanel'
            aria-labelledby='tab-marketing-sale'>
            <div className='row row-cols-1 row-cols-md-2 row-cols-lg-3 row-cols-xxl-4 g-4'>
              <div className='col jobbox-grid-item '>
                <div className='card-grid-2 hover-up'>
                  <div className='card-grid-2-image-left'></div>

                  <div className='card-block-info'>
                    <h6 className='mb-1'>
                      <a href='https://jthemes.com/themes/wp/jobbox/?post_type=job_listing&amp;p=525'>
                        React Native Web Developer
                      </a>
                    </h6>

                    <div className='d-flex align-items-center gap-3 font-xs color-text-mutted'>
                      <span>
                        <i className='fi-rr-briefcase ms-0 me-1'></i>Full Time
                      </span>
                      <span>
                        <i className='fi-rr-clock ms-0 me-1'></i>
                        <time dateTime='2022-09-22'>Posted 2 years ago</time>
                      </span>
                    </div>

                    <p className='font-sm color-text-paragraph mt-15'>
                      Lorem ipsum dolor sit amet, consectetur adipisicing elit.
                      Recusandae architecto eveniet, dolor quo repellendus
                      pariatur
                    </p>

                    <div className='mt-30 d-flex flex-wrap gap-5'>
                      <span
                        className='btn btn-grey-small'
                        data-url='https://jthemes.com/themes/wp/jobbox/candidate/skill/app/'>
                        App{' '}
                      </span>
                      <span
                        className='btn btn-grey-small'
                        data-url='https://jthemes.com/themes/wp/jobbox/candidate/skill/digital/'>
                        Digital{' '}
                      </span>
                      <span
                        className='btn btn-grey-small'
                        data-url='https://jthemes.com/themes/wp/jobbox/candidate/skill/photoshop/'>
                        Photoshop{' '}
                      </span>
                    </div>

                    <div className='card-2-bottom mt-30'>
                      <div className='row align-items-center'>
                        <div className='col-lg-6 col-7'></div>

                        <div className='col-lg-6 col-5 text-end'>
                          <a
                            className='btn btn-apply-now'
                            href='https://jthemes.com/themes/wp/jobbox/?post_type=job_listing&amp;p=525'>
                            Apply now
                          </a>{' '}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className='col jobbox-grid-item '>
                <div className='card-grid-2 hover-up'>
                  <div className='card-grid-2-image-left'></div>

                  <div className='card-block-info'>
                    <h6 className='mb-1'>
                      <a href='https://jthemes.com/themes/wp/jobbox/?post_type=job_listing&amp;p=258'>
                        UI / UX Designer
                      </a>
                    </h6>

                    <div className='d-flex align-items-center gap-3 font-xs color-text-mutted'>
                      <span>
                        <i className='fi-rr-briefcase ms-0 me-1'></i>Temporary
                      </span>
                      <span>
                        <i className='fi-rr-clock ms-0 me-1'></i>
                        <time dateTime='2022-09-12'>Posted 2 years ago</time>
                      </span>
                    </div>

                    <p className='font-sm color-text-paragraph mt-15'>
                      Lorem ipsum dolor sit amet, consectetur adipisicing elit.
                      Recusandae architecto eveniet, dolor quo repellendus
                      pariatur
                    </p>

                    <div className='mt-30 d-flex flex-wrap gap-5'>
                      <span
                        className='btn btn-grey-small'
                        data-url='https://jthemes.com/themes/wp/jobbox/candidate/skill/figma/'>
                        Figma{' '}
                      </span>
                      <span
                        className='btn btn-grey-small'
                        data-url='https://jthemes.com/themes/wp/jobbox/candidate/skill/photoshop/'>
                        Photoshop{' '}
                      </span>
                      <span
                        className='btn btn-grey-small'
                        data-url='https://jthemes.com/themes/wp/jobbox/candidate/skill/psd/'>
                        PSD{' '}
                      </span>
                    </div>

                    <div className='card-2-bottom mt-30'>
                      <div className='row align-items-center'>
                        <div className='col-lg-6 col-7'></div>

                        <div className='col-lg-6 col-5 text-end'>
                          <a
                            className='btn btn-apply-now'
                            href='https://jthemes.com/themes/wp/jobbox/?post_type=job_listing&amp;p=258'>
                            Apply now
                          </a>{' '}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className='col jobbox-grid-item '>
                <div className='card-grid-2 hover-up'>
                  <div className='card-grid-2-image-left'></div>

                  <div className='card-block-info'>
                    <h6 className='mb-1'>
                      <a href='https://jthemes.com/themes/wp/jobbox/?post_type=job_listing&amp;p=256'>
                        Lead Quality Control QA
                      </a>
                    </h6>

                    <div className='d-flex align-items-center gap-3 font-xs color-text-mutted'>
                      <span>
                        <i className='fi-rr-briefcase ms-0 me-1'></i>Full Time
                      </span>
                      <span>
                        <i className='fi-rr-clock ms-0 me-1'></i>
                        <time dateTime='2022-09-11'>Posted 2 years ago</time>
                      </span>
                    </div>

                    <p className='font-sm color-text-paragraph mt-15'>
                      Lorem ipsum dolor sit amet, consectetur adipisicing elit.
                      Recusandae architecto eveniet, dolor quo repellendus
                      pariatur
                    </p>

                    <div className='mt-30 d-flex flex-wrap gap-5'>
                      <span
                        className='btn btn-grey-small'
                        data-url='https://jthemes.com/themes/wp/jobbox/candidate/skill/app/'>
                        App{' '}
                      </span>
                      <span
                        className='btn btn-grey-small'
                        data-url='https://jthemes.com/themes/wp/jobbox/candidate/skill/digital/'>
                        Digital{' '}
                      </span>
                      <span
                        className='btn btn-grey-small'
                        data-url='https://jthemes.com/themes/wp/jobbox/candidate/skill/java/'>
                        Java{' '}
                      </span>
                    </div>

                    <div className='card-2-bottom mt-30'>
                      <div className='row align-items-center'>
                        <div className='col-lg-6 col-7'></div>

                        <div className='col-lg-6 col-5 text-end'>
                          <a
                            className='btn btn-apply-now'
                            href='https://jthemes.com/themes/wp/jobbox/?post_type=job_listing&amp;p=256'>
                            Apply now
                          </a>{' '}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className='col jobbox-grid-item '>
                <div className='card-grid-2 hover-up'>
                  <div className='card-grid-2-image-left'></div>

                  <div className='card-block-info'>
                    <h6 className='mb-1'>
                      <a href='https://jthemes.com/themes/wp/jobbox/?post_type=job_listing&amp;p=255'>
                        Products Manager
                      </a>
                    </h6>

                    <div className='d-flex align-items-center gap-3 font-xs color-text-mutted'>
                      <span>
                        <i className='fi-rr-briefcase ms-0 me-1'></i>Full Time
                      </span>
                      <span>
                        <i className='fi-rr-clock ms-0 me-1'></i>
                        <time dateTime='2022-09-11'>Posted 2 years ago</time>
                      </span>
                    </div>

                    <p className='font-sm color-text-paragraph mt-15'>
                      Lorem ipsum dolor sit amet, consectetur adipisicing elit.
                      Recusandae architecto eveniet, dolor quo repellendus
                      pariatur
                    </p>

                    <div className='mt-30 d-flex flex-wrap gap-5'>
                      <span
                        className='btn btn-grey-small'
                        data-url='https://jthemes.com/themes/wp/jobbox/candidate/skill/app/'>
                        App{' '}
                      </span>
                      <span
                        className='btn btn-grey-small'
                        data-url='https://jthemes.com/themes/wp/jobbox/candidate/skill/digital/'>
                        Digital{' '}
                      </span>
                      <span
                        className='btn btn-grey-small'
                        data-url='https://jthemes.com/themes/wp/jobbox/candidate/skill/photoshop/'>
                        Photoshop{' '}
                      </span>
                    </div>

                    <div className='card-2-bottom mt-30'>
                      <div className='row align-items-center'>
                        <div className='col-lg-6 col-7'></div>

                        <div className='col-lg-6 col-5 text-end'>
                          <a
                            className='btn btn-apply-now'
                            href='https://jthemes.com/themes/wp/jobbox/?post_type=job_listing&amp;p=255'>
                            Apply now
                          </a>{' '}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div
            className='tab-pane fade'
            id='tab-retail-products'
            role='tabpanel'
            aria-labelledby='tab-retail-products'>
            <div className='row row-cols-1 row-cols-md-2 row-cols-lg-3 row-cols-xxl-4 g-4'>
              <div className='col jobbox-grid-item '>
                <div className='card-grid-2 hover-up'>
                  <div className='card-grid-2-image-left'></div>

                  <div className='card-block-info'>
                    <h6 className='mb-1'>
                      <a href='https://jthemes.com/themes/wp/jobbox/?post_type=job_listing&amp;p=526'>
                        Senior System Engineer
                      </a>
                    </h6>

                    <div className='d-flex align-items-center gap-3 font-xs color-text-mutted'>
                      <span>
                        <i className='fi-rr-briefcase ms-0 me-1'></i>Temporary
                      </span>
                      <span>
                        <i className='fi-rr-clock ms-0 me-1'></i>
                        <time dateTime='2022-09-22'>Posted 2 years ago</time>
                      </span>
                    </div>

                    <p className='font-sm color-text-paragraph mt-15'>
                      Lorem ipsum dolor sit amet, consectetur adipisicing elit.
                      Recusandae architecto eveniet, dolor quo repellendus
                      pariatur
                    </p>

                    <div className='mt-30 d-flex flex-wrap gap-5'>
                      <span
                        className='btn btn-grey-small'
                        data-url='https://jthemes.com/themes/wp/jobbox/candidate/skill/digital/'>
                        Digital{' '}
                      </span>
                      <span
                        className='btn btn-grey-small'
                        data-url='https://jthemes.com/themes/wp/jobbox/candidate/skill/figma/'>
                        Figma{' '}
                      </span>
                      <span
                        className='btn btn-grey-small'
                        data-url='https://jthemes.com/themes/wp/jobbox/candidate/skill/photoshop/'>
                        Photoshop{' '}
                      </span>
                    </div>

                    <div className='card-2-bottom mt-30'>
                      <div className='row align-items-center'>
                        <div className='col-lg-6 col-7'></div>

                        <div className='col-lg-6 col-5 text-end'>
                          <a
                            className='btn btn-apply-now'
                            href='https://jthemes.com/themes/wp/jobbox/?post_type=job_listing&amp;p=526'>
                            Apply now
                          </a>{' '}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className='col jobbox-grid-item '>
                <div className='card-grid-2 hover-up'>
                  <div className='card-grid-2-image-left'></div>

                  <div className='card-block-info'>
                    <h6 className='mb-1'>
                      <a href='https://jthemes.com/themes/wp/jobbox/?post_type=job_listing&amp;p=255'>
                        Products Manager
                      </a>
                    </h6>

                    <div className='d-flex align-items-center gap-3 font-xs color-text-mutted'>
                      <span>
                        <i className='fi-rr-briefcase ms-0 me-1'></i>Full Time
                      </span>
                      <span>
                        <i className='fi-rr-clock ms-0 me-1'></i>
                        <time dateTime='2022-09-11'>Posted 2 years ago</time>
                      </span>
                    </div>

                    <p className='font-sm color-text-paragraph mt-15'>
                      Lorem ipsum dolor sit amet, consectetur adipisicing elit.
                      Recusandae architecto eveniet, dolor quo repellendus
                      pariatur
                    </p>

                    <div className='mt-30 d-flex flex-wrap gap-5'>
                      <span
                        className='btn btn-grey-small'
                        data-url='https://jthemes.com/themes/wp/jobbox/candidate/skill/app/'>
                        App{' '}
                      </span>
                      <span
                        className='btn btn-grey-small'
                        data-url='https://jthemes.com/themes/wp/jobbox/candidate/skill/digital/'>
                        Digital{' '}
                      </span>
                      <span
                        className='btn btn-grey-small'
                        data-url='https://jthemes.com/themes/wp/jobbox/candidate/skill/photoshop/'>
                        Photoshop{' '}
                      </span>
                    </div>

                    <div className='card-2-bottom mt-30'>
                      <div className='row align-items-center'>
                        <div className='col-lg-6 col-7'></div>

                        <div className='col-lg-6 col-5 text-end'>
                          <a
                            className='btn btn-apply-now'
                            href='https://jthemes.com/themes/wp/jobbox/?post_type=job_listing&amp;p=255'>
                            Apply now
                          </a>{' '}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className='col jobbox-grid-item '>
                <div className='card-grid-2 hover-up'>
                  <div className='card-grid-2-image-left'></div>

                  <div className='card-block-info'>
                    <h6 className='mb-1'>
                      <a href='https://jthemes.com/themes/wp/jobbox/?post_type=job_listing&amp;p=254'>
                        Senior System Engineer
                      </a>
                    </h6>

                    <div className='d-flex align-items-center gap-3 font-xs color-text-mutted'>
                      <span>
                        <i className='fi-rr-briefcase ms-0 me-1'></i>Freelance
                      </span>
                      <span>
                        <i className='fi-rr-clock ms-0 me-1'></i>
                        <time dateTime='2022-09-11'>Posted 2 years ago</time>
                      </span>
                    </div>

                    <p className='font-sm color-text-paragraph mt-15'>
                      Lorem ipsum dolor sit amet, consectetur adipisicing elit.
                      Recusandae architecto eveniet, dolor quo repellendus
                      pariatur
                    </p>

                    <div className='mt-30 d-flex flex-wrap gap-5'>
                      <span
                        className='btn btn-grey-small'
                        data-url='https://jthemes.com/themes/wp/jobbox/candidate/skill/app/'>
                        App{' '}
                      </span>
                      <span
                        className='btn btn-grey-small'
                        data-url='https://jthemes.com/themes/wp/jobbox/candidate/skill/digital/'>
                        Digital{' '}
                      </span>
                      <span
                        className='btn btn-grey-small'
                        data-url='https://jthemes.com/themes/wp/jobbox/candidate/skill/java/'>
                        Java{' '}
                      </span>
                    </div>

                    <div className='card-2-bottom mt-30'>
                      <div className='row align-items-center'>
                        <div className='col-lg-6 col-7'></div>

                        <div className='col-lg-6 col-5 text-end'>
                          <a
                            className='btn btn-apply-now'
                            href='https://jthemes.com/themes/wp/jobbox/?post_type=job_listing&amp;p=254'>
                            Apply now
                          </a>{' '}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className='col jobbox-grid-item '>
                <div className='card-grid-2 hover-up'>
                  <div className='card-grid-2-image-left'></div>

                  <div className='card-block-info'>
                    <h6 className='mb-1'>
                      <a href='https://jthemes.com/themes/wp/jobbox/?post_type=job_listing&amp;p=253'>
                        React Native Web Developer
                      </a>
                    </h6>

                    <div className='d-flex align-items-center gap-3 font-xs color-text-mutted'>
                      <span>
                        <i className='fi-rr-briefcase ms-0 me-1'></i>Temporary
                      </span>
                      <span>
                        <i className='fi-rr-clock ms-0 me-1'></i>
                        <time dateTime='2022-09-11'>Posted 2 years ago</time>
                      </span>
                    </div>

                    <p className='font-sm color-text-paragraph mt-15'>
                      Lorem ipsum dolor sit amet, consectetur adipisicing elit.
                      Recusandae architecto eveniet, dolor quo repellendus
                      pariatur
                    </p>

                    <div className='mt-30 d-flex flex-wrap gap-5'>
                      <span
                        className='btn btn-grey-small'
                        data-url='https://jthemes.com/themes/wp/jobbox/candidate/skill/adobe-xd/'>
                        Adobe XD{' '}
                      </span>
                      <span
                        className='btn btn-grey-small'
                        data-url='https://jthemes.com/themes/wp/jobbox/candidate/skill/app/'>
                        App{' '}
                      </span>
                      <span
                        className='btn btn-grey-small'
                        data-url='https://jthemes.com/themes/wp/jobbox/candidate/skill/digital/'>
                        Digital{' '}
                      </span>
                    </div>

                    <div className='card-2-bottom mt-30'>
                      <div className='row align-items-center'>
                        <div className='col-lg-6 col-7'></div>

                        <div className='col-lg-6 col-5 text-end'>
                          <a
                            className='btn btn-apply-now'
                            href='https://jthemes.com/themes/wp/jobbox/?post_type=job_listing&amp;p=253'>
                            Apply now
                          </a>{' '}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div
            className='tab-pane fade'
            id='tab-software'
            role='tabpanel'
            aria-labelledby='tab-software'>
            <div className='row row-cols-1 row-cols-md-2 row-cols-lg-3 row-cols-xxl-4 g-4'>
              <div className='col jobbox-grid-item '>
                <div className='card-grid-2 hover-up'>
                  <div className='card-grid-2-image-left'></div>

                  <div className='card-block-info'>
                    <h6 className='mb-1'>
                      <a href='https://jthemes.com/themes/wp/jobbox/?post_type=job_listing&amp;p=261'>
                        Frontend Developer Private
                      </a>
                    </h6>

                    <div className='d-flex align-items-center gap-3 font-xs color-text-mutted'>
                      <span>
                        <i className='fi-rr-briefcase ms-0 me-1'></i>Full Time
                      </span>
                      <span>
                        <i className='fi-rr-clock ms-0 me-1'></i>
                        <time dateTime='2022-09-12'>Posted 2 years ago</time>
                      </span>
                    </div>

                    <p className='font-sm color-text-paragraph mt-15'>
                      Lorem ipsum dolor sit amet, consectetur adipisicing elit.
                      Recusandae architecto eveniet, dolor quo repellendus
                      pariatur
                    </p>

                    <div className='mt-30 d-flex flex-wrap gap-5'>
                      <span
                        className='btn btn-grey-small'
                        data-url='https://jthemes.com/themes/wp/jobbox/candidate/skill/adobe-xd/'>
                        Adobe XD{' '}
                      </span>
                      <span
                        className='btn btn-grey-small'
                        data-url='https://jthemes.com/themes/wp/jobbox/candidate/skill/figma/'>
                        Figma{' '}
                      </span>
                    </div>

                    <div className='card-2-bottom mt-30'>
                      <div className='row align-items-center'>
                        <div className='col-lg-6 col-7'></div>

                        <div className='col-lg-6 col-5 text-end'>
                          <a
                            className='btn btn-apply-now'
                            href='https://jthemes.com/themes/wp/jobbox/?post_type=job_listing&amp;p=261'>
                            Apply now
                          </a>{' '}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className='col jobbox-grid-item '>
                <div className='card-grid-2 hover-up'>
                  <div className='card-grid-2-image-left'></div>

                  <div className='card-block-info'>
                    <h6 className='mb-1'>
                      <a href='https://jthemes.com/themes/wp/jobbox/?post_type=job_listing&amp;p=260'>
                        Java Software Engineer
                      </a>
                    </h6>

                    <div className='d-flex align-items-center gap-3 font-xs color-text-mutted'>
                      <span>
                        <i className='fi-rr-briefcase ms-0 me-1'></i>Part Time
                      </span>
                      <span>
                        <i className='fi-rr-clock ms-0 me-1'></i>
                        <time dateTime='2022-09-12'>Posted 2 years ago</time>
                      </span>
                    </div>

                    <p className='font-sm color-text-paragraph mt-15'>
                      Lorem ipsum dolor sit amet, consectetur adipisicing elit.
                      Recusandae architecto eveniet, dolor quo repellendus
                      pariatur
                    </p>

                    <div className='mt-30 d-flex flex-wrap gap-5'>
                      <span
                        className='btn btn-grey-small'
                        data-url='https://jthemes.com/themes/wp/jobbox/candidate/skill/digital/'>
                        Digital{' '}
                      </span>
                      <span
                        className='btn btn-grey-small'
                        data-url='https://jthemes.com/themes/wp/jobbox/candidate/skill/java/'>
                        Java{' '}
                      </span>
                    </div>

                    <div className='card-2-bottom mt-30'>
                      <div className='row align-items-center'>
                        <div className='col-lg-6 col-7'></div>

                        <div className='col-lg-6 col-5 text-end'>
                          <a
                            className='btn btn-apply-now'
                            href='https://jthemes.com/themes/wp/jobbox/?post_type=job_listing&amp;p=260'>
                            Apply now
                          </a>{' '}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className='col jobbox-grid-item '>
                <div className='card-grid-2 hover-up'>
                  <div className='card-grid-2-image-left'></div>

                  <div className='card-block-info'>
                    <h6 className='mb-1'>
                      <a href='https://jthemes.com/themes/wp/jobbox/?post_type=job_listing&amp;p=252'>
                        Frontend Developer
                      </a>
                    </h6>

                    <div className='d-flex align-items-center gap-3 font-xs color-text-mutted'>
                      <span>
                        <i className='fi-rr-briefcase ms-0 me-1'></i>Part Time
                      </span>
                      <span>
                        <i className='fi-rr-clock ms-0 me-1'></i>
                        <time dateTime='2022-09-11'>Posted 2 years ago</time>
                      </span>
                    </div>

                    <p className='font-sm color-text-paragraph mt-15'>
                      Lorem ipsum dolor sit amet, consectetur adipisicing elit.
                      Recusandae architecto eveniet, dolor quo repellendus
                      pariatur
                    </p>

                    <div className='mt-30 d-flex flex-wrap gap-5'>
                      <span
                        className='btn btn-grey-small'
                        data-url='https://jthemes.com/themes/wp/jobbox/candidate/skill/figma/'>
                        Figma{' '}
                      </span>
                      <span
                        className='btn btn-grey-small'
                        data-url='https://jthemes.com/themes/wp/jobbox/candidate/skill/photoshop/'>
                        Photoshop{' '}
                      </span>
                      <span
                        className='btn btn-grey-small'
                        data-url='https://jthemes.com/themes/wp/jobbox/candidate/skill/psd/'>
                        PSD{' '}
                      </span>
                    </div>

                    <div className='card-2-bottom mt-30'>
                      <div className='row align-items-center'>
                        <div className='col-lg-6 col-7'></div>

                        <div className='col-lg-6 col-5 text-end'>
                          <a
                            className='btn btn-apply-now'
                            href='https://jthemes.com/themes/wp/jobbox/?post_type=job_listing&amp;p=252'>
                            Apply now
                          </a>{' '}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className='col jobbox-grid-item '>
                <div className='card-grid-2 hover-up'>
                  <div className='card-grid-2-image-left'></div>

                  <div className='card-block-info'>
                    <h6 className='mb-1'>
                      <a href='https://jthemes.com/themes/wp/jobbox/?post_type=job_listing&amp;p=246'>
                        Java Software Engineer
                      </a>
                    </h6>

                    <div className='d-flex align-items-center gap-3 font-xs color-text-mutted'>
                      <span>
                        <i className='fi-rr-briefcase ms-0 me-1'></i>Full Time
                      </span>
                      <span>
                        <i className='fi-rr-clock ms-0 me-1'></i>
                        <time dateTime='2022-09-11'>Posted 2 years ago</time>
                      </span>
                    </div>

                    <p className='font-sm color-text-paragraph mt-15'>
                      Lorem ipsum dolor sit amet, consectetur adipisicing elit.
                      Recusandae architecto eveniet, dolor quo repellendus
                      pariatur
                    </p>

                    <div className='mt-30 d-flex flex-wrap gap-5'>
                      <span
                        className='btn btn-grey-small'
                        data-url='https://jthemes.com/themes/wp/jobbox/candidate/skill/app/'>
                        App{' '}
                      </span>
                      <span
                        className='btn btn-grey-small'
                        data-url='https://jthemes.com/themes/wp/jobbox/candidate/skill/digital/'>
                        Digital{' '}
                      </span>
                      <span
                        className='btn btn-grey-small'
                        data-url='https://jthemes.com/themes/wp/jobbox/candidate/skill/java/'>
                        Java{' '}
                      </span>
                    </div>

                    <div className='card-2-bottom mt-30'>
                      <div className='row align-items-center'>
                        <div className='col-lg-6 col-7'></div>

                        <div className='col-lg-6 col-5 text-end'>
                          <a
                            className='btn btn-apply-now'
                            href='https://jthemes.com/themes/wp/jobbox/?post_type=job_listing&amp;p=246'>
                            Apply now
                          </a>{' '}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function RecruiterCard() {
  return (
    <a href='https://jthemes.com/themes/wp/jobbox/company/aceable-inc/'>
      <div className='item-logo flex-wrap'>
        <div className='image-left'>
          <Image
            src='https://jthemes.com/themes/wp/jobbox/wp-content/uploads/2022/09/recruiter-3.svg'
            alt='Logo'
            width={50}
            height={50}
            priority={true}
          />
        </div>
        <div className='text-info-right'>
          <h4>Aceable, Inc.</h4>
          <Image
            decoding='async'
            alt='Star'
            src='https://jthemes.com/themes/wp/jobbox/wp-content/themes/jobbox/assets/imgs/template/icons/star.svg'
            width={12}
            height={12}
          />
          <Image
            decoding='async'
            alt='Star'
            src='https://jthemes.com/themes/wp/jobbox/wp-content/themes/jobbox/assets/imgs/template/icons/star.svg'
            width={12}
            height={12}
          />
          <div className='font-xs color-text-mutted ml-10'>
            <span>(</span>
            <span>50</span>
            <span>)</span>
          </div>{' '}
        </div>
        <div className='text-info-bottom d-flex justify-content-between align-items-center mt-3'>
          <span className='font-xs color-text-mutted icon-location'>
            Chicago, US
          </span>

          <span className='font-xs color-text-mutted float-end'>
            No Open Job <span></span>
          </span>
        </div>
      </div>
    </a>
  );
}

function TopRecruiters() {
  return <div></div>;
}
