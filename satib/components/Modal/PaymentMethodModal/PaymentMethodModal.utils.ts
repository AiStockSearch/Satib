import { t } from '@lingui/macro';
import type { I18n } from '@lingui/core';

export function formatSumAmount(i18n: I18n, amount: number): string {
  return `${i18n.number(amount)} сум`;
}

function getRuPluralWord(count: number): string {
  const abs = Math.abs(count);
  const mod10 = abs % 10;
  const mod100 = abs % 100;

  if (mod10 === 1 && mod100 !== 11) return 'бонус';
  if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) return 'бонуса';
  return 'бонусов';
}

export function buildWalletAmountLabel(i18n: I18n, walletAmount: number): string {
  return formatSumAmount(i18n, walletAmount);
}

export function buildBonusLabel(i18n: I18n, bonusAmount: number): string {
  const bonusWord = getRuPluralWord(bonusAmount);
  const bonusCountLabel = `${i18n.number(bonusAmount)} ${bonusWord}`;
  return i18n._(t`Потратить ${bonusCountLabel}`);
}

export function buildPayLabel(i18n: I18n, payAmount: number): string {
  return i18n._(t`Оплатить ${formatSumAmount(i18n, payAmount)}`);
}
