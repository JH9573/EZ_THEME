import { describe, it, expect } from 'vitest';
import { mergeDeep } from '@/utils/baseConfig';

describe('mergeDeep', () => {
  it('默认是字符串、配置写成对象时，以配置的对象为准', () => {
    const merged = mergeDeep(
      { clientLinks: { linux: 'https://example.com/latest', ios: 'ios-url' } },
      { clientLinks: { linux: { deb: '/dl/a.deb', rpm: '/dl/a.rpm' } } }
    );
    expect(merged.clientLinks.linux).toEqual({ deb: '/dl/a.deb', rpm: '/dl/a.rpm' });
    // 没在配置里写的键仍保留默认值
    expect(merged.clientLinks.ios).toBe('ios-url');
  });

  it('两边都是对象时照常深合并', () => {
    const merged = mergeDeep(
      { a: { x: 1, y: 2 }, b: 1 },
      { a: { y: 3 } }
    );
    expect(merged).toEqual({ a: { x: 1, y: 3 }, b: 1 });
  });

  it('配置为空时返回默认值', () => {
    const defaults = { a: 1 };
    expect(mergeDeep(defaults, undefined)).toBe(defaults);
  });
});
