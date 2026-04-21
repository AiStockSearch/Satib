import React, { useState } from 'react';

import { DescriptionWizard } from '../components/DescriptionWizard';

export default {
  Empty: () => (
    <DescriptionWizard
      description=''
      minLen={5}
      maxLen={2000}
      onDescriptionChange={() => undefined}
      copy={{
        placeholder: 'Опишите подробности вашего объявления',
        minLengthHint: 'Введите не менее 5 символов',
        countText: (n) => `${n}/2000`,
      }}
    />
  ),
  WithText: () => {
    const [v, setV] = useState('Продаю почти новый велосипед. Есть чек, полный комплект. Самовывоз.');
    return (
      <DescriptionWizard
        description={v}
        minLen={5}
        maxLen={2000}
        onDescriptionChange={setV}
        copy={{
          placeholder: 'Опишите подробности вашего объявления',
          minLengthHint: 'Введите не менее 5 символов',
          countText: (n) => `${n}/2000`,
        }}
      />
    );
  },
};

