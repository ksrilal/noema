"use client";
import type { Book } from "@/types/book";

// Catalogue text stays live; artwork is mapped by stable book ID.
const COVER_ART: Readonly<Record<string, string>> = {
  "BK-001": "/covers/bk-001.webp",
  "BK-006": "/covers/bk-006.webp",
  "BK-007": "/covers/bk-007.webp",
  "BK-010": "/covers/bk-010.webp",
  "BK-100": "/covers/bk-100.webp",
  "BK-155": "/covers/bk-155.webp",
  "BK-162": "/covers/bk-162.webp",
  "BK-180": "/covers/bk-180.webp",
  "BK-400": "/covers/bk-400.webp",
  "BK-689": "/covers/bk-689.webp",
};

export function hasIllustratedCover(book: Book): boolean {
  return Object.prototype.hasOwnProperty.call(COVER_ART, book.id);
}

export function IllustratedBookCover({ book, priority = false }: { book: Book; priority?: boolean }) {
  if (!hasIllustratedCover(book)) return null;
  return (
    <span className="noema-illustrated-cover">
      {/* Artwork is decorative; titles and authors are real HTML. */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={COVER_ART[book.id]} alt="" width={480} height={720}
        loading={priority ? "eager" : "lazy"} decoding="async"
        onError={(event) => { event.currentTarget.style.visibility = "hidden"; }}/>
      <span className="noema-cover-type">
        <span className={"noema-cover-title" + (book.title.length > 42 ? " long-title" : "")}>{book.title}</span>
        {book.author ? <span className="noema-cover-author">{book.author}</span> : null}
      </span>
    </span>
  );
}
