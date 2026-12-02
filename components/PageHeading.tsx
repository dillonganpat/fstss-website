export default function PageHeading({ title, intro }: { title: string; intro?: string }) {
  return (
    <div className="mb-12 mt-14">
      <h1 className="max-w-3xl text-5xl font-extrabold sm:text-6xl">{title}</h1>
      <span aria-hidden="true" className="mt-5 block h-1.5 w-20 rounded-full bg-gold" />
      {intro ? <p className="mt-6 max-w-2xl text-xl text-dim">{intro}</p> : null}
    </div>
  );
}
