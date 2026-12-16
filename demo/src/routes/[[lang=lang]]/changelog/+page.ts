// free signals: https://194-242-56-10.sslip.io/m/gh
import markdown from '../../../../../CHANGELOG.md?raw';

export const prerender = true;

export function load() {
  return { markdown };
}
