import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { BookCard } from "@/components/BookCard";
import { BookCover } from "@/components/BookCover";
import { books, categories } from "@/data/books";
import { site } from "@/config/site";

function Section({ title, subtitle, children }: { title: string; subtitle?: string; children: React.ReactNode }) {
  return (
    <section className="mx-auto mt-14 max-w-6xl px-4">
      <div className="mb-5 flex items-end justify-between">
        <div>
          <h2 className="text-xl font-bold text-zinc-900">{title}</h2>
          {subtitle && <p className="mt-1 text-sm text-zinc-500">{subtitle}</p>}
        </div>
        <span className="text-sm text-zinc-400">전체보기 ›</span>
      </div>
      {children}
    </section>
  );
}

export default function Home() {
  const best = books.filter((b) => b.badge === "BEST");
  const fresh = books.filter((b) => b.badge === "NEW");
  const heroBooks = books.slice(0, 3);

  return (
    <>
      <Header />

      <main className="flex-1">
        {/* 히어로 */}
        <section className="bg-gradient-to-br from-indigo-50 via-white to-rose-50">
          <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-14 md:grid-cols-2 md:py-20">
            <div>
              <p className="text-sm font-semibold text-indigo-600">{site.englishName} 전자책 서점</p>
              <h1 className="mt-3 text-3xl font-extrabold leading-tight text-zinc-900 break-keep md:text-5xl">
                {site.tagline}
              </h1>
              <p className="mt-4 text-zinc-600 break-keep">{site.description}</p>
              <div className="mt-8 flex gap-3">
                <a href="#best" className="rounded-full bg-indigo-600 px-6 py-3 text-sm font-semibold text-white hover:bg-indigo-500">
                  베스트셀러 보기
                </a>
                <a href="#new" className="rounded-full border border-zinc-300 bg-white px-6 py-3 text-sm font-semibold text-zinc-800 hover:bg-zinc-50">
                  신간 둘러보기
                </a>
              </div>
            </div>
            <div className="mx-auto grid w-full max-w-md grid-cols-3 items-end gap-3">
              {heroBooks.map((b, i) => (
                <div key={b.id} className={i === 1 ? "group -translate-y-6" : "group"}>
                  <BookCover book={b} compact />
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 카테고리 */}
        <section className="mx-auto mt-10 max-w-6xl px-4">
          <ul className="flex flex-wrap gap-2">
            {categories.map((c) => (
              <li key={c.id}>
                <span className="inline-block cursor-pointer rounded-full border border-zinc-200 bg-white px-4 py-2 text-sm text-zinc-700 hover:border-indigo-300 hover:text-indigo-700">
                  {c.name}
                </span>
              </li>
            ))}
          </ul>
        </section>

        <div id="best">
          <Section title="베스트셀러" subtitle="지금 가장 많이 읽히는 책">
            <div className="grid grid-cols-2 gap-6 sm:grid-cols-3 lg:grid-cols-5">
              {best.map((b) => <BookCard key={b.id} book={b} />)}
            </div>
          </Section>
        </div>

        <div id="new">
          <Section title="새로 나온 책" subtitle="이번 주 신간">
            <div className="grid grid-cols-2 gap-6 sm:grid-cols-3 lg:grid-cols-5">
              {fresh.map((b) => <BookCard key={b.id} book={b} />)}
            </div>
          </Section>
        </div>

        <Section title="전체 도서">
          <div className="grid grid-cols-2 gap-6 sm:grid-cols-3 lg:grid-cols-5">
            {books.map((b) => <BookCard key={b.id} book={b} />)}
          </div>
        </Section>
      </main>

      <Footer />
    </>
  );
}
