import { colors as colorsConstants } from '@/constants/Colors';
import { AppHeader } from '@/wrapper/AppHeader';
import { memo } from 'react';
import { HelpViewBlock } from './HelpViewBlock';

export type HelpScreenProps = {
  title: string;
  heading: string;
  description: string;
  supportCta?: string;
  faqCta?: string;
  onPressBack: () => void;
  onPressSupport?: () => void;
  onPressFaq?: () => void;
};

export const HelpView = memo(function HelpView({
  title,
  heading,
  description,
  supportCta,
  faqCta,
  onPressBack,
  onPressSupport,
  onPressFaq,
}: HelpScreenProps) {

  return (
    <>
      <AppHeader
        backgroundColor={colorsConstants.mainColor.background}
        actionGlyphTint={colorsConstants.mainColor.text}
        title={title} canGoBack onPressBack={onPressBack} />
      <HelpViewBlock
        heading={heading}
        description={description}
        supportCta={supportCta}
        faqCta={faqCta}
        onPressSupport={onPressSupport}
        onPressFaq={onPressFaq}
      />
    </>
  );
});
