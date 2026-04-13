import React, { memo, useMemo } from 'react';
import type { ComponentType } from 'react';
import { SvgXml } from 'react-native-svg';

import { FallbackIcon } from './icons/FallbackIcon';
import {
  PromotionAutorenewGlyphIcon,
  PromotionColorGlyphIcon,
  PromotionPriceGlyphIcon,
  PromotionReelsGlyphIcon,
  PromotionUrgentGlyphIcon,
  PromotionTopGlyphIcon
} from './promotionFigmaFillIcons';

export type ModalIconName =
  | 'flag'
  | 'edit'
  | 'deactivate'
  | 'autorenew'
  | 'promotion'
  | 'chat'
  | 'warning'
  // ListingActionsModal icon names (legacy SF-symbol-like ids).
  | 'pencil.and.outline'
  | 'arrow.triangle.2.circlepath'
  | 'bolt'
  | 'chart.bar.fill'
  | 'tag.fill'
  | 'bolt.fill'
  | 'play.rectangle.fill'
  /** Figma-глифы услуг продвижения (PaidServices / ActivePromotions). */
  | 'promotionPriceGlyph'
  | 'promotionColorGlyph'
  | 'promotionUrgentGlyph'
  | 'promotionReelsGlyph'
  | 'promotionAutorenewGlyph'
  // ReviewActionsModal icon names.
  | 'exclamationmark.shield'
  // ChatContextActionsModal icon names (legacy SF-symbol-like ids).
  | 'text.bubble'
  | 'person.crop.circle.badge.xmark'
  | 'ellipsis.message'
  | 'bookmark'
  | 'pin'
  | 'trash';

export type ModalIconProps = {
  size?: number;
  color?: string;
};

function renderXmlIcon(xml: string, size: number, color: string) {
  const colored = xml.replaceAll('${stroke}', color);
  return React.createElement(SvgXml, { xml: colored, width: size, height: size });
}

const FlagIcon = memo(function FlagIcon({ size = 20, color = 'black' }: ModalIconProps) {
  const xml = useMemo(
    () =>
      `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M6.5 20V4.2" stroke="\${stroke}" stroke-width="1.8" stroke-linecap="round"/>
<path d="M6.7 5.2H14.1C15 5.2 15.7 5.9 15.7 6.8V7.4C15.7 8.3 16.4 9 17.3 9H18.5V14.2H16.9C16 14.2 15.3 13.5 15.3 12.6V12C15.3 11.1 14.6 10.4 13.7 10.4H6.7V5.2Z" stroke="\${stroke}" stroke-width="1.8" stroke-linejoin="round"/>
</svg>`,
    []
  );
  return renderXmlIcon(xml, size, color);
});

const EditIcon = memo(function EditIcon({ size = 20, color = 'black' }: ModalIconProps) {
  const xml = useMemo(
    () =>
      `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M4.7 19.3H7.9L18.3 8.9C18.7 8.5 18.7 7.9 18.3 7.5L16.5 5.7C16.1 5.3 15.5 5.3 15.1 5.7L4.7 16.1V19.3Z" stroke="\${stroke}" stroke-width="1.8" stroke-linejoin="round"/>
<path d="M13.8 6.9L17.1 10.2" stroke="\${stroke}" stroke-width="1.8" stroke-linecap="round"/>
<path d="M4.7 19.3L8.3 18.9" stroke="\${stroke}" stroke-width="1.8" stroke-linecap="round"/>
</svg>`,
    []
  );
  return renderXmlIcon(xml, size, color);
});

const AutorenewIcon = memo(function AutorenewIcon({ size = 20, color = 'black' }: ModalIconProps) {
  const xml = useMemo(
    () =>
      `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M18.6 8.8C17.5 6.5 15 4.9 12.2 4.9C8.6 4.9 5.7 7.8 5.7 11.4" stroke="\${stroke}" stroke-width="1.8" stroke-linecap="round"/>
<path d="M5.4 15.2C6.5 17.5 9 19.1 11.8 19.1C15.4 19.1 18.3 16.2 18.3 12.6" stroke="\${stroke}" stroke-width="1.8" stroke-linecap="round"/>
<path d="M17.9 7.1L18.9 9.9L16.1 9" stroke="\${stroke}" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M6.1 16.9L5.1 14.1L7.9 15" stroke="\${stroke}" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>
</svg>`,
    []
  );
  return renderXmlIcon(xml, size, color);
});

