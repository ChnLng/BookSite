import BookDetailPage from "./book-detail-client";
import { loadCachedPublicDisplayBooks } from "@/lib/books-public-server";

export default async function BookPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const books = await loadCachedPublicDisplayBooks();
  const initialBook = books.find((book) => book.id === id || book.dbId === id) || null;
  return <BookDetailPage initialBook={initialBook} />;
}


export async function generateMetadata({ params }: { params: Promise<{id:string}> }) {
  const { id } = await params;
  const item = (await loadCachedPublicDisplayBooks()).find(row => row.id === id || row.dbId === id);
  if (!item) return { robots: { index: false } };
  const title = [item.titleFr, item.titleZh].filter(Boolean).join(" · ");
  const description = item.synopsisFr.slice(0, 180);
  const url = "/livres/" + encodeURIComponent(item.id);
  const images = [item.coverImage];
  return {title, description, alternates: { canonical: url }, openGraph: {title, description, url, images},
    twitter: {card: "summary_large_image" as const, title, description, images}};
}
