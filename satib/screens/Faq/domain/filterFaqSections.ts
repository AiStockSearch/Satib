import type { FaqSection } from '../types';

const normalize = (value: string): string => value.trim().toLowerCase();

export const filterFaqSections = (
  sections: FaqSection[] | undefined,
  query: string,
): FaqSection[] => {
  if (!sections || sections.length === 0) {
    return [];
  }

  const normalizedQuery = normalize(query);

  if (!normalizedQuery) {
    return sections;
  }

  return sections.reduce<FaqSection[]>((acc, section) => {
    const titleMatches = normalize(section.title).includes(normalizedQuery);

    if (titleMatches) {
      acc.push(section);
      return acc;
    }

    if (section.mode === 'grouped') {
      const filteredGroupItems = section.groupItems.filter(({ question, answer }) => {
        return (
          normalize(question).includes(normalizedQuery) ||
          normalize(answer).includes(normalizedQuery)
        );
      });

      if (filteredGroupItems.length > 0) {
        acc.push({
          ...section,
          groupItems: filteredGroupItems,
        });
      }

      return acc;
    }

    const filteredItems = section.items.filter(({ question, answer }) => {
      return (
        normalize(question).includes(normalizedQuery) ||
        normalize(answer).includes(normalizedQuery)
      );
    });

    if (filteredItems.length > 0) {
      acc.push({
        ...section,
        items: filteredItems,
      });
    }

    return acc;
  }, []);
};
