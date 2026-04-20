
import { colors as colorConstants } from '@/constants/Colors';
import { ContactsWizardView } from './screen';
import { createContactsWizardStyles } from './styles';
import type { ContactsWizardProps } from './types';

export function ContactsWizard(props: ContactsWizardProps) {

  const styles = 
      createContactsWizardStyles({
        backgroundCanvas: colorConstants.mainColor.background,
      })

  return <ContactsWizardView {...props} styles={styles} />;
}

