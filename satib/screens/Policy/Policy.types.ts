export type PolicyViewModel = {
  title: string;
  intro: string;
  sections: Array<{
    heading: string;
    paragraphs?: string[];
    bullets?: string[];
    items?: string[];
  }>;
  contactEmailLabel: string;
  contactEmail: string;
};

export type PolicyHandlers = {
  onPressBack: () => void;
};

