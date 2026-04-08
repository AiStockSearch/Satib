import type { ListingWizardCategoryNode, ListingWizardCategorySegment, ListingWizardDraft } from '@/features/listing-wizard';
import {
  findPathByTitleTrail,
  findPathToCategoryId,
  pathSegmentsFromCategoryIds,
  splitCategoryBreadcrumbLabel,
} from '@/features/listing-wizard';

function scorePath(path: ListingWizardCategorySegment[], source: 'trail' | 'id' | 'title'): number {
  const src = source === 'trail' ? 3 : source === 'id' ? 2 : 1;
  return path.length * 10 + src;
}

/**
 * Восстанавливает путь категории при редактировании: цепочка id с бэка, поиск по id листа,
 * либо по строке-хлебным крошкам, если в ответе только родительский `category_id`.
 */
export function resolveRepublishCategoryPath(
  root: ListingWizardCategoryNode,
  draft: ListingWizardDraft,
): ListingWizardCategorySegment[] | null {
  const candidates: { path: ListingWizardCategorySegment[]; source: 'trail' | 'id' | 'title' }[] = [];

  if (draft.categoryIdTrail && draft.categoryIdTrail.length > 0) {
    const p = pathSegmentsFromCategoryIds(root, draft.categoryIdTrail);
    if (p && p.length > 0) candidates.push({ path: p, source: 'trail' });
  }

  const tid = typeof draft.categoryId === 'string' ? draft.categoryId.trim() : '';
  if (tid) {
    const p = findPathToCategoryId(root, tid);
    if (p && p.length > 0) candidates.push({ path: p, source: 'id' });
  }

  const hint = draft.categoryBreadcrumbLabel?.trim();
  if (hint) {
    const segments = splitCategoryBreadcrumbLabel(hint);
    if (segments.length >= 2) {
      const p = findPathByTitleTrail(root, segments);
      if (p && p.length > 0) candidates.push({ path: p, source: 'title' });
    }
  }

  if (candidates.length === 0) return null;

  let best = candidates[0]!;
  let bestScore = scorePath(best.path, best.source);
  for (let i = 1; i < candidates.length; i++) {
    const c = candidates[i]!;
    const s = scorePath(c.path, c.source);
    if (s > bestScore) {
      best = c;
      bestScore = s;
    }
  }
  return best.path;
}