const PromotionIcon = memo(function PromotionIcon({ size = 20, color = 'black' }: ModalIconProps) {
  const xml = useMemo(
    () =>
      `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M12 3.8L14.2 9.1L19.9 9.5L15.5 13.2L16.9 18.8L12 15.8L7.1 18.8L8.5 13.2L4.1 9.5L9.8 9.1L12 3.8Z" stroke="\${stroke}" stroke-width="1.8" stroke-linejoin="round"/>
</svg>`,
    []
  );
  return renderXmlIcon(xml, size, color);
});

const ChartBarIcon = memo(function ChartBarIcon({ size = 20, color = 'black' }: ModalIconProps) {
  const xml = useMemo(
    () =>
      `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M5.5 19H18.5" stroke="\${stroke}" stroke-width="1.8" stroke-linecap="round"/>
<path d="M8.2 19V11.8" stroke="\${stroke}" stroke-width="1.8" stroke-linecap="round"/>
<path d="M12 19V8.5" stroke="\${stroke}" stroke-width="1.8" stroke-linecap="round"/>
<path d="M15.8 19V5.2" stroke="\${stroke}" stroke-width="1.8" stroke-linecap="round"/>
</svg>`,
    []
  );
  return renderXmlIcon(xml, size, color);
});

const TagIcon = memo(function TagIcon({ size = 20, color = 'black' }: ModalIconProps) {
  const xml = useMemo(
    () =>
      `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M4.8 12.2V7.1C4.8 6 5.7 5.1 6.8 5.1H11.9L19.2 12.4C20 13.2 20 14.5 19.2 15.3L14.9 19.6C14.1 20.4 12.8 20.4 12 19.6L4.8 12.4C4.8 12.3 4.8 12.3 4.8 12.2Z" stroke="\${stroke}" stroke-width="1.8" stroke-linejoin="round"/>
<path d="M9 8.8H9.01" stroke="\${stroke}" stroke-width="2.8" stroke-linecap="round"/>
</svg>`,
    []
  );
  return renderXmlIcon(xml, size, color);
});

const BoltIcon = memo(function BoltIcon({ size = 20, color = 'black' }: ModalIconProps) {
  const xml = useMemo(
    () =>
      `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M13.5 3.8L7.5 12H12L10.8 20.2L16.8 12H12.3L13.5 3.8Z" stroke="\${stroke}" stroke-width="1.8" stroke-linejoin="round"/>
</svg>`,
    []
  );
  return renderXmlIcon(xml, size, color);
});

const PlayRectangleIcon = memo(function PlayRectangleIcon({ size = 20, color = 'black' }: ModalIconProps) {
  const xml = useMemo(
    () =>
      `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M5.6 6.2H18.4C19.3 6.2 20 6.9 20 7.8V16.2C20 17.1 19.3 17.8 18.4 17.8H5.6C4.7 17.8 4 17.1 4 16.2V7.8C4 6.9 4.7 6.2 5.6 6.2Z" stroke="\${stroke}" stroke-width="1.8" stroke-linejoin="round"/>
<path d="M10 9.8L15 12L10 14.2V9.8Z" stroke="\${stroke}" stroke-width="1.8" stroke-linejoin="round"/>
</svg>`,
    []
  );
  return renderXmlIcon(xml, size, color);
});

const DeactivateIcon = memo(function DeactivateIcon({ size = 20, color = 'black' }: ModalIconProps) {
  const xml = useMemo(
    () =>
      `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M12 6.2V12.2" stroke="\${stroke}" stroke-width="1.8" stroke-linecap="round"/>
<path d="M16.6 7.6C18.1 8.9 19 10.9 19 13.1C19 16.9 15.9 20 12.1 20C8.3 20 5.2 16.9 5.2 13.1C5.2 10.9 6.1 8.9 7.6 7.6" stroke="\${stroke}" stroke-width="1.8" stroke-linecap="round"/>
</svg>`,
    []
  );
  return renderXmlIcon(xml, size, color);
});

