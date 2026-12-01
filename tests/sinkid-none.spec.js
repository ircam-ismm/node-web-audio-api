import { AudioContext } from '../index.js';
import { assert } from 'chai';
import { delay } from '@ircam/sc-utils';

describe(`Should work in github ubuntu-latest runner with { sinkId: { type: 'none' } }`, () => {
  // cf.
  it('should not throw', async () => {
    let audioContext;
    assert.doesNotThrow(() => {
      audioContext = new AudioContext({ sinkId: { type: 'none' } });
    });

    const src = audioContext.createOscillator();
    src.connect(audioContext.destination);
    src.start();

    await delay(100);
    await audioContext.close();
  });
})
