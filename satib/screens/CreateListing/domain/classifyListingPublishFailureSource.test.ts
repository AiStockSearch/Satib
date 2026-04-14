import {
  classifyListingPublishFailureSource,
  type ListingPublishFailureSource,
} from './classifyListingPublishFailureSource';

describe('classifyListingPublishFailureSource', () => {
  it.each<
    ReadonlyArray<{
      name: string;
      persistHttpStatus: number | null;
      err?: unknown;
      expected: ListingPublishFailureSource;
    }>
  >([
    {
      name: 'returns server when persistHttpStatus is set (422)',
      persistHttpStatus: 422,
      expected: 'server',
    },
    {
      name: 'returns validation when persistHttpStatus is null and err is absent',
      persistHttpStatus: null,
      expected: 'validation',
    },
    {
      name: 'returns network for axios error without response',
      persistHttpStatus: null,
      err: { isAxiosError: true, response: undefined },
      expected: 'network',
    },
    {
      name: 'returns server for axios-like object with numeric response status',
      persistHttpStatus: null,
      err: { isAxiosError: true, response: { status: 500, data: {} } },
      expected: 'server',
    },
  ])('$name', ({ persistHttpStatus, err, expected }) => {
    expect(
      classifyListingPublishFailureSource({
        persistHttpStatus,
        err,
      })
    ).toBe(expected);
  });
});
