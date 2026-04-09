/**
 * Чистые функции обхода дерева категорий (API DTO → `ListingWizardCategoryNode`, префиксы пути,
 * проверка листа). Используются в шаге 0 мастера, модалке выбора категории и фильтрах.
 */
import type { CategoryTreeNodeDto } from '@/api/categories';

import type { ListingWizardCategorySegment } from '../../model/listingWizardState';

import type { CategoryNodeWithPath, ListingWizardCategoryNode } from './types';

export function mapCategoryTreeDtoToWizardNode(dto: CategoryTreeNodeDto): ListingWizardCategoryNode {
  const children = Array.isArray(dto.children) ? dto.children.map(mapCategoryTreeDtoToWizardNode) : [];
  return {
    id: typeof dto.id === 'string' ? dto.id : '',
    title: typeof dto.title === 'string' ? dto.title : '',
    children,
  };
}

export function getChildNodes(node: ListingWizardCategoryNode): ListingWizardCategoryNode[] {
  return node.children;
}

export function nodeIsLeaf(node: ListingWizardCategoryNode): boolean {
  return node.children.length === 0;
}

/**
 * Список прямых потомков после выбранного префикса пути от корня API-дерева.
 * Префикс пустой → дети корня (первый экран выбора, без «синтетического» root как строки).
 */
export function getCategoryOptionsForPrefix(
  root: ListingWizardCategoryNode,
  prefix: ListingWizardCategorySegment[],
): ListingWizardCategoryNode[] {
  if (prefix.length === 0) {
    return root.children;
  }
  const node = walkToNodeByPrefix(root, prefix);
  return node ? node.children : [];
}

/**
 * Узел по префиксу пути от корня. Пустой префикс → корень дерева.
 */
export function walkToNodeByPrefix(
  root: ListingWizardCategoryNode,
  prefix: ListingWizardCategorySegment[],
): ListingWizardCategoryNode | null {
  if (prefix.length === 0) {
    return root;
  }
  let current = root;
  for (const seg of prefix) {
    const next = current.children.find((c) => c.id === seg.id);
    if (!next) {
      return null;
    }
    current = next;
  }
  return current;
}

/**
 * Все узлы поддерева: при пустом якоре — обход с детей корня (без синтетического root как строки);
 * иначе — узел по `anchorPrefix` и все его потомки (якорь включён).
 */
export function collectNodesInSubtree(
  root: ListingWizardCategoryNode,
  anchorPrefix: ListingWizardCategorySegment[],
): CategoryNodeWithPath[] {
  const out: CategoryNodeWithPath[] = [];
  if (anchorPrefix.length === 0) {
    for (const child of root.children) {
      const seg: ListingWizardCategorySegment = { id: child.id, title: child.title };
      collectNodesDfs(child, [seg], out);
    }
    return out;
  }
  const anchor = walkToNodeByPrefix(root, anchorPrefix);
  if (!anchor) {
    return [];
  }
  collectNodesDfs(anchor, anchorPrefix, out);
  return out;
}

function collectNodesDfs(
  node: ListingWizardCategoryNode,
  pathToNode: ListingWizardCategorySegment[],
  out: CategoryNodeWithPath[],
) {
  out.push({ node, path: pathToNode });
  for (const child of node.children) {
    const seg: ListingWizardCategorySegment = { id: child.id, title: child.title };
    collectNodesDfs(child, [...pathToNode, seg], out);
  }
}

/** Проверка, что путь существует в дереве и последний сегмент — лист. */
export function categoryPathEndsAtLeaf(root: ListingWizardCategoryNode, path: ListingWizardCategorySegment[]): boolean {
  if (path.length < 1) {
    return false;
  }
  const last = walkToNodeByPrefix(root, path);
  return last != null && nodeIsLeaf(last);
}

/**
 * Находит путь от детей корня API к узлу с заданным `id` (лист или нет).
 * Нужен для гидратации категории из `categoryId` без полного пути в DTO.
 */
export function findPathToCategoryId(
  root: ListingWizardCategoryNode,
  targetId: string,
): ListingWizardCategorySegment[] | null {
  const tid = String(targetId ?? '').trim();
  if (!tid) return null;

  function walk(node: ListingWizardCategoryNode, path: ListingWizardCategorySegment[]): ListingWizardCategorySegment[] | null {
    if (node.id === tid) {
      return path;
    }
    for (const child of node.children) {
      const seg: ListingWizardCategorySegment = { id: child.id, title: child.title };
      const next = walk(child, [...path, seg]);
      if (next) return next;
    }
    return null;
  }

  for (const child of root.children) {
    const seg: ListingWizardCategorySegment = { id: child.id, title: child.title };
    const found = walk(child, [seg]);
    if (found) return found;
  }
  return null;
}

function normCategoryTitle(s: string): string {
  return s.trim().toLowerCase().replace(/\s+/g, ' ');
}

/**
 * Цепочка id подряд от детей корня вниз (как в `category_ids` с бэка).
 */
export function pathSegmentsFromCategoryIds(
  root: ListingWizardCategoryNode,
  ids: string[],
): ListingWizardCategorySegment[] | null {
  const cleaned = ids.map((id) => String(id ?? '').trim()).filter(Boolean);
  if (cleaned.length === 0) return null;
  const out: ListingWizardCategorySegment[] = [];
  let current: ListingWizardCategoryNode = root;
  for (const id of cleaned) {
    const next = current.children.find((c) => c.id === id);
    if (!next) return null;
    out.push({ id: next.id, title: next.title });
    current = next;
  }
  return out.length > 0 ? out : null;
}

/**
 * Подбор пути по заголовкам уровней («Работа / Вакансии / …»), если по одному id приходит только родитель.
 */
export function findPathByTitleTrail(
  root: ListingWizardCategoryNode,
  titleSegments: string[],
): ListingWizardCategorySegment[] | null {
  const wanted = titleSegments.map(normCategoryTitle).filter(Boolean);
  if (wanted.length === 0) return null;

  const out: ListingWizardCategorySegment[] = [];
  let current: ListingWizardCategoryNode = root;

  for (const w of wanted) {
    const exact = current.children.find((c) => normCategoryTitle(c.title) === w);
    const fuzzy =
      exact ??
      current.children.find(
        (c) =>
          normCategoryTitle(c.title).includes(w) ||
          w.includes(normCategoryTitle(c.title)),
      );
    if (!fuzzy) return null;
    out.push({ id: fuzzy.id, title: fuzzy.title });
    current = fuzzy;
  }
  return out.length > 0 ? out : null;
}

/** Разбор строки категории из API в сегменты для {@link findPathByTitleTrail}. */
export function splitCategoryBreadcrumbLabel(raw: string): string[] {
  const s = raw.trim();
  if (!s) return [];
  return s
    .split(/\s*(?:\/|›|>|\||\u2014|\u2013)\s*|\s+·\s+|\s+—\s+/)
    .map((x) => x.trim())
    .filter(Boolean);
}

