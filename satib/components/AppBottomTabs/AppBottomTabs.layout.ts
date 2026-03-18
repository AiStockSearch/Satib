import { Dimensions } from 'react-native';

import { s } from '@/utils/scale';

const WIDTH = Dimensions.get('window').width;

export const CTA_LEFT = (WIDTH - s(44) - 40) / 2;
