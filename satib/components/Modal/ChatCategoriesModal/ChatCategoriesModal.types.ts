export type ChatCategoryItem = {
  id: string;
  label: string;
};

export type ChatCategoriesModalScreenProps = {
  visible: boolean;
  items: ChatCategoryItem[];
  onClose: () => void;
  onSelect: (id: string) => void;
};

export type ChatCategoriesModalProps = {
  visible: boolean;
  items: ChatCategoryItem[];
  onClose: () => void;
  onSelect: (id: string) => void;
};
