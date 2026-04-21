import { filterSummaryResetGroups } from './filterSummaryResetGroups';

type AnyRecord = Record<string, unknown>;

function resetFilterValue(value: unknown): unknown {
  if (Array.isArray(value)) return [];
  if (typeof value === 'string') return '';
  return value;
}

export function removeFilterTagWithGroups<TState extends AnyRecord>(state: TState, tagId: string): TState {
  const nextState = { ...state };
  const fieldsToReset = filterSummaryResetGroups[tagId] ?? [tagId];

  fieldsToReset.forEach((field) => {
    if (!Object.prototype.hasOwnProperty.call(nextState, field)) return;
    nextState[field] = resetFilterValue(nextState[field]);
  });

  return nextState;
}
