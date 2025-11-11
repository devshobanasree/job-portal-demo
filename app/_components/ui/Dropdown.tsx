import DropdownButton from './DropdownButton';

export default function Dropdown() {
  return (
    <div className='m-4 relative mb-20'>
      <DropdownButton />
      {/* <!-- Dropdown menu --> */}
      <div className='peer-checked:block z-10 mt-2 hidden w-44 divide-y divide-gray-100 rounded border bg-white shadow absolute'>
        <ul
          className='py-1 text-sm text-gray-700'
          aria-labelledby='dropdownDefault'>
          <li>
            <a href='#' className='block px-4 py-2 hover:bg-gray-100'>
              Dashboard
            </a>
          </li>
          <li>
            <a href='#' className='block px-4 py-2 hover:bg-gray-100'>
              Settings
            </a>
          </li>
          <li>
            <a href='#' className='block px-4 py-2 hover:bg-gray-100'>
              Support
            </a>
          </li>
        </ul>
        <ul
          className='py-1 text-sm text-gray-700'
          aria-labelledby='dropdownDefault'>
          <li>
            <a href='#' className='block px-4 py-2 hover:bg-gray-100'>
              Sign out
            </a>
          </li>
        </ul>
      </div>
    </div>
  );
}
