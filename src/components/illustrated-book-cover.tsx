"use client";
import type { CSSProperties } from "react";
import {
  Atom, BookMarked, BookOpen, Brain, Briefcase, Code2, Coins, Compass,
  Cpu, Eye, Feather, Fingerprint, FlaskConical, Flower2, Globe2,
  GraduationCap, Landmark, Languages, Leaf, Lightbulb, Map,
  Mountain, Orbit, Palette, PenTool, Scale, ScrollText, Search,
  ShieldCheck, Sprout, Sun, Telescope, TrendingUp,
} from "lucide-react";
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
  "BK-696": "/covers/bk-696.webp",
  "BK-699": "/covers/bk-699.webp",
  "BK-700": "/covers/bk-700.webp",
};


// These images include the finished title and author, so no text overlay is needed.
const FINISHED_COVERS = new Set(["BK-696", "BK-699", "BK-700"]);

// Original illustrations always take priority over reusable designs.
export function hasIllustratedCover(book: Book): boolean {
  return Object.prototype.hasOwnProperty.call(COVER_ART, book.id);
}

// A stable, well-mixed seed means different book IDs receive different designs,
// but a book never changes when revisited, sorted, searched or opened elsewhere.
function seed(value: string): number {
  let hash = 2166136261;
  for (let i = 0; i < value.length; i++) {
    hash ^= value.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  hash ^= hash >>> 16;
  hash = Math.imul(hash, 0x85ebca6b);
  hash ^= hash >>> 13;
  hash = Math.imul(hash, 0xc2b2ae35);
  return (hash ^ (hash >>> 16)) >>> 0;
}

const PALETTES = [
  ["#173d35", "#376c58", "#e4d4a1"], // forest
  ["#302044", "#684a7b", "#e7c8a0"], // plum
  ["#183452", "#426783", "#d7e5e6"], // ocean
  ["#53262c", "#9d5151", "#f2d09b"], // crimson
  ["#302a24", "#6c553b", "#edcb89"], // antique leather
  ["#173e48", "#32747a", "#d0e9d7"], // teal
  ["#373c25", "#657448", "#e4deac"], // olive
  ["#2c273d", "#625c89", "#ded5ff"], // indigo
  ["#4e3023", "#a35b37", "#f6d9b6"], // terracotta
  ["#292e36", "#566575", "#e0d5b7"], // slate
  ["#4e2941", "#9b5f7c", "#ffe1cf"], // rose
  ["#343326", "#7e703b", "#fff0ad"], // ochre
] as const;

type Icon = typeof BookOpen;
type Family = { name: string; motifs: readonly Icon[] };
const FAMILIES: Record<string, Family> = {
  religion: {name:"religion", motifs:[Flower2, Leaf, Sun]},
  literature: {name:"literature", motifs:[Feather, BookOpen, ScrollText]},
  detective: {name:"detective", motifs:[Search, Fingerprint, Eye]},
  philosophy: {name:"philosophy", motifs:[Brain, Lightbulb, Orbit]},
  history: {name:"history", motifs:[Landmark, Globe2, Map]},
  arts: {name:"arts", motifs:[Palette, PenTool, Languages]},
  science: {name:"science", motifs:[Atom, FlaskConical, Telescope]},
  technology: {name:"technology", motifs:[Cpu, Code2, ShieldCheck]},
  education: {name:"education", motifs:[Scale, GraduationCap, ScrollText]},
  business: {name:"business", motifs:[TrendingUp, Coins, Briefcase]},
  development: {name:"development", motifs:[Compass, Sprout, Mountain]},
  general: {name:"general", motifs:[BookMarked, BookOpen, Feather]},
};
function getFamily(category: string): Family {
  const value = category.toLowerCase().trim();
  if (/buddh|religion|spirit/.test(value)) return FAMILIES.religion;
  if (/sherlock|detective|mystery/.test(value)) return FAMILIES.detective;
  if (/philosoph|psycholog/.test(value)) return FAMILIES.philosophy;
  if (/history|society|social/.test(value)) return FAMILIES.history;
  if (/arts|language|reference/.test(value)) return FAMILIES.arts;
  if (/cyber|technology.*security|comput|software/.test(value)) return FAMILIES.technology;
  if (/science|technology/.test(value)) return FAMILIES.science;
  if (/law|education/.test(value)) return FAMILIES.education;
  if (/business|finance|economic/.test(value)) return FAMILIES.business;
  if (/personal development|self.help/.test(value)) return FAMILIES.development;
  if (/literature|translation|fiction|sinhala/.test(value)) return FAMILIES.literature;
  return FAMILIES.general;
}

function CoverText({book, templated = false}: {book: Book; templated?: boolean}) {
  const length = Array.from(book.title).length;
  const titleClass = length > 42 ? " long-title" : "";
  const extra = templated && length > 82 ? " extra-long-title" : "";
  return <span className="noema-cover-type">
    <span className={"noema-cover-title"+titleClass+extra}>{book.title}</span>
    {book.author ? <span className={"noema-cover-author"+(templated && book.author.length>55?" long-author":"")}>{book.author}</span> : null}
  </span>;
}

function CategoryCover({book}: {book: Book}) {
  const key = book.id || book.title;
  const family = getFamily(book.category || "");
  const paletteIndex = seed(key + ":palette") % PALETTES.length;
  const layout = seed(key + ":layout") % 4;
  const motifIndex = seed(key + ":motif") % family.motifs.length;
  const Motif = family.motifs[motifIndex];
  const [base, tone, accent] = PALETTES[paletteIndex];
  return <span className={"noema-illustrated-cover noema-template-cover noema-template-"+layout}
    data-cover-family={family.name} data-cover-palette={paletteIndex} data-cover-layout={layout}
    style={{"--cover-base":base,"--cover-tone":tone,"--cover-gold":accent} as CSSProperties}>
    <span className="noema-template-pattern" aria-hidden="true"/>
    <span className="noema-template-frame" aria-hidden="true"/>
    <span className="noema-template-emblem" aria-hidden="true"><Motif strokeWidth={1.15} focusable="false"/></span>
    <CoverText book={book} templated/>
  </span>;
}

export function IllustratedBookCover({ book, priority = false }: { book: Book; priority?: boolean }) {
  if (!hasIllustratedCover(book)) return <CategoryCover book={book}/>;
  if (FINISHED_COVERS.has(book.id)) {
    return <span className="noema-illustrated-cover noema-finished-cover">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={COVER_ART[book.id]} alt={[book.title, book.author].filter(Boolean).join(" — ")}
        width={book.id === "BK-699" ? 1165 : 1365} height={book.id === "BK-699" ? 1654 : 2048}
        loading={priority ? "eager" : "lazy"} decoding="async"/>
    </span>;
  }
  return (
    <span className="noema-illustrated-cover">
      {/* Artwork is decorative; titles and authors are real HTML. */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={COVER_ART[book.id]} alt="" width={480} height={720}
        loading={priority ? "eager" : "lazy"} decoding="async"
        onError={(event) => { event.currentTarget.style.visibility = "hidden"; }}/>
      <CoverText book={book}/>
    </span>
  );
}
