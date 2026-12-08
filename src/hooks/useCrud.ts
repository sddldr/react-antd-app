import { useEffect, useState } from 'react';

interface Identifiable {
  id: number;
}

export function useCrud<T extends Identifiable, TForm>(
  initialData: T[],
  storageKey: string,
  createItem: (data: TForm) => T
) {
  const [items, setItems] = useState<T[]>(() => {
    const raw = localStorage.getItem(storageKey);

    if (!raw) {
      return initialData;
    }

    try {
      return JSON.parse(raw) as T[];
    } catch {
      return initialData;
    }
  });

  // 数据发生变化时，保存到 LocalStorage
  useEffect(() => {
    localStorage.setItem(storageKey, JSON.stringify(items));
  }, [items, storageKey]);

  // 新增
  const add = (data: TForm) => {
    const newItem = createItem(data);

    setItems(prev => [...prev, newItem]);
  };

  // 修改
  const update = (id: number, data: Partial<TForm>) => {
    setItems(prev =>
      prev.map(item =>
        item.id === id
          ? { ...item, ...data }
          : item
      )
    );
  };

  // 删除
  const remove = (id: number) => {
    setItems(prev =>
      prev.filter(item => item.id !== id)
    );
  };

  return {
    items,
    add,
    update,
    remove,
  };
}