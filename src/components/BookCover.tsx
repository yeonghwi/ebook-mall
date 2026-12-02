import type { Book } from "@/data/books";

// 이미지가 준비되기 전까지 쓰는 그라디언트 표지
export function BookCover({ book, compact = false }: { book: Book; compact?: boolean }) {
  return (
    <div
      className="relative aspect-[3/4] w-full overflow-hidden rounded-md shadow-md transition-transform duration-200 group-hover:-translate-y-1"
      style={{ background: `linear-gradient(150deg, ${book.cover.from}, ${book.cover.to})` }}
    >
      <div className="absolute inset-y-0 left-0 w-2 bg-black/20" />
      <div className={`flex h-full flex-col justify-between text-white ${compact ? "p-3 pl-4" : "p-4 pl-5"}`}>
        <p className={compact ? "mt-5 text-xs font-bold leading-snug break-keep" : "pr-9 text-sm font-bold leading-snug break-keep [overflow-wrap:anywhere] sm:text-base"}>{book.title}</p>
        <p className="text-xs opacity-80">{book.author}</p>
      </div>
      {book.badge && (
        <span className="absolute right-2 top-2 rounded bg-white/90 px-1.5 py-0.5 text-[10px] font-bold text-zinc-900">
          {book.badge}
        </span>
      )}
    </div>
  );
}
