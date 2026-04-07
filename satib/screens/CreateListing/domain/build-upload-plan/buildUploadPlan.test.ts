import type { LocalMediaItem } from '@/features/listing-wizard';

import { buildUploadPlan } from './buildUploadPlan';

function item(id: string, localUri: string, kind: 'photo' | 'video'): LocalMediaItem {
  return { id, localUri, kind };
}

describe('buildUploadPlan', () => {
  it('returns all items as uploadable when uri schemes are supported', () => {
    const items = [item('p1', 'file://p1.jpg', 'photo'), item('v1', 'file://v1.mp4', 'video')];
    const res = buildUploadPlan(items);
    expect(res.uploadableItems).toEqual(items);
    expect(res.failedById).toEqual({});
  });

  it('filters out unsupported schemes and marks them as failed', () => {
    const items = [
      item('ph://abc', 'ph://abc', 'photo'),
      item('content://xyz', 'content://xyz', 'video'),
      item('p1', 'file://p1.jpg', 'photo'),
    ];
    const res = buildUploadPlan(items);
    expect(res.uploadableItems).toEqual([items[2]]);
    expect(res.failedById).toEqual({
      'ph://abc': 'unsupported_uri_scheme',
      'content://xyz': 'unsupported_uri_scheme',
    });
  });
});

