import { parseDescriptionSegments, truncateDescriptionSegments } from './parseDescriptionSegments';

describe('parseDescriptionSegments', () => {
  it('returns single text segment when no images', () => {
    expect(parseDescriptionSegments('Hello')).toEqual([{ type: 'text', text: 'Hello' }]);
  });

  it('parses HTML img src', () => {
    const s = 'A <img src="https://ex.com/a.png" /> B';
    expect(parseDescriptionSegments(s)).toEqual([
      { type: 'text', text: 'A ' },
      { type: 'image', uri: 'https://ex.com/a.png' },
      { type: 'text', text: ' B' },
    ]);
  });

  it('parses markdown image', () => {
    const s = 'See ![](https://ex.com/b.jpg) end';
    expect(parseDescriptionSegments(s)).toEqual([
      { type: 'text', text: 'See ' },
      { type: 'image', uri: 'https://ex.com/b.jpg' },
      { type: 'text', text: ' end' },
    ]);
  });

  it('normalizes protocol-relative URL', () => {
    expect(parseDescriptionSegments('<img src="//cdn.example/x.webp" />')).toEqual([
      { type: 'image', uri: 'https://cdn.example/x.webp' },
    ]);
  });

  it('drops javascript: src', () => {
    expect(parseDescriptionSegments('<img src="javascript:alert(1)" /> hi')).toEqual([
      { type: 'text', text: '<img src="javascript:alert(1)" /> hi' },
    ]);
  });
});

describe('truncateDescriptionSegments', () => {
  it('returns all when expanded', () => {
    const segs = [
      { type: 'text' as const, text: 'x'.repeat(400) },
      { type: 'image' as const, uri: 'https://a.com/i.png' },
    ];
    expect(truncateDescriptionSegments(segs, true)).toEqual(segs);
  });

  it('truncates text by char budget preserving images in order', () => {
    const segs = [
      { type: 'text' as const, text: 'a'.repeat(200) },
      { type: 'image' as const, uri: 'https://a.com/i.png' },
      { type: 'text' as const, text: 'b'.repeat(200) },
    ];
    const out = truncateDescriptionSegments(segs, false);
    expect(out[0]).toEqual({ type: 'text', text: 'a'.repeat(200) });
    expect(out[1]).toEqual({ type: 'image', uri: 'https://a.com/i.png' });
    expect(out[2]).toEqual({ type: 'text', text: `${'b'.repeat(80)}…` });
  });
});
