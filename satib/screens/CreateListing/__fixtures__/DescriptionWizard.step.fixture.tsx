import React, { useState } from 'react';

import { DescriptionWizard } from '../components/DescriptionWizard';

export default {
  Empty: () => (
    <DescriptionWizard
      description=''
      minLen={40}
      maxLen={9000}
      onDescriptionChange={() => undefined}
      copy={{
        placeholder: 'Опишите подробности вашего объявления',
        minLengthHint: 'Введите не менее 40 символов',
        countText: (n) => `${n}/9000`,
      }}
    />
  ),
  WithText: () => {
    const [v, setV] = useState('Продаю почти новый велосипед. Есть чек, полный комплект. Самовывоз.');
    return (
      <DescriptionWizard
        description={v}
        minLen={40}
        maxLen={9000}
        onDescriptionChange={setV}
        copy={{
          placeholder: 'Опишите подробности вашего объявления',
          minLengthHint: 'Введите не менее 40 символов',
          countText: (n) => `${n}/9000`,
        }}
      />
    );
  },
};

