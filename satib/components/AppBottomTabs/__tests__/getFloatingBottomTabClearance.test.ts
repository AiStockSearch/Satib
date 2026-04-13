import { getFloatingBottomTabClearance } from '@/components/AppBottomTabs/metrics';
import { vs } from '@/utils/scale';

describe('getFloatingBottomTabClearance', () => {
  it('uses max(safeAreaBottom, vs(10)) plus CTA reach and gap', () => {
    const safe0 = getFloatingBottomTabClearance(0);
    expect(safe0).toBe(Math.max(0, vs(10)) + vs(20) + vs(44) + vs(10));

    const safe34 = getFloatingBottomTabClearance(34);
    expect(safe34).toBe(34 + vs(20) + vs(44) + vs(10));
  });
});
