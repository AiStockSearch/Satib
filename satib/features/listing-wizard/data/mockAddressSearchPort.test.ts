import { createMockAddressSearchPort } from './mockAddressSearchPort';

describe('createMockAddressSearchPort', () => {
  it('returns suggestions matching query', async () => {
    const port = createMockAddressSearchPort();
    const list = await port.searchSuggestions('Навои');
    expect(list.length).toBeGreaterThan(0);
    expect(list[0]?.primaryText).toContain('Навои');
  });

  it('returns empty array for whitespace query', async () => {
    const port = createMockAddressSearchPort();
    expect(await port.searchSuggestions('  ')).toEqual([]);
  });

  it('reverseGeocode returns label with coords', async () => {
    const port = createMockAddressSearchPort();
    const r = await port.reverseGeocode(41.31, 69.27);
    expect(r?.formattedLabel).toMatch(/Mock/);
    expect(r?.position.latitude).toBe(41.31);
  });

  it('searchSuggestions aborts when signal aborted before await', async () => {
    const port = createMockAddressSearchPort({ searchDelayMs: 50 });
    const ac = new AbortController();
    ac.abort();
    await expect(port.searchSuggestions('Навои', ac.signal)).rejects.toMatchObject({ name: 'AbortError' });
  });
});
