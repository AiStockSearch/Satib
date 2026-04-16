import { FAQ_SECTIONS } from '../../data';
import { filterFaqSections } from '../filterFaqSections';

describe('FAQ data contract', () => {
  it('keeps my-profile as grouped section with three groupItems', () => {
    const myProfileSection = FAQ_SECTIONS.find(
      (section) => section.id === 'my-profile',
    );

    expect(myProfileSection).toBeDefined();
    expect(myProfileSection?.mode).toBe('grouped');

    if (!myProfileSection || myProfileSection.mode !== 'grouped') {
      throw new Error('my-profile section is not grouped');
    }

    expect(myProfileSection.groupItems).toHaveLength(3);
  });
});

describe('filterFaqSections grouped behavior', () => {
  it('returns full grouped items when grouped title matches', () => {
    const result = filterFaqSections(FAQ_SECTIONS, 'профиль');
    const myProfileSection = result.find((section) => section.id === 'my-profile');

    expect(myProfileSection).toBeDefined();
    expect(myProfileSection?.mode).toBe('grouped');

    if (!myProfileSection || myProfileSection.mode !== 'grouped') {
      throw new Error('my-profile section is not grouped');
    }

    expect(myProfileSection.groupItems).toHaveLength(3);
  });

  it('filters grouped items by nested content', () => {
    const result = filterFaqSections(FAQ_SECTIONS, 'пароль для чата');
    const myProfileSection = result.find((section) => section.id === 'my-profile');

    expect(myProfileSection).toBeDefined();
    expect(myProfileSection?.mode).toBe('grouped');

    if (!myProfileSection || myProfileSection.mode !== 'grouped') {
      throw new Error('my-profile section is not grouped');
    }

    expect(myProfileSection.groupItems).toHaveLength(1);
    expect(myProfileSection.groupItems[0].id).toBe('my-chat-password');
  });
});
