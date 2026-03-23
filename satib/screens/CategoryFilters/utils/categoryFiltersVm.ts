import type { I18n } from '@lingui/core';
import type { CategoryFiltersViewModel } from '@/screens/CategoryFilters/CategoryFilters.types';

export function buildCategoryFiltersVm(i18n: I18n): CategoryFiltersViewModel {
  return {
    title: i18n._('Фильтры'),
    clearLabel: i18n._('Очистить'),
    applyLabel: i18n._('Показать 2 объявления'),
    categoryLabel: i18n._('Категория'),
    locationLabel: i18n._('Местоположение'),
    priceLabel: i18n._('Цена, сум'),
    conditionLabel: i18n._('Состояние'),
    anyConditionLabel: i18n._('Любое'),
    newConditionLabel: i18n._('Новое'),
    usedConditionLabel: i18n._('Б/у'),
    diagonalLabel: i18n._('Диагональ экрана'),
    processorManufacturerLabel: i18n._('Производитель процессора'),
    processorManufacturerPlaceholder: i18n._('Введите название...'),
    processorModelLabel: i18n._('Модель процессора'),
    processorModelPlaceholder: i18n._('Выберите модели...'),
    ratingLabel: i18n._('Рейтинг продавца'),
    ratingFromLabel: i18n._('От'),
    ratingToLabel: i18n._('До'),
    exchangeLabel: i18n._('Товары на обмен'),
    chooseOnYandexMapLabel: i18n._('Выбрать точку в Яндекс.Картах'),
    chooseInWebViewMapLabel: i18n._('Открыть карту в WebView'),
    byGeolocationLabel: i18n._('Определить по геолокации'),
    selectedCategory: i18n._('Моноблоки'),
    selectedLocation: i18n._('Ташкент, Мирабадский р-н'),
  };
}
