import type { AdsRegionsTreeItemDto } from '@/api/ads/ads.types';
import {
  buildLocationDistrictOptionsFromAdsRegionsTree,
  getMergedLocationDistrictOptions,
} from '@/screens/CategoryFilters/utils/buildLocationDistrictOptionsFromAdsTree';

const sampleTree: AdsRegionsTreeItemDto[] = [
  {
    country_code: 'UZ',
    code: 'andijan',
    name_ru: 'Андижанская область',
    name_uz: 'A',
    name_tj: 'A',
    children: [{ code: '1703401', name_ru: 'Город А', name_uz: 'G', name_tj: 'G' }],
  },
  {
    country_code: 'TJ',
    code: 'dushanbe',
    name_ru: 'Душанбе',
    name_uz: 'D',
    name_tj: 'D',
    children: [],
  },
];

describe('buildLocationDistrictOptionsFromAdsRegionsTree', () => {
  it('returns empty when tree missing', () => {
    expect(buildLocationDistrictOptionsFromAdsRegionsTree('uz', undefined)).toEqual([]);
    expect(buildLocationDistrictOptionsFromAdsRegionsTree('ru', sampleTree)).toEqual([]);
  });

  it('flattens children with parent regionSlug', () => {
    const rows = buildLocationDistrictOptionsFromAdsRegionsTree('uz', sampleTree);
    expect(rows).toHaveLength(1);
    expect(rows[0]).toMatchObject({
      id: 'uz-andijan-1703401',
      label: 'Город А',
      regionSlug: 'andijan',
    });
  });

  it('uses region node alone when no children', () => {
    const rows = buildLocationDistrictOptionsFromAdsRegionsTree('tj', sampleTree);
    expect(rows).toHaveLength(1);
    expect(rows[0]).toMatchObject({
      id: 'tj-dushanbe',
      regionSlug: 'dushanbe',
    });
  });
});

describe('getMergedLocationDistrictOptions', () => {
  it('falls back to static list for RU', () => {
    const rows = getMergedLocationDistrictOptions('ru', sampleTree);
    expect(rows.length).toBeGreaterThan(0);
    expect(rows[0]?.id).toMatch(/^ru-/);
  });

  it('prefers API list for UZ when tree has rows', () => {
    const rows = getMergedLocationDistrictOptions('uz', sampleTree);
    expect(rows[0]?.id).toBe('uz-andijan-1703401');
  });
});
