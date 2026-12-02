import { type Book, formatPrice } from "@/data/books";
import { BookCover } from "./BookCover";

export function BookCard({ book }: { book: Book }) {
  const onSale = book.salePrice !== undefined;
  const discount = onSale ? Math.round((1 - book.salePrice! / book.price) * 100) : 0;

  return (
    <article className="group cursor-pointer">
      <BookCover book={book} />
      <h3 className="mt-3 line-clamp-2 text-sm font-semibold text-zinc-900">{book.title}</h3>
      <p className="mt-0.5 text-xs text-zinc-500">{book.author}</p>
      <p className="mt-1 text-sm">
        {onSale ? (
          <>
            <span className="font-bold text-rose-600">{discount}%</span>{" "}
            <span className="font-bold text-zinc-900">{formatPrice(book.salePrice!)}</span>{" "}
            <span className="text-xs text-zinc-400 line-through">{formatPrice(book.price)}</span>
          </>
        ) : (
          <span className="font-bold text-zinc-900">{formatPrice(book.price)}</span>
        )}
      </p>
    </article>
  );
}
