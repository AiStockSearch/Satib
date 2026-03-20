import React from 'react';

import type { ContactsHandlers, ContactsViewModel } from './Contacts.types';
import { ContactsContent } from './components/ContactsContent';

export type ContactsViewProps = {
  vm: ContactsViewModel;
} & ContactsHandlers;

export function ContactsView(props: ContactsViewProps) {
  return <ContactsContent {...props} />;
}

