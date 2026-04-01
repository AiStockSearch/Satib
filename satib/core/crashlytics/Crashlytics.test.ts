import { crashlytics } from './Crashlytics';

describe('crashlytics module', () => {
  it('exposes stable API in Jest', async () => {
    expect(crashlytics.isAvailable()).toBe(true);

    crashlytics.log('hello');
    crashlytics.recordError(new Error('boom'), { name: 'TestError', attributes: { scope: 'unit' } });
    await crashlytics.setUser({ id: 'user-1' });
    await crashlytics.setAttributes({ role: 'tester' });
    await crashlytics.setEnabled(true);
  });
});

