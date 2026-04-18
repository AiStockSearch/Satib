import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import type { AppStackParamList } from '@/navigation/types';
import { APP_ROUTER } from '@/constants/ROUTER';

export const useNavigationLinks = () => {
  try {
    const navigation = useNavigation<NativeStackNavigationProp<AppStackParamList>>();

    const onPressPrivacyPolicy = () => {
      navigation.navigate(APP_ROUTER.Policy, { variant: 'privacy' });
    };
    const onPressUserAgreement = () => {
      navigation.navigate(APP_ROUTER.Policy, { variant: 'terms' });
    };
    const onPressPublicOffer = () => {
      navigation.navigate(APP_ROUTER.Policy, { variant: 'offer' });
    };
    return {
      onPressPrivacyPolicy,
      onPressUserAgreement,
      onPressPublicOffer,
    };
  } catch (error) {
    return {
      onPressPrivacyPolicy: () => { },
      onPressUserAgreement: () => { },
      onPressPublicOffer: () => { },
    };
  }
};
