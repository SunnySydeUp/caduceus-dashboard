import { describe, expect, test } from 'vitest';
import { headerControls } from '../src/modules/chat/talk-header.ts';
import { sessionsLayout } from '../src/modules/chat/talk-sessions.ts';

// The sessions list takes 320 px and the rail about 100: below 900 px what is left for the conversation is narrower than a phone (an unfolded foldable is about 750 px wide).
describe('where the sessions list goes', () => {
  test('is a sheet on a phone, a drawer on a foldable or a small tablet, and a column once the conversation keeps its room beside it', () => {
    expect([320, 599].map(sessionsLayout)).toEqual(['sheet', 'sheet']);
    expect([600, 756, 820, 899].map(sessionsLayout)).toEqual(['drawer', 'drawer', 'drawer', 'drawer']);
    expect([900, 1199, 1440].map(sessionsLayout)).toEqual(['column', 'column', 'column']);
  });

  test('the header has a Sessions button wherever the list is not a column, beside New chat when there is room for both', () => {
    expect(headerControls({ compact: false, listed: false, titled: true, viewable: true })).toEqual(['sessions', 'new', 'details', 'view', 'more']);
    expect(headerControls({ compact: false, listed: false, titled: false, viewable: true })).toEqual(['sessions', 'details', 'view']);
    expect(headerControls({ compact: false, listed: true, titled: true, viewable: true })).toEqual(['new', 'details', 'view', 'more']);
  });
});
