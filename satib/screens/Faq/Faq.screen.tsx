import { AppTextField } from '@/components/Molecules/AppTextField';
import { CtaButton } from '@/components/Molecules/CtaButton';
import { LegalFooter } from '@/components/Organisms/LegalFooter';
import { Typography } from '@/components/Typography';
import { HelpViewBlock } from '@/screens/Help/HelpViewBlock';
import type { AppRestyleTheme } from '@/theme';
import { ms, s, vs } from '@/utils/scale';
import { AppHeader } from '@/wrapper/AppHeader';
import { useTheme } from '@shopify/restyle';
import { memo, useCallback, useMemo } from 'react';
import { Pressable, SectionList, StyleSheet, View } from 'react-native';
import type { FaqItem, FaqSection } from './types';
import { SymbolView } from 'expo-symbols';
/* eslint-disable lingui/no-unlocalized-strings */

type FaqViewCopy = {
  headerTitle: string;
  heroTitle: string;
  heroSubtitle: string;
  emptyStateText: string;
  searchPlaceholder: string;
  searchSubmitLabel: string;
  supportTitle: string;
  supportDescription: string;
};

function createStyles(colors: AppRestyleTheme['colors']) {
  return StyleSheet.create({
    root: {
      flex: 1,
      backgroundColor: '#FFFFFF',
    },
    listContent: {
      paddingTop: vs(16),
    },
    listHeader: {
      paddingHorizontal: s(16),
      gap: vs(14),
      marginBottom: vs(6),
    },
    heroWrap: {
      gap: vs(6),
      alignItems: 'center',
    },
    heroTitle: {
      color: colors.foregroundRegular,
      fontSize: ms(24),
      lineHeight: vs(30),
      textAlign: 'center',
    },
    heroSubtitle: {
      color: colors.foregroundSubdued,
      lineHeight: vs(18),
      textAlign: 'center',
    },
    searchWrap: {
      gap: vs(10),
      marginTop: vs(2),
    },
    sectionHeaderWrap: {
      paddingHorizontal: s(16),
      paddingTop: vs(8),
      paddingBottom: vs(6),
    },
    sectionHeaderCard: {
      minHeight: vs(42),
      borderRadius: s(10),
      backgroundColor:'#F4F4F4',
      borderWidth: s(1),
      borderColor: colors.borderSubtle,
      paddingHorizontal: s(12),
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      gap: s(10),
    },
    sectionHeaderCardActive: {
      backgroundColor:  '#6EC684',
      borderColor: '#6EC684',
    },
    sectionHeaderLead: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: s(8),
      flex: 1,
    },
    sectionHeaderIconCircle: {
      width: s(18),
      height: s(18),
      borderRadius: s(9),
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: colors.figmaBasePrimary,
    },
    sectionHeaderIconCircleActive: {
      backgroundColor: colors.backgroundRegular,
    },
    sectionHeaderText: {
      color: '#FFFFFF',
      fontSize: ms(16),
      lineHeight: vs(18),
    },
    sectionHeaderTextInactive: {
      color: '#242424',
    },
    sectionHeaderTextActive: {
      color: colors.backgroundRegular,
    },
    sectionChevron: {
      color: colors.foregroundSubdued,
    },
    sectionChevronActive: {
      color: colors.backgroundRegular,
    },
    faqItem: {
      marginHorizontal: s(6),
      marginBottom: vs(8),
      paddingHorizontal: s(10),
      paddingVertical: vs(10),
      gap: vs(6),
      flex: 1,
    },
    faqItemCard: {
      borderWidth: s(1),
      marginHorizontal: s(20),
      borderRadius: s(10),
      backgroundColor: colors.backgroundRegular,
      borderColor: colors.borderSubtle,
    },
    faqQuestionRow: {
      minHeight: vs(26),
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      gap: s(10),
      flex: 1,
    },
    faqPressable: {
      flex: 1,
    },
    faqQuestion: {
      color: colors.foregroundRegular,
      lineHeight: vs(18),
      flex: 1,
      fontSize: ms(16),
    },
    faqAnswer: {
      color: colors.foregroundSubdued,
      fontSize: ms(14),
      lineHeight: vs(16),
    },
    faqAnswerWrap: {
      paddingTop: vs(8),
    },
    faqQuestionChevron: {
      color: colors.foregroundSubdued,
      fontSize: ms(16),
      lineHeight: vs(16),
    },
    groupedItemWithDivider: {
      borderBottomWidth: s(1),
      borderBottomColor: colors.borderSubtle,
      paddingBottom: vs(18),
    },
    groupedItemLast: {
      borderBottomWidth: 0,
      paddingBottom: vs(16),
    },
    faqChevronTint: {
      color: colors.foregroundSubdued,
    },
    sectionCardGroupedContainer: {
      backgroundColor: colors.backgroundRegular,
      margin: s(4),
      marginHorizontal: s(20),
      borderRadius: s(10),
      borderWidth: s(1),
      borderColor: colors.borderSubtle,
    },
    listFooter: {
      marginTop: vs(10),
      gap: vs(24),
    },
  });
}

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
  searchQuery,
  sections,
  expandedSectionId,
  expandedGroupedItemId,
  onChangeSearchQuery,
  onSubmitSearch,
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
    <View style={styles.root}>
      <AppHeader variant='light' title={copy.headerTitle} canGoBack onPressBack={onPressBack} />

      <SectionList
        testID='faq-section-list'
        sections={sectionListSections ?? []}
        keyExtractor={keyExtractor}
        stickySectionHeadersEnabled={false}
        contentContainerStyle={styles.listContent}
        renderItem={renderFaqItem}
        renderSectionHeader={renderSectionHeader}
        renderSectionFooter={renderSectionFooter}
        ListEmptyComponent={
          <View style={styles.sectionHeaderWrap} testID='faq-empty-state'>
            <Typography variant='body' style={styles.heroSubtitle}>
              {copy.emptyStateText}
            </Typography>
          </View>
        }
        ListHeaderComponent={
          <View style={styles.listHeader}>
            <View style={styles.heroWrap}>
              <Typography variant='heading2' weight='semibold' style={styles.heroTitle}>
                {copy.heroTitle}
              </Typography>
              <Typography variant='body' style={styles.heroSubtitle}>
                {copy.heroSubtitle}
              </Typography>
            </View>

            <View style={styles.searchWrap}>
              <AppTextField
                testID='faq-search-input'
                value={searchQuery}
                onChangeText={onChangeSearchQuery}
                placeholder={copy.searchPlaceholder}
                onSubmitEditing={onSubmitSearch}
                inputProps={{ returnKeyType: 'search' }}
              />
              <CtaButton
                testID='faq-search-submit'
                label={copy.searchSubmitLabel}
                onPress={onSubmitSearch}
                variant='neutralSolid'
              />
            </View>
          </View>
        }
        ListFooterComponent={
          <View style={styles.listFooter}>
            <HelpViewBlock
              heading={copy.supportTitle}
              description={copy.supportDescription}
              supportCta={copy.supportTitle}
              onPressSupport={onPressSupportCta}
            />
            <LegalFooter />
          </View>
        }
      />
    </View>
  );
});
