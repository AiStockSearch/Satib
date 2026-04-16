export type FaqItem = {
  id: string;
  question: string;
  answer: string;
};

export type FaqFlatSection = {
  id: string;
  title: string;
  mode: 'flat';
  items: FaqItem[];
};

export type FaqGroupedSection = {
  id: string;
  title: string;
  mode: 'grouped';
  groupItems: FaqItem[];
};

export type FaqSection = FaqFlatSection | FaqGroupedSection;

export type FaqDataFile = {
  sections: FaqSection[];
};
