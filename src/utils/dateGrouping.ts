type GroupedItems<T> = Record<string | number, T[]>;

export function groupAndSortByDate<T>(
  items: T[],
  options: {
    groupKey: (item: T) => string | number;
    sortKey?: (item: T) => any;
  }
): [string | number, T[]][] {
  // If sortKey is provided, sort the items first
  const sortedItems = options.sortKey 
    ? [...items].sort((a, b) => {
        const valueA = options.sortKey!(a);
        const valueB = options.sortKey!(b);
        if (valueB > valueA) return 1;
        if (valueA > valueB) return -1;
        return 0;
      })
    : items;

  // Track group order
  const groupOrder: string[] = [];
  const grouped = {} as GroupedItems<T>;

  // Group items while preserving order
  for (const item of sortedItems) {
    const key = options.groupKey(item);

    if (!grouped[key]) {
      grouped[key] = [];
      groupOrder.push(key.toString());
    }
    grouped[key].push(item);
  }

  // Return entries in original group order
  return groupOrder.map(key => [key, grouped[key]]);
}
