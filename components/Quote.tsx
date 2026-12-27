type QuoteProps = {
  quote: string;
  author: string;
  role: string;
};

export default function Quote({ quote, author, role }: QuoteProps) {
  return (
    <section className="px-6 py-20 md:px-16">
      <div className="mx-auto max-w-5xl rounded-2xl border border-amber-700/20 bg-[#1c1712] px-8 py-12 text-center md:px-16">
        <span className="mb-6 block text-3xl text-amber-500">“</span>

        <blockquote className="mx-auto mb-8 max-w-3xl text-xl leading-9 text-gray-200 md:text-2xl">
          {quote}
        </blockquote>

        <div>
          <p className="font-semibold text-white">{author}</p>
          <p className="mt-2 text-sm text-amber-500">{role}</p>
        </div>
      </div>
    </section>
  );
}
