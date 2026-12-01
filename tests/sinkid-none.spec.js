import { AudioContext } from '../index.js';
import { assert } from 'chai';

describe(`Should work in github ubuntu-latest runner with { sinkId: { type: 'none' } }`, () => {
  // cf.
  it('should not throw', async () => {
    let audioContext;
    assert.doesNotThrow(() => {
      audioContext = new AudioContext({ sindId: { type: 'none' } });
    });
    await audioContext.close();
  });
})
