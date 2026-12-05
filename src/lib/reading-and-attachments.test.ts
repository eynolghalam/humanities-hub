import { describe, expect, it } from 'vitest';
import { normalizeScrollRatio } from './reading-rules';
import { READER_FONTS, normalizeReaderSettings } from './reader-settings';
import { fileMime, parseAttachments } from './qa-attachment-rules';

describe('reading preferences', () => {
  it('offers ten selectable reading fonts in addition to the site default', () => {
    expect(READER_FONTS.filter(f => f.id !== 'default')).toHaveLength(10);
    expect(new Set(READER_FONTS.map(f => f.id)).size).toBe(11);
  });
  it('restores the selected Vazirmatn font and size', () => {
    expect(normalizeReaderSettings({ fontId: 'vazirmatn', size: 24 })).toEqual({ fontId: 'vazirmatn', size: 24 });
  });
  it('handles invalid preferences safely', () => {
    expect(normalizeReaderSettings({ fontId: 'missing', size: NaN })).toEqual({ fontId: 'default', size: 18 });
  });
  it('retains a valid reading position and clamps corrupt values', () => {
    expect(normalizeScrollRatio(0.45)).toBe(0.45);
    expect(normalizeScrollRatio(4)).toBe(1);
    expect(normalizeScrollRatio(-1)).toBe(0);
    expect(normalizeScrollRatio(NaN)).toBe(0);
  });
});
describe('question and reply attachments', () => {
  it.each([
    ['photo.png', 'image/png'], ['paper.pdf', 'application/pdf'],
    ['answer.docx', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'],
  ])('accepts %s', (name, type) => {
    expect(fileMime({ name, type, size: 128 })).toBe(type);
  });
  it('rejects executable files and conflicting types', () => {
    expect(() => fileMime({ name: 'file.exe', type: '', size: 128 })).toThrow();
    expect(() => fileMime({ name: 'file.png', type: 'text/html', size: 128 })).toThrow();
  });
  it('rejects malformed attachment metadata', () => {
    expect(parseAttachments([{ path: 'https://example.com', type: null }, null])).toEqual([]);
  });
});
