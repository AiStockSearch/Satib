# Template: Family Invite Flow (Manage Members)

> Шаблон для быстрого проектирования/рефакторинга flow приглашений в семье (экраны/компоненты в духе `ManageMembers`).

## 1. Архитектура и файлы

- **Экран управления участниками / приглашениями**
  - `screen/[feature]/[Name].connected.tsx`
  - `screen/[feature]/[Name].screen.tsx`
  - `screen/[feature]/components/InviteChannelModal.tsx`
  - `screen/[feature]/components/PendingInvitationActionsSheet.tsx`
  - `components/members/PendingInvitationCard.tsx` (если нужен переиспользуемый виджет)

- **API и типы**
  - `store/api/[feature]ApiSlice.ts`:
    - `getFamilyMembers` или аналогичный query с полем `invitations: FamilyInvitationDto[]`
    - `createInvitation`
    - `resendInvitation`
    - `cancelInvitation`

- **Хранение ссылок**
  - `utils/storage.ts`:
    - `STORAGE_KEYS.INVITE_LINKS = '@carelink/invite_links'`
    - методы: `getInviteLinks()`, `setInviteLink(id, link)`, `removeInviteLink(id)`

## 2. Connected-слой: состояние и источники данных

```ts
// Псевдокод Connected-слоя
const { data } = useGetFamilyMembersQuery();
const [createInvitation] = useCreateInvitationMutation();
const [cancelInvitation] = useCancelInvitationMutation();
const [resendInvitation, { isLoading: isRegenerating }] = useResendInvitationMutation();

const [localPendingInvites, setLocalPendingInvites] = useState<PendingInvitation[]>([]);
const [invitedLinksById, setInvitedLinksById] = useState<Record<string, string>>({});
const [actionsPendingInvitation, setActionsPendingInvitation] = useState<PendingInvitation | null>(null);

useEffect(() => {
  getInviteLinks().then(setInvitedLinksById);
}, []);

const pendingInvites = useMemo(() => {
  const fromApi =
    data?.invitations.map((inv) => ({
      id: inv.id,
      name: inv.name,
      subtitle: inv.email ?? (inv.createdAt ? `Sent ${inv.createdAt}` : ''),
      inviteLink: invitedLinksById[inv.id] ?? inv.inviteLink ?? null,
      // avatarUri / initials при необходимости
    })) ?? [];
  const apiIds = new Set(fromApi.map((i) => i.id));
  const localOnly = localPendingInvites.filter((l) => !apiIds.has(l.id));
  return [...fromApi, ...localOnly];
}, [data?.invitations, localPendingInvites, invitedLinksById]);
```

## 3. Создание приглашения (InviteChannelModal)

### Типы

```ts
type InviteCircle = 'nuclear' | 'extended' | 'social';

type InviteDetails = {
  circle: InviteCircle;        // обязательный выбор круга
  firstName?: string;
  lastName?: string;
  middleName?: string;
  email?: string;
  note?: string;
};
```

### Обработчик в Connected

```ts
const handleSubmitInviteDetails = async (details: InviteDetails) => {
  const displayName =
    [details.firstName, details.lastName].filter(Boolean).join(' ') ||
    details.email ||
    'Pending invite';

  if (!data) {
    // offline / мок: синтетический id + локальный токен
    const token = Math.random().toString(36).slice(2, 10);
    const link = `carelink://invite?token=${token}`;
    const syntheticId = `local-${Date.now()}-${token}`;

    setInviteLink(link); // state для QR/каналов
    persistInviteLink(syntheticId, link).catch(() => {});
    setInvitedLinksById((prev) => ({ ...prev, [syntheticId]: link }));

    setLocalPendingInvites((prev) => [
      ...prev,
      {
        id: syntheticId,
        name: displayName,
        subtitle: details.email ?? '',
        inviteLink: link,
      },
    ]);
    return;
  }

  try {
    const result = await createInvitation({
      familyId: data.familyId,
      role: details.circle,
      firstName: details.firstName,
      lastName: details.lastName,
      middleName: details.middleName,
      email: details.email,
      note: details.note,
    }).unwrap();

    setInviteLink(result.inviteLink);

    const finalName = result.name ?? displayName;
    const newInvite: PendingInvitation = {
      id: result.invitationId,
      name: finalName,
      subtitle: result.email ?? details.email ?? '',
      inviteLink: result.inviteLink,
    };

    if (result.inviteLink) {
      persistInviteLink(result.invitationId, result.inviteLink).catch(() => {});
      setInvitedLinksById((prev) => ({ ...prev, [result.invitationId]: result.inviteLink! }));
    }

    setLocalPendingInvites((prev) => [...prev, newInvite]);

    dispatch(
      familyMembersApiSlice.util.updateQueryData('getFamilyMembers', undefined, (draft) => {
        if (!draft) return;
        draft.invitations.push({
          id: result.invitationId,
          name: finalName,
          email: result.email ?? details.email ?? null,
          createdAt: result.createdAt ?? new Date().toISOString(),
          inviteLink: result.inviteLink ?? null,
        });
      }),
    );
  } catch (e) {
    // дружелюбный Alert через Lingui
  }
};
```

## 4. PendingInvitationCard + Actions Sheet

- Карточка приглашения должна:
  - показывать `name` и `subtitle`;
  - при наличии `inviteLink` — строку с обрезкой и иконкой копирования;
  - вместо отдельной кнопки Cancel иметь overflow-иконку (три точки), которая вызывает `onOptions(invitation)`.

- `PendingInvitationActionsSheet` (bottom sheet) содержит:
  - действие **«Регенерировать токен»** → `resendInvitation` + обновление `inviteLink` в AsyncStorage/`invitedLinksById`;
  - действие **«Отменить приглашение»** → `cancelInvitation` + удаление ссылки из AsyncStorage/`invitedLinksById` (для `local-*` достаточно удалить из локального списка и карты ссылок);
  - кнопку **«Закрыть»**.

## 5. Экран (Screen) и SectionList

- В `.screen.tsx`:
  - использовать `SectionList` с двумя секциями: активные участники и pending-инвайты;
  - для pending-секций пробрасывать:
    - `onPendingPress` (например, открыть почтовый клиент по email в subtitle);
    - `onPendingOptions` → открывает `PendingInvitationActionsSheet`.

```tsx
<PendingInvitationCard
  invitation={item as PendingInvitation}
  cancelLabel={cancelLabel}
  onCancel={onPendingOptions ? undefined : onCancelInvitation}
  onOptions={onPendingOptions}
  onPress={onPendingPress}
/>
```

## 6. Checklist перед финалом

- [ ] Есть Triple Split: `index` + Connected + Screen.
- [ ] `InviteChannelModal` требует обязательный выбор круга (circle) и блокирует сабмит без него.
- [ ] Новый инвайт появляется в списке pending сразу после создания (без ожидания refetch).
- [ ] `inviteLink` отображается на карточке и копируется при нажатии.
- [ ] Actions по приглашению собраны в bottom sheet, а не через Alert или набор кнопок на карточке.
- [ ] `INVITE_LINKS` используется для персистентного хранения токенов приглашений.

