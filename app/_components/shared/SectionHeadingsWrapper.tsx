export default function SectionHeadingsWrapper({ children }: ChildrenProp) {
  return (
    <div className={'grid items-center justify-items-center gap-4'}>
      {children}
    </div>
  );
}
