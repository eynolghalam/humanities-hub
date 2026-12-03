import { queryOptions } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';

export type CatalogBook = {
  id: string; title: string; description: string | null; cover_path: string | null; sort_order: number;
  courses: { id: string; title: string; sort_order: number } | null;
  book_categories: { title: string } | null;
};
export type BookSort = 'course' | 'type' | 'alphabet';
const alphabet = new Intl.Collator('fa');

export function sortBooks(books: CatalogBook[], sort: BookSort) {
  return [...books].sort((a, b) => {
    const titleOrder = alphabet.compare(a.title, b.title);
    if (sort === 'alphabet') return titleOrder;
    if (sort === 'type') return alphabet.compare(a.book_categories?.title ?? 'بدون دسته‌بندی', b.book_categories?.title ?? 'بدون دسته‌بندی') || titleOrder;
    return (a.courses?.sort_order ?? Infinity) - (b.courses?.sort_order ?? Infinity)
      || alphabet.compare(a.courses?.title ?? '', b.courses?.title ?? '')
      || a.sort_order - b.sort_order || titleOrder;
  });
}

export function randomBooks(books: CatalogBook[], count = 6) {
  const shuffled = [...books];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    const a = shuffled[i];
    const b = shuffled[j];
    if (a && b) { shuffled[i] = b; shuffled[j] = a; }
  }
  return shuffled.slice(0, count);
}

export const bookCatalogOptions = queryOptions({
  queryKey: ['book-catalog'],
  staleTime: 60_000,
  queryFn: async () => {
    const books: CatalogBook[] = [];
    for (let offset = 0; ; offset += 1000) {
      const { data, error } = await supabase.from('books')
        .select('id,title,description,cover_path,sort_order,courses(id,title,sort_order),book_categories(title)')
        .order('id').range(offset, offset + 999);
      if (error) throw error;
      books.push(...(data ?? []));
      if (!data || data.length < 1000) break;
    }
    return books;
  },
});