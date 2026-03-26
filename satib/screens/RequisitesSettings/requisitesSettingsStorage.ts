import { createSyncStorage } from '@/core/storage/SyncStorage';
import type { RequisitesFormVm } from '@/api/users';

const storage = createSyncStorage({ id: 'requisitesSettings' });

const DRAFT_KEY_V1 = '@satib/requisitesSettings/draft';
const DRAFT_KEY_V2 = '@satib/requisitesSettings/draft.v2';
const LAST_SAVED_KEY = '@satib/requisitesSettings/lastSaved';

export function loadRequisitesSettingsDraft(): RequisitesFormVm | null {
  return storage.getJson<RequisitesFormVm>(DRAFT_KEY_V2) ?? storage.getJson<RequisitesFormVm>(DRAFT_KEY_V1);
}

export function saveRequisitesSettingsDraft(value: RequisitesFormVm): void {
  scheduleSaveRequisitesSettingsDraft(value);
}

export function clearRequisitesSettingsDraft(): void {
  flushRequisitesSettingsDraft();
  storage.removeItem(DRAFT_KEY_V1);
  storage.removeItem(DRAFT_KEY_V2);
}

export function loadRequisitesSettingsLastSaved(): RequisitesFormVm | null {
  return storage.getJson<RequisitesFormVm>(LAST_SAVED_KEY);
}

export function saveRequisitesSettingsLastSaved(value: RequisitesFormVm): void {
  storage.setJson(LAST_SAVED_KEY, value);
}

const DRAFT_DEBOUNCE_MS = 300;
let pendingDraft: RequisitesFormVm | null = null;
let pendingTimer: ReturnType<typeof setTimeout> | null = null;

export function scheduleSaveRequisitesSettingsDraft(value: RequisitesFormVm): void {
  pendingDraft = value;
  if (pendingTimer) clearTimeout(pendingTimer);
  pendingTimer = setTimeout(() => {
    flushRequisitesSettingsDraft();
  }, DRAFT_DEBOUNCE_MS);
}

export function flushRequisitesSettingsDraft(): void {
  if (pendingTimer) {
    clearTimeout(pendingTimer);
    pendingTimer = null;
  }
  if (!pendingDraft) return;
  const toSave = pendingDraft;
  pendingDraft = null;
  storage.setJson(DRAFT_KEY_V2, toSave);
}

