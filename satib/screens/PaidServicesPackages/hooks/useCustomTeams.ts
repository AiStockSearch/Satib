import { t } from '@lingui/macro';
import { useLingui } from '@lingui/react';
import { useMemo } from 'react';

type RuPluralForms = {
  one: string;
  few: string;
  many: string;
  other: string;
};

function resolvePluralWord(count: number, forms: RuPluralForms): string {
  const normalized = Math.abs(count) % 100;
  const lastDigit = normalized % 10;

  if (normalized > 10 && normalized < 20) {
    return forms.many;
  }

  if (lastDigit === 1) {
    return forms.one;
  }

  if (lastDigit >= 2 && lastDigit <= 4) {
    return forms.few;
  }

  return forms.many ?? forms.other;
}

export function useCustomTeams() {
  const { i18n } = useLingui();

  return useMemo(() => {
    const customTeamsStaticTextSchema = {
      title: t`Платные услуги`,
      sectionTitle: t`Приобрести пакеты объявлений`,
      promoBannerMessage: t`Чем больше количество, тем дешевле`,
      termsLinkLabel: t`Ознакомиться с условиями пакета объявлений`,
      proceedLabel: t`Перейти к продвижению`,
      termsCheckboxLabel: t`Ознакомлен(а) с условиями пакета объявлений`,
      perUnitCaptionPackages: t`за объявление`,
      termsNotAvailableToastMessage: t`Условия пакета появятся после подключения контента.`,
    } as const;

    return {
      title: i18n._(customTeamsStaticTextSchema.title),
      sectionTitle: i18n._(customTeamsStaticTextSchema.sectionTitle),
      promoBannerMessage: i18n._(customTeamsStaticTextSchema.promoBannerMessage),
      termsLinkLabel: i18n._(customTeamsStaticTextSchema.termsLinkLabel),
      proceedLabel: i18n._(customTeamsStaticTextSchema.proceedLabel),
      termsCheckboxLabel: i18n._(customTeamsStaticTextSchema.termsCheckboxLabel),
      perUnitCaptionPackages: i18n._(customTeamsStaticTextSchema.perUnitCaptionPackages),
      termsNotAvailableToastMessage: i18n._(
        customTeamsStaticTextSchema.termsNotAvailableToastMessage
      ),
      packageTitle: (count: number) => {
        const pluralForms = {
          one: i18n._(t`объявление`),
          few: i18n._(t`объявления`),
          many: i18n._(t`объявлений`),
          other: i18n._(t`объявлений`),
        } as const;
        const wordForm = resolvePluralWord(count, pluralForms);
        return `${count} ${wordForm}`;
      },
      packageFooterSummary: (count: number) => {
        const pluralForms = {
          one: i18n._(t`объявление`),
          few: i18n._(t`объявления`),
          many: i18n._(t`объявлений`),
          other: i18n._(t`объявлений`),
        } as const;
        const wordForm = resolvePluralWord(count, pluralForms);
        return `${i18n._(t`Итого за`)} ${count} ${wordForm}`;
      },
    };
  }, [i18n]);
}

// Backward-compatible alias for the project naming convention:
// useCustomText -> copy.
export const useCustomText = useCustomTeams;
