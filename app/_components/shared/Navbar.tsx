import Link from 'next/link';

export default function Navbar() {
  return (
    <header className={'bg-white sticky top-0 z-50 shadow-md'}>
      <nav className={'flex items-center justify-between px-4 py-4'}>
        <div>
          <Link href={'/'}>LOGO</Link>
        </div>
        <div className={''}>
          <ul className={'flex items-center justify-center gap-x-4'}>
            <li>LINK1</li>
            <li>LINK2</li>
            <li>LINK3</li>
            <li>LINK4</li>
          </ul>
        </div>
        <div>
          <ul className={'flex items-center justify-center gap-x-4'}>
            <li>EMPLOYER</li>
            <li>CANDIDATE</li>
          </ul>
        </div>
      </nav>
    </header>
  );
}
