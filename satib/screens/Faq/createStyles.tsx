import type { AppRestyleTheme } from '@/theme';
import { vs, s, ms } from '@/utils/scale';
import { StyleSheet } from 'react-native';

export function createStyles(colors: AppRestyleTheme['colors']) {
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
      marginVertical: vs(32),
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
      backgroundColor: '#F4F4F4',
      borderWidth: s(1),
      borderColor: colors.borderSubtle,
      paddingHorizontal: s(12),
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      gap: s(10),
    },
    sectionHeaderCardActive: {
      backgroundColor: '#6EC684',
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
      backgroundColor: '#ffffff',
      marginHorizontal: s(20),
      borderRadius: s(10),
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
      backgroundColor: '#ffffff',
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
