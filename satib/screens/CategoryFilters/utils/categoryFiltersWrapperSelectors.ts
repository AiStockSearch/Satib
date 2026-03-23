type Option = { id: string; label: string };

export function getSelectedIdsByLabel(options: readonly Option[], selectedLabel: string): string[] {
  return options.filter((x) => x.label === selectedLabel).map((x) => x.id);
}

export function getLocationSourceItems(values: {
  selectedLocation: string;
  byGeolocationLabel: string;
  chooseOnYandexMapLabel: string;
  chooseInWebViewMapLabel: string;
}): Option[] {
  return [
    { id: 'list', label: values.selectedLocation },
    { id: 'geo', label: values.byGeolocationLabel },
    { id: 'yandex-map', label: values.chooseOnYandexMapLabel },
    { id: 'webview-map', label: values.chooseInWebViewMapLabel },
  ];
}
