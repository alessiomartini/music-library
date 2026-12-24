import { expect, it } from 'vitest';
import { originalTitles } from './originalTitles';
import { songs } from './index';

it('every original title belongs to a song and differs from its title', () => {
  for (const [slug, title] of Object.entries(originalTitles)) {
    const song = songs.find((s) => s.slug === slug);
    expect(song?.originalTitle, slug).toBe(title);
    expect(song?.title, slug).not.toBe(title);
  }
});
