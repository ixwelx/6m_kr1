import { Card, Tag, Button, Space, Modal } from 'antd';
import { useProductStore } from '../store/productStore';
import { useMemo, useState } from 'react';
import { EditProductModal } from './EditProductModal';


export const ProductList = () => {
    const products = useProductStore((s) => s.products);
    const selectedCategoryId = useProductStore((s) => s.selectedCategoryId);
    const deleteProduct = useProductStore((s) => s.deleteProduct);
    const [editingProduct, setEditingProduct] = useState(null);

    const filteredProducts = useMemo(() => {
        if (selectedCategoryId === 0) return products;
        return products.filter(p => p.categoryId === selectedCategoryId);
    }, [products, selectedCategoryId]);

    const confirmDelete = (id) => {
        Modal.confirm({
            title: 'Удалить продукт?',
            okType: 'danger',
            onOk: () => deleteProduct(id),
        });
    };

    return (
        <>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 16 }}>
                {filteredProducts.map(product => (
                    <Card
                        key={product.id}
                        title={product.title}
                        style={{ width: '350px', height: '250px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}
                    >
                        <p>{product.description}</p>
                        <p><b>Цена:</b> ${product.price}</p>
                        <Tag color={product.inStock ? 'green' : 'red'}>
                            {product.inStock ? 'В наличии' : 'Нет в наличии'}
                        </Tag>
                        <Space>
                            <Button onClick={() => setEditingProduct(product)}>Редактировать</Button>
                            <Button danger onClick={() => confirmDelete(product.id)}>Удалить</Button>
                        </Space>
                    </Card>
                ))}
            </div>

            {editingProduct && <EditProductModal product={editingProduct} onClose={() => setEditingProduct(null)} />}
        </>
    );
};
