export default function Footer() {
  return (
    <footer className={'bg-slate-100 py-4'}>
      <div className={'w-full'}>
        <p className={'flex gap-x-2 items-center justify-center'}>
          <span>{new Date().getFullYear()}</span>
          <span>&copy; Copyright by McMillan. All right reserved.</span>
        </p>
      </div>
    </footer>
  );
}
