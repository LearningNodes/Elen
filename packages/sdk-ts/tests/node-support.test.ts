import { describe, expect, it } from 'vitest';
import { unsupportedNodeMessage } from '../src/node-support';

const MESSAGE_PREFIX = 'Elen needs Node.js 22.14 or newer. You are running ';
const MESSAGE_SUFFIX = '. Install a current Node.js release from https://nodejs.org and start Elen again.';

describe('unsupportedNodeMessage', () => {
  it('returns null for Node-API 10', () => {
    expect(unsupportedNodeMessage('10', 'v22.14.0')).toBeNull();
  });

  it('returns null for Node-API 11', () => {
    expect(unsupportedNodeMessage('11', 'v26.15.1')).toBeNull();
  });

  it('returns the exact message for Node-API 9', () => {
    expect(unsupportedNodeMessage('9', 'v20.20.2')).toBe(
      `${MESSAGE_PREFIX}v20.20.2${MESSAGE_SUFFIX}`
    );
    expect(unsupportedNodeMessage('9', 'v20.20.2')).toContain('v20.20.2');
  });

  it('returns a message for an empty napi version', () => {
    expect(unsupportedNodeMessage('', 'v20.0.0')).toBe(
      `${MESSAGE_PREFIX}v20.0.0${MESSAGE_SUFFIX}`
    );
  });

  it('returns a message for a non-numeric napi version', () => {
    expect(unsupportedNodeMessage('abc', 'v20.0.0')).toBe(
      `${MESSAGE_PREFIX}v20.0.0${MESSAGE_SUFFIX}`
    );
  });
});
