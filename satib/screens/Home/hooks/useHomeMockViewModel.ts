import { useLingui } from '@lingui/react';
import { useMemo } from 'react';

import type { HomeViewModel } from '../Home.types';
import { HomeSectionListMockBuilder } from './HomeSectionListMockBuilder';

const imgAccordionInteriorCloset = require('@/assets/images/home-mock/accordion-01-interior-closet.png');
const imgAccordionPhone = require('@/assets/images/home-mock/accordion-02-phone.png');
const imgAccordionKitchen = require('@/assets/images/home-mock/accordion-03-kitchen.png');
const imgAccordionLifestyle = require('@/assets/images/home-mock/accordion-04-lifestyle.png');
const imgAccordionDeskTech = require('@/assets/images/home-mock/accordion-05-desk-tech.png');

/** Базовые превью категорий: те же сцены, что и в карусели аккордеона. */
const imgRealEstate = imgAccordionInteriorCloset;
const imgTransport = imgAccordionPhone;
const imgBuilding = imgAccordionKitchen;
const imgRecommendation = imgAccordionDeskTech;

export function useHomeMockViewModel(): HomeViewModel {
  const { i18n } = useLingui();

  return useMemo<HomeViewModel>(() => {
    const builder = new HomeSectionListMockBuilder(
      (message) => i18n._(message),
      {
        realEstate: imgRealEstate,
        transport: imgTransport,
        building: imgBuilding,
        recommendation: imgRecommendation,
        accordionStrip: [
          imgAccordionInteriorCloset,
          imgAccordionPhone,
          imgAccordionKitchen,
          imgAccordionLifestyle,
          imgAccordionDeskTech,
        ],
      }
    );
    return builder.build();
  }, [i18n]);
}
