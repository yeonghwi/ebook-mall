import Link from "next/link";
import { site } from "@/config/site";

export function Header() {
  return (
    <header className="sticky top-0 z-20 border-b border-zinc-200 bg-white/90 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center gap-4 px-4">
        <Link href="/" className="flex shrink-0 items-center gap-2">
          <span className="grid h-8 w-8 place-items-center rounded-lg bg-indigo-600 text-sm font-black text-white">
            {site.name.slice(0, 1)}
          </span>
          <span className="text-lg font-extrabold text-zinc-900">{site.name}</span>
        </Link>

        <form action="/" className="ml-2 hidden flex-1 sm:block" role="search">
          <input
            type="search"
            name="q"
            placeholder="책 제목, 저자를 검색해 보세요"
            className="w-full rounded-full border border-zinc-200 bg-zinc-50 px-4 py-2 text-sm outline-none focus:border-indigo-400 focus:bg-white"
          />
        </form>

        <nav className="ml-auto flex items-center gap-1 text-sm">
          <button type="button" className="rounded-full px-3 py-2 text-zinc-600 hover:bg-zinc-100" title="준비 중">
            로그인
          </button>
          <button type="button" className="rounded-full px-3 py-2 text-zinc-600 hover:bg-zinc-100" title="준비 중">
            내 서재
          </button>
          <button type="button" className="rounded-full bg-zinc-900 px-4 py-2 font-medium text-white hover:bg-zinc-700" title="준비 중">
            장바구니
          </button>
        </nav>
      </div>
    </header>
  );
}
