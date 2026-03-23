import React from 'react';

export type ModalScrollContextValue = {
  scrollToY: (y: number) => void;
};

export const ModalScrollContext = React.createContext<ModalScrollContextValue | null>(null);

export const useModalScroll = () => React.useContext(ModalScrollContext);