import { size, touchSlop } from './metrics';

const reach = (visual: number, slop: number) => visual + slop * 2;

describe('touchSlop', () => {
  it.each([22, 30, 31, 34, 36, 40])('grows a %ipx-tall control to at least the platform touch size', (height) => {
    const slop = touchSlop(height);
    expect(reach(height, slop.top)).toBeGreaterThanOrEqual(size.touch);
    expect(slop.top).toBe(slop.bottom);
  });

  it('only widens controls that are narrow too', () => {
    expect(touchSlop(34)).toMatchObject({ left: 0, right: 0 });
    const slop = touchSlop(22, 22);
    expect(reach(22, slop.left)).toBeGreaterThanOrEqual(size.touch);
  });

  it('adds nothing to controls that are already big enough', () => {
    expect(touchSlop(size.touch + 10, size.touch + 10)).toEqual({ top: 0, bottom: 0, left: 0, right: 0 });
  });
});
