import { createMediaPublishPolicy } from '@/screens/CreateListing/domain/policies';

describe('MediaPublishPolicy', () => {
  it('returns shouldUploadMedia=true when photo list contains local media id', () => {
    const policy = createMediaPublishPolicy();

    const result = policy.resolveUploadNeed({
      draft: {
        photoIds: ['local-1'],
        mediaById: {
          'local-1': { id: 'local-1' },
        },
      },
    });

    expect(result.shouldUploadMedia).toBe(true);
  });

  it('returns shouldUploadMedia=false when media is already uploaded', () => {
    const policy = createMediaPublishPolicy();

    const result = policy.resolveUploadNeed({
      draft: {
        photoIds: ['remote-1', 'remote-2'],
        mediaById: {
          'remote-1': { id: 'remote-1', remoteUrl: 'https://cdn/img1.jpg', uploadState: 'done' },
          'remote-2': { id: 'remote-2', remoteUrl: 'https://cdn/img2.jpg', uploadState: 'success' },
        },
      },
    });

    expect(result.shouldUploadMedia).toBe(false);
  });
});
