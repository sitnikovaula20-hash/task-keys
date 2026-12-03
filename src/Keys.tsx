import { useState } from 'react';
import { IItem } from './index';

type Sorting = 'ASC' | 'DESC';

type KeysProps = {
    initialData: IItem[];
    sorting: Sorting;
};

export function Keys({ initialData, sorting }: KeysProps) {
    const [items, setItems] = useState<IItem[]>(initialData);
    const [editingId, setEditingId] = useState<IItem['id'] | null>(null);
    const [editingName, setEditingName] = useState('');

    const sortedItems = [...items].sort((a, b) =>
        sorting === 'ASC' ? a.id - b.id : b.id - a.id,
    );

    const startEditing = (item: IItem) => {
        setEditingId(item.id);
        setEditingName(item.name);
    };

    const save = () => {
        setItems((prev) =>
            prev.map((item) =>
                item.id === editingId ? { ...item, name: editingName } : item,
            ),
        );
        setEditingId(null);
    };

    const cancel = () => {
        setEditingId(null);
    };

    return (
        <ul>
            {sortedItems.map((item) => (
                <li key={item.id}>
                    {editingId === item.id ? (
                        <input
                            autoFocus
                            value={editingName}
                            onChange={(event) =>
                                setEditingName(event.target.value)
                            }
                            onKeyDown={(event) => {
                                if (event.key === 'Enter') {
                                    save();
                                } else if (event.key === 'Escape') {
                                    cancel();
                                }
                            }}
                        />
                    ) : (
                        <span onClick={() => startEditing(item)}>
                            {item.name}
                        </span>
                    )}
                </li>
            ))}
        </ul>
    );
}
