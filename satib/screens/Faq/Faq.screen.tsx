import { LegalFooter } from '@/components/Organisms/LegalFooter';
import { Typography } from '@/components/Typography';
import { HelpViewBlock } from '@/screens/Help/HelpViewBlock';
import type { AppRestyleTheme } from '@/theme';
import { s } from '@/utils/scale';
import { AppHeader } from '@/wrapper/AppHeader';
import { useTheme } from '@shopify/restyle';
import { SymbolView } from 'expo-symbols';
import { memo, useCallback, useMemo } from 'react';
import { Pressable, SectionList, View } from 'react-native';
import type { FaqItem, FaqSection } from './types';
import { createStyles } from './createStyles';
import { colors as colorsConstants } from '@/constants/Colors';
/* eslint-disable lingui/no-unlocalized-strings */

type FaqViewCopy = {
  headerTitle: string;
  heroTitle: string;
  heroSubtitle: string;
  emptyStateText: string;
  supportTitle: string;
  supportDescription: string;
  supportCta: string;
};

export type FaqViewProps = {
  copy: FaqViewCopy;
  searchQuery: string;
  sections: FaqSection[];
  expandedSectionId: string | null;
  expandedGroupedItemId: string | null;
  onChangeSearchQuery: (value: string) => void;
  onSubmitSearch: () => void;
  onToggleSection: (sectionId: string) => void;
  onToggleGroupedItem: (itemId: string) => void;
  onPressSupportCta: () => void;
  onPressBack: () => void;
};

type FaqSectionListSection = FaqSection & { data: FaqItem[] };

function keyExtractor(item: FaqItem) {
  return item?.id ?? '';
}

function getGroupedItemStyle(
  styles: ReturnType<typeof createStyles>,
  isLastItem: boolean
) {
  return isLastItem ? styles.groupedItemLast : styles.groupedItemWithDivider;
}

