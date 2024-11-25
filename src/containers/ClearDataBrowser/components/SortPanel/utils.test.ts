import { reorder } from './utils';

describe('reorder', () => {
  it('should move an item forward in the list', () => {
    const list = ['a', 'b', 'c', 'd'];
    const result = reorder(list, 1, 3); // Move 'b' from index 1 to index 3
    expect(result).toEqual(['a', 'c', 'd', 'b']);
  });

  it('should move an item backward in the list', () => {
    const list = ['a', 'b', 'c', 'd'];
    const result = reorder(list, 3, 1); // Move 'd' from index 3 to index 1
    expect(result).toEqual(['a', 'd', 'b', 'c']);
  });

  it('should return the same list if the start and end index are the same', () => {
    const list = ['a', 'b', 'c', 'd'];
    const result = reorder(list, 2, 2); // No change
    expect(result).toEqual(['a', 'b', 'c', 'd']);
  });

  it('should handle moving the first item to the last position', () => {
    const list = ['a', 'b', 'c', 'd'];
    const result = reorder(list, 0, 3); // Move 'a' from index 0 to index 3
    expect(result).toEqual(['b', 'c', 'd', 'a']);
  });

  it('should handle moving the last item to the first position', () => {
    const list = ['a', 'b', 'c', 'd'];
    const result = reorder(list, 3, 0); // Move 'd' from index 3 to index 0
    expect(result).toEqual(['d', 'a', 'b', 'c']);
  });

  it('should handle an empty list', () => {
    const list: string[] = [];
    const result = reorder(list, 0, 0);
    expect(result).toEqual([]);
  });

  it('should handle a single-item list', () => {
    const list = ['a'];
    const result = reorder(list, 0, 0);
    expect(result).toEqual(['a']);
  });
});
