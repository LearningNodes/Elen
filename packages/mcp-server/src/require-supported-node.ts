import { unsupportedNodeMessage } from '@learningnodes/elen';

const message = unsupportedNodeMessage();
if (message) {
  process.stderr.write(`${message}\n`);
  process.exit(1);
}