export const FaqView = memo(function FaqView({
  copy,
  sections,
  expandedSectionId,
  expandedGroupedItemId,
  onToggleSection,
  onToggleGroupedItem,
  onPressSupportCta,
  onPressBack,
}: FaqViewProps) {
  const theme = useTheme<AppRestyleTheme>();
  const styles = useMemo(() => createStyles(theme.colors), [theme.colors]);
  const sectionListSections = useMemo<FaqSectionListSection[]>(
    () =>
      sections.map((section) => {
        if (section.mode === 'grouped') {
          return { ...section, data: [] };
        }
        return { ...section, data: section.items ?? [] };
      }),
    [sections]
  );

  const renderFaqItem = useCallback(
    ({ item, section }: { item: FaqItem; section: FaqSectionListSection }) => {
      if (section.mode !== 'flat' || expandedSectionId !== section.id) {
        return null;
      }

      const isExpanded = expandedGroupedItemId === item.id;
      return (
        <View style={[styles.faqItem, styles.faqItemCard]} testID={`faq-item-${item.id}`}>
          <Pressable
            onPress={() => onToggleGroupedItem(item.id)}
            testID={`faq-toggle-${item.id}`}
            style={styles.faqPressable}
          >
            <View style={[styles.faqQuestionRow,]}>
              <Typography weight='medium' style={styles.faqQuestion}>
                {item.question}
              </Typography>
              <SymbolView
                name={{
                  ios: isExpanded ? 'chevron.up' : 'chevron.down',
                  android: isExpanded ? 'expand_less' : 'expand_more',
                  web: isExpanded ? 'expand_less' : 'expand_more'
                }}
                size={s(16)}
                tintColor={styles.faqChevronTint.color} />
            </View>
          </Pressable>
          {isExpanded ? (
            <View style={styles.faqAnswerWrap}>
              <Typography style={styles.faqAnswer} testID={`faq-answer-${item.id}`}>
                {item.answer}
              </Typography>
            </View>
          ) : null}
        </View>
      );
    },
    [expandedGroupedItemId, expandedSectionId, onToggleGroupedItem, styles]
  );

  const renderSectionHeader = useCallback(
    ({ section }: { section: FaqSectionListSection }) => {
      const isSectionActive = expandedSectionId === section.id;
      return (
        <View style={styles.sectionHeaderWrap}>
          <Pressable
            onPress={() => onToggleSection(section.id)}
            testID={`faq-section-toggle-${section.id}`}
            style={[styles.sectionHeaderCard, isSectionActive && styles.sectionHeaderCardActive]}
          >
            <View style={styles.sectionHeaderLead}>
              <Typography
                weight='semibold'
                style={[styles.sectionHeaderText, !isSectionActive && styles.sectionHeaderTextInactive]}
              >
                {section.title}
              </Typography>
            </View>
          </Pressable>
        </View>
      );
    },
    [expandedSectionId, onToggleSection, styles]
  );

  const renderSectionFooter = useCallback(
    ({ section }: { section: FaqSectionListSection }) => {
      if (section.mode !== 'grouped' || expandedSectionId !== section.id) {
        return null;
      }

      return (
        <View testID={`faq-group-${section.id}`} style={styles.sectionCardGroupedContainer}>
          {section.groupItems.map((item, index) => {
            const isExpanded = expandedGroupedItemId === item.id;
            const isLastItem = section.groupItems.length - 1 === index;

            return (
              <View
                style={[styles.faqItem, getGroupedItemStyle(styles, isLastItem)]}
                key={item.id}
                testID={`faq-group-item-${item.id}`}
              >
                <View>
                  <Pressable
                    onPress={() => onToggleGroupedItem(item.id)}
                    testID={`faq-group-toggle-${item.id}`}
                    style={styles.faqPressable}
                  >
                    <View style={[styles.faqQuestionRow]}>
                      <Typography weight='medium' style={styles.faqQuestion}>
                        {item.question}
                      </Typography>
                      <SymbolView
                        name={{
                          ios: isExpanded ? 'chevron.up' : 'chevron.down',
                          android: isExpanded ? 'expand_less' : 'expand_more',
                          web: isExpanded ? 'expand_less' : 'expand_more'
                        }}
                        size={s(16)}
                        tintColor={styles.faqChevronTint.color} />
                    </View>
                  </Pressable>
                  {isExpanded ? (
                    <View style={styles.faqAnswerWrap}>
                      <Typography style={styles.faqAnswer} testID={`faq-group-answer-${item.id}`}>
                        {item.answer}
                      </Typography>
                    </View>
                  ) : null}
                </View>
              </View>
            );
          })}
        </View>
      );
    },
    [expandedGroupedItemId, expandedSectionId, onToggleGroupedItem, styles]
  );

  return (
    <>
      <AppHeader
        backgroundColor={colorsConstants.mainColor.background}
        actionGlyphTint={colorsConstants.mainColor.text}
        title={copy.headerTitle} canGoBack onPressBack={onPressBack} />

      <SectionList
        testID='faq-section-list'
        sections={sectionListSections ?? []}
        keyExtractor={keyExtractor}
        bounces={false}
        showsVerticalScrollIndicator={false}
        stickySectionHeadersEnabled={false}
        contentContainerStyle={styles.listContent}
        renderItem={renderFaqItem}
        renderSectionHeader={renderSectionHeader}
        renderSectionFooter={renderSectionFooter}
        ListEmptyComponent={
          <FaqEmptyStateScreen copy={copy} styles={styles} />
        }
        ListHeaderComponent={
          <FaqHeaderScreen copy={copy} styles={styles} />
        }
        ListFooterComponent={
          <FaqFooterScreen copy={copy} onPressSupportCta={onPressSupportCta} styles={styles} />
        }
      />
    </>

  );
});
export const FaqEmptyStateScreen = ({ copy, styles }: { copy: FaqViewCopy, styles: ReturnType<typeof createStyles> }) => {
  return (
    <View style={styles.sectionHeaderWrap} testID='faq-empty-state'>
      <Typography variant='body' style={styles.heroSubtitle}>
        {copy.emptyStateText}
      </Typography>
    </View>
  )
}

export const FaqHeaderScreen = ({ copy, styles }: { copy: FaqViewCopy, styles: ReturnType<typeof createStyles> }) => {
  return (
    <View style={styles.listHeader}>
      <View style={styles.heroWrap}>
        <Typography variant='heading2' weight='semibold' style={styles.heroTitle}>
          {copy.heroTitle}
        </Typography>
        <Typography variant='body' style={styles.heroSubtitle}>
          {copy.heroSubtitle}
        </Typography>
      </View>
    </View>
  )
}
export const FaqFooterScreen = ({ copy, onPressSupportCta, styles }: { copy: FaqViewCopy, onPressSupportCta: () => void, styles: ReturnType<typeof createStyles> }) => {
  return (
    <View style={styles.listFooter}>
      <HelpViewBlock
        heading={copy.supportTitle}
        description={copy.supportDescription}
        supportCta={copy.supportCta}
        onPressSupport={onPressSupportCta}
      />
      <LegalFooter />
    </View>
  )
}