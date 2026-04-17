import { buildCategoryFiltersVm } from '@/screens/CategoryFilters/utils/categoryFiltersVm';

jest.mock('@lingui/macro', () => ({
  t: (parts: TemplateStringsArray, ...expr: Array<string | number>) =>
    parts.reduce((acc, part, i) => acc + part + (expr[i] ?? ''), ''),
}));

describe('buildCategoryFiltersVm', () => {
  it('returns all required labels through i18n bridge', () => {
    const i18n = { _: (value: string) => value } as any;
    const vm = buildCategoryFiltersVm(i18n);

    expect(vm.title).toBeTruthy();
    expect(vm.categorySelectionClearLabel).toBeTruthy();
    expect(vm.categoryLabel).toBeTruthy();
    expect(vm.chooseOnYandexMapLabel).toBeTruthy();
    expect(vm.selectedLocation).toBeTruthy();
  });
});
