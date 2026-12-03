import { describe, it, expect } from 'vitest';
import { sortBooks, randomBooks, type CatalogBook } from './book-catalog';

const books: CatalogBook[] = [
  { id: 'b', title: 'ب', description: null, cover_path: null, sort_order: 0, courses: { id: '2', title: 'پایه دوم', sort_order: 2 }, book_categories: { title: 'ب' } },
  { id: 'a', title: 'ا', description: null, cover_path: null, sort_order: 1, courses: { id: '1', title: 'پایه اول', sort_order: 1 }, book_categories: { title: 'پ' } },
  { id: 'p', title: 'پ', description: null, cover_path: null, sort_order: 0, courses: { id: '1', title: 'پایه اول', sort_order: 1 }, book_categories: { title: 'ا' } },
];

describe('book catalog', () => {
  it('sorts by course order then book order', () => expect(sortBooks(books, 'course').map(b => b.id)).toEqual(['p', 'a', 'b']));
  it('sorts by existing book type', () => expect(sortBooks(books, 'type').map(b => b.id)).toEqual(['p', 'b', 'a']));
  it('sorts titles alphabetically in Persian', () => expect(sortBooks(books, 'alphabet').map(b => b.id)).toEqual(['a', 'b', 'p']));
  it('samples distinct books without modifying the full catalog', () => {
    const sample = randomBooks(books, 2);
    expect(sample).toHaveLength(2);
    expect(new Set(sample.map(b => b.id)).size).toBe(2);
    expect(books.map(b => b.id)).toEqual(['b', 'a', 'p']);
  });
});