const ChatIcon = memo(function ChatIcon({ size = 20, color = 'black' }: ModalIconProps) {
  const xml = useMemo(
    () =>
      `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M6.2 18.2L4 19V7C4 5.9 4.9 5 6 5H18C19.1 5 20 5.9 20 7V14C20 15.1 19.1 16 18 16H8.4L6.2 18.2Z" stroke="\${stroke}" stroke-width="1.8" stroke-linejoin="round"/>
<path d="M8 9.3H16" stroke="\${stroke}" stroke-width="1.8" stroke-linecap="round"/>
<path d="M8 12.2H13" stroke="\${stroke}" stroke-width="1.8" stroke-linecap="round"/>
</svg>`,
    []
  );
  return renderXmlIcon(xml, size, color);
});

const WarningIcon = memo(function WarningIcon({ size = 20, color = 'black' }: ModalIconProps) {
  const xml = useMemo(
    () =>
      `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M12 4.5L21 20H3L12 4.5Z" stroke="\${stroke}" stroke-width="1.8" stroke-linejoin="round"/>
<path d="M12 9V14" stroke="\${stroke}" stroke-width="1.8" stroke-linecap="round"/>
<path d="M12 17.1H12.01" stroke="\${stroke}" stroke-width="2.6" stroke-linecap="round"/>
</svg>`,
    []
  );
  return renderXmlIcon(xml, size, color);
});

const TextBubbleIcon = memo(function TextBubbleIcon({ size = 20, color = 'black' }: ModalIconProps) {
  const xml = useMemo(
    () =>
      `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M7 18.4L4 19.5V6.6C4 5.7 4.7 5 5.6 5H18.4C19.3 5 20 5.7 20 6.6V14.2C20 15.1 19.3 15.8 18.4 15.8H8.5L7 18.4Z" stroke="\${stroke}" stroke-width="1.8" stroke-linejoin="round"/>
<path d="M7.6 8.3H16.4" stroke="\${stroke}" stroke-width="1.8" stroke-linecap="round"/>
<path d="M7.6 11.6H13.5" stroke="\${stroke}" stroke-width="1.8" stroke-linecap="round"/>
</svg>`,
    []
  );
  return renderXmlIcon(xml, size, color);
});

const EllipsisMessageIcon = memo(function EllipsisMessageIcon({ size = 20, color = 'black' }: ModalIconProps) {
  const xml = useMemo(
    () =>
      `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M5 6.6C5 5.7 5.7 5 6.6 5H17.4C18.3 5 19 5.7 19 6.6V14.1C19 15 18.3 15.7 17.4 15.7H9.2L6.5 18V15.7H6.6C5.7 15.7 5 15 5 14.1V6.6Z" stroke="\${stroke}" stroke-width="1.8" stroke-linejoin="round"/>
<path d="M9 10.6H9.01" stroke="\${stroke}" stroke-width="3.0" stroke-linecap="round"/>
<path d="M12 10.6H12.01" stroke="\${stroke}" stroke-width="3.0" stroke-linecap="round"/>
<path d="M15 10.6H15.01" stroke="\${stroke}" stroke-width="3.0" stroke-linecap="round"/>
</svg>`,
    []
  );
  return renderXmlIcon(xml, size, color);
});

const BookmarkIcon = memo(function BookmarkIcon({ size = 20, color = 'black' }: ModalIconProps) {
  const xml = useMemo(
    () =>
      `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M8 4.6H16C16.9 4.6 17.6 5.3 17.6 6.2V20L12 17L6.4 20V6.2C6.4 5.3 7.1 4.6 8 4.6Z" stroke="\${stroke}" stroke-width="1.8" stroke-linejoin="round"/>
</svg>`,
    []
  );
  return renderXmlIcon(xml, size, color);
});

const PinIcon = memo(function PinIcon({ size = 20, color = 'black' }: ModalIconProps) {
  const xml = useMemo(
    () =>
      `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M14.5 3.5L20.5 9.5" stroke="\${stroke}" stroke-width="1.8" stroke-linecap="round"/>
<path d="M13.1 4.9L19.1 10.9" stroke="\${stroke}" stroke-width="1.8" stroke-linecap="round"/>
<path d="M10.6 6.2L17.8 13.4L14.6 16.6L7.4 9.4L10.6 6.2Z" stroke="\${stroke}" stroke-width="1.8" stroke-linejoin="round"/>
<path d="M9.8 14.2L5.2 18.8" stroke="\${stroke}" stroke-width="1.8" stroke-linecap="round"/>
<path d="M10.9 15.3L9.5 22" stroke="\${stroke}" stroke-width="1.8" stroke-linecap="round"/>
</svg>`,
    []
  );
  return renderXmlIcon(xml, size, color);
});

const TrashIcon = memo(function TrashIcon({ size = 20, color = 'black' }: ModalIconProps) {
  const xml = useMemo(
    () =>
      `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M7 7.6H17" stroke="\${stroke}" stroke-width="1.8" stroke-linecap="round"/>
<path d="M9.7 7.6V6.4C9.7 5.6 10.3 5 11.1 5H12.9C13.7 5 14.3 5.6 14.3 6.4V7.6" stroke="\${stroke}" stroke-width="1.8" stroke-linecap="round"/>
<path d="M8 8.4L8.7 18.2C8.7 19.2 9.5 20 10.5 20H13.5C14.5 20 15.3 19.2 15.3 18.2L16 8.4" stroke="\${stroke}" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M11 11V17" stroke="\${stroke}" stroke-width="1.8" stroke-linecap="round"/>
<path d="M13 11V17" stroke="\${stroke}" stroke-width="1.8" stroke-linecap="round"/>
</svg>`,
    []
  );
  return renderXmlIcon(xml, size, color);
});

const UserBlockIcon = memo(function UserBlockIcon({ size = 20, color = 'black' }: ModalIconProps) {
  const xml = useMemo(
    () =>
      `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M12 20.5C16.6944 20.5 20.5 16.6944 20.5 12C20.5 7.30558 16.6944 3.5 12 3.5C7.30558 3.5 3.5 7.30558 3.5 12C3.5 16.6944 7.30558 20.5 12 20.5Z" stroke="\${stroke}" stroke-width="1.8"/>
<path d="M12 12.3C13.6569 12.3 15 10.9569 15 9.3C15 7.64315 13.6569 6.3 12 6.3C10.3431 6.3 9 7.64315 9 9.3C9 10.9569 10.3431 12.3 12 12.3Z" stroke="\${stroke}" stroke-width="1.8"/>
<path d="M7.8 18.1C8.9 16.4 10.4 15.5 12 15.5C13.6 15.5 15.1 16.4 16.2 18.1" stroke="\${stroke}" stroke-width="1.8" stroke-linecap="round"/>
<path d="M16.2 8.2L19 11" stroke="\${stroke}" stroke-width="2.0" stroke-linecap="round"/>
<path d="M19 8.2L16.2 11" stroke="\${stroke}" stroke-width="2.0" stroke-linecap="round"/>
</svg>`,
    []
  );
  return renderXmlIcon(xml, size, color);
});


export const modalIcons: Record<ModalIconName, ComponentType<ModalIconProps>> = {
  flag: FlagIcon,
  edit: EditIcon,
  deactivate: DeactivateIcon,
  autorenew: AutorenewIcon,
  promotion: PromotionIcon,
  chat: ChatIcon,
  warning: WarningIcon,
  'pencil.and.outline': EditIcon,
  'arrow.triangle.2.circlepath': AutorenewIcon,
  bolt: PromotionIcon,
  'chart.bar.fill': ChartBarIcon,
  'tag.fill': TagIcon,
  'bolt.fill': BoltIcon,
  'play.rectangle.fill': PlayRectangleIcon,
  'chart.bar.fill': PromotionTopGlyphIcon,
  promotionPriceGlyph: PromotionPriceGlyphIcon,
  promotionColorGlyph: PromotionColorGlyphIcon,
  promotionUrgentGlyph: PromotionUrgentGlyphIcon,
  promotionReelsGlyph: PromotionReelsGlyphIcon,
  promotionAutorenewGlyph: PromotionAutorenewGlyphIcon,
  'exclamationmark.shield': WarningIcon,
  'text.bubble': TextBubbleIcon,
  'person.crop.circle.badge.xmark': UserBlockIcon,
  'ellipsis.message': EllipsisMessageIcon,
  bookmark: BookmarkIcon,
  pin: PinIcon,
  trash: TrashIcon,
};

export function getModalIcon(name?: string) {
  if (!name) return FallbackIcon;
  return modalIcons[name as ModalIconName] ?? FallbackIcon;
}
