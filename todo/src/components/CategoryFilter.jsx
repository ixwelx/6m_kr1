import { Select } from 'antd';
import { useProductStore } from '../store/productStore';

export const CategoryFilter = () => {
    const categories = useProductStore((s) => s.categories);
    const setCategory = useProductStore((s) => s.setCategory);

    return (
        <Select
            style={{ width: 240, marginBottom: 20 }}
            defaultValue={0}
            onChange={setCategory}
            options={categories.map((c) => ({ value: c.id, label: c.title }))}
        />
    );
};
