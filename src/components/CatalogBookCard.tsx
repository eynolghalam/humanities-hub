import { Link } from '@tanstack/react-router';
import { ChevronLeft } from 'lucide-react';
import { BookCover } from './BookCover';
import { useI18n } from '@/lib/i18n';
import type { CatalogBook } from '@/lib/book-catalog';

export function CatalogBookCard({ book }: { book: CatalogBook }) {
  const { dir } = useI18n();
  return <Link to="/books/$bookId" params={{ bookId: book.id }} className="group flex min-h-40 min-w-0 items-center gap-4 rounded-lg border border-border bg-card p-5 shadow-soft transition hover:border-primary hover:shadow-elegant">
    <BookCover path={book.cover_path} title={book.title} />
    <div className="min-w-0 flex-1">
      <p className="mb-2 text-xs font-semibold text-primary">{book.courses?.title}</p>
      <h3 className="break-words text-base font-bold leading-7 group-hover:text-primary">{book.title}</h3>
      <p className="mt-2 break-words text-xs text-muted-foreground">{book.book_categories?.title ?? 'بدون دسته‌بندی'}</p>
    </div>
    <ChevronLeft className={`h-4 w-4 shrink-0 text-muted-foreground ${dir === 'ltr' ? 'rotate-180' : ''}`} />
  </Link>;
}