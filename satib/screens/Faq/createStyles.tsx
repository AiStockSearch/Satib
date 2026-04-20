import type { AppRestyleTheme } from '@/theme';
import { vs, s, ms } from '@/utils/scale';
import { StyleSheet } from 'react-native';
import { colors as colorsConstants } from '@/constants/Colors';

export function createStyles(colors: AppRestyleTheme['colors']) {
  return StyleSheet.create({
    root: {
      flex: 1,
      backgroundColor: colorsConstants.mainColor.background,
    },
    listContent: {
      paddingTop: vs(16),
      backgroundColor: colorsConstants.footerLink.background,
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
      color: colorsConstants.mainColor.text,
      fontSize: ms(24),
      lineHeight: vs(30),
      textAlign: 'center',
    },
    heroSubtitle: {
      color: colorsConstants.mainColor.text,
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
      backgroundColor: colorsConstants.mainColor.background,
      borderWidth: s(1),
      borderColor: colorsConstants.mainColor.background,
      paddingHorizontal: s(12),
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      gap: s(10),
    },
    sectionHeaderCardActive: {
      backgroundColor: colorsConstants.badge.backgroundColor,
      borderColor: colorsConstants.badge.backgroundColor,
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
      backgroundColor: colorsConstants.mainColor.background,
    },
    sectionHeaderIconCircleActive: {
      backgroundColor: colorsConstants.mainColor.background,
    },
    sectionHeaderText: {
      color: colorsConstants.mainColor.background,
      fontSize: ms(16),
      lineHeight: vs(18),
    },
    sectionHeaderTextInactive: {
      color: colorsConstants.mainColor.text,
    },
    sectionHeaderTextActive: {
      color: colorsConstants.mainColor.text,
    },
    sectionChevron: {
      color: colorsConstants.mainColor.text,
    },
    sectionChevronActive: {
      color: colorsConstants.mainColor.text,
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
      backgroundColor: colorsConstants.mainColor.background,
      marginHorizontal: s(20),
      borderRadius: s(10),
      borderColor: colorsConstants.mainColor.background,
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
      color: colorsConstants.mainColor.text,
      lineHeight: vs(18),
      flex: 1,
      fontSize: ms(16),
    },
    faqAnswer: {
      color: colorsConstants.footerLink.text,
      fontSize: ms(14),
      lineHeight: vs(16),
    },
    faqAnswerWrap: {
      paddingTop: vs(8),
    },
    faqQuestionChevron: {
      color: colorsConstants.mainColor.text,
      fontSize: ms(16),
      lineHeight: vs(16),
    },
    groupedItemWithDivider: {
      borderBottomWidth: s(1),
      borderBottomColor: colorsConstants.footerLink.background,
      paddingBottom: vs(18),
    },
    groupedItemLast: {
      borderBottomWidth: 0,
      paddingBottom: vs(6),
      backgroundColor: colorsConstants.mainColor.background,
    },
    faqChevronTint: {
      color: colorsConstants.mainColor.text,
    },
    sectionCardGroupedContainer: {
      backgroundColor: colorsConstants.footerLink.background,
      margin: s(4),
      marginHorizontal: s(20),
      borderRadius: s(10),
      borderWidth: s(1),
      borderColor: colorsConstants.footerLink.text,
    },
    listFooter: {
      marginTop: vs(10),
      gap: vs(24),
    },
  });
}
