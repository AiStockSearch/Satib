export type AdvertisementScreenFilterBarProps = {
  /** Подпись над текущей сортировкой (например «Сортировать по»). */
  sortSectionTitle: string;
  /** Текущий режим сортировки (например «Новые»). */
  sortCurrentLabel: string;
  /** Выбранный id сортировки (например `new`, `old`, `with-photo`, `reset`). */
  selectedSortId: string;
  onPressOpenSortModal: () => void;
  searchValue: string;
  onSearchChange: (text: string) => void;
  searchPlaceholder: string;
  /** Подсветка поля, когда запрос непустой (поиск применён). */
  hasActiveSearch: boolean;
  /** Расширенная модалка поиска (применить/отмена). */
  onPressExpandSearchModal: () => void;
};
