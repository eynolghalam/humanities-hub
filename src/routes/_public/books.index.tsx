import { createFileRoute } from '@tanstack/react-router';
import { useSuspenseQuery } from '@tanstack/react-query';
import { useState } from 'react';
import { Library, ArrowDownWideNarrow } from 'lucide-react';
import { bookCatalogOptions, sortBooks, type BookSort } from '@/lib/book-catalog';
import { CatalogBookCard } from '@/components/CatalogBookCard';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Button } from '@/components/ui/button';

export const Route = createFileRoute('/_public/books/')({
  head: () => ({ meta: [
    { title: 'همهٔ کتاب‌ها | کتابخانهٔ حوزتنا' },
    { name: 'description', content: 'کتاب‌های همهٔ پایه‌های حوزتنا با مرتب‌سازی بر اساس پایه، نوع و حروف الفبا؛ مطالعهٔ متن و ترجمه بدون نیاز به ورود.' },
    { property: 'og:title', content: 'همهٔ کتاب‌ها | کتابخانهٔ حوزتنا' },
    { property: 'og:description', content: 'فهرست کتاب‌های تمامی پایه‌ها با جلد و دسته‌بندی و دسترسی عمومی به متن و ترجمه.' },
    { property: 'og:type', content: 'website' },
    { name: 'twitter:card', content: 'summary' },
  ] }),
  loader: ({ context }) => context.queryClient.ensureQueryData(bookCatalogOptions),
  pendingComponent: () => <p className="py-12 text-center text-muted-foreground">در حال دریافت کتاب‌ها…</p>,
  errorComponent: ({ reset }) => <div className="space-y-4 py-12 text-center"><p>دریافت کتاب‌ها انجام نشد.</p><Button variant="outline" onClick={reset}>تلاش دوباره</Button></div>,
  component: BooksList,
});

function BooksList() {
  const { data } = useSuspenseQuery(bookCatalogOptions);
  const [sort, setSort] = useState<BookSort>('course');
  const books = sortBooks(data, sort);
  return <div>
    <div className="mb-8 flex flex-wrap items-end justify-between gap-6">
      <div><Library className="mb-3 h-8 w-8 text-primary" /><h1 className="text-3xl font-extrabold">کتاب‌ها</h1><p className="mt-2 text-sm text-muted-foreground">{data.length.toLocaleString('fa')} کتاب از همهٔ پایه‌ها</p></div>
      <div className="w-full space-y-2 sm:w-60">
        <label id="book-sort-label" className="flex items-center gap-2 text-sm font-semibold"><ArrowDownWideNarrow className="h-4 w-4" />مرتب‌سازی بر اساس</label>
        <Select value={sort} onValueChange={value => { if (value === 'course' || value === 'type' || value === 'alphabet') setSort(value); }}>
          <SelectTrigger aria-labelledby="book-sort-label"><SelectValue /></SelectTrigger>
          <SelectContent><SelectItem value="course">پایه</SelectItem><SelectItem value="type">نوع کتاب</SelectItem><SelectItem value="alphabet">حروف الفبا</SelectItem></SelectContent>
        </Select>
      </div>
    </div>
    {books.length === 0 ? <p className="py-12 text-center text-muted-foreground">هنوز کتابی ثبت نشده است.</p> : <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{books.map(book => <CatalogBookCard key={book.id} book={book} />)}</div>}
  </div>;
}