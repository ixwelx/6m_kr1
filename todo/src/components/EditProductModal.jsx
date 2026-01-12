import { Modal, Form, Input, InputNumber, Select, Switch } from 'antd';
import { useProductStore } from '../store/productStore';

export const EditProductModal = ({ product, onClose }) => {
    const [form] = Form.useForm();
    const categories = useProductStore((s) => s.categories);
    const updateProduct = useProductStore((s) => s.updateProduct);

    const onFinish = (values) => {
        updateProduct({
            ...product,
            title: values.title,
            description: values.description,
            price: Number(values.price),
            categoryId: Number(values.categoryId),
            inStock: values.inStock,
        });
        onClose();
    };

    return (
        <Modal
            open
            title="Редактировать продукт"
            okText="Сохранить"
            cancelText="Отмена"
            onCancel={onClose}
            onOk={() => form.submit()}
        >
            <Form layout="vertical" form={form} initialValues={product} onFinish={onFinish}>
                <Form.Item name="title" label="Название" rules={[{ required: true }]}>
                    <Input />
                </Form.Item>

                <Form.Item name="description" label="Описание" rules={[{ required: true }]}>
                    <Input />
                </Form.Item>

                <Form.Item name="price" label="Цена" rules={[{ required: true }]}>
                    <InputNumber style={{ width: '100%' }} />
                </Form.Item>

                <Form.Item name="categoryId" label="Категория" rules={[{ required: true }]}>
                    <Select options={categories.filter(c => c.id !== 0).map(c => ({ value: c.id, label: c.title }))} />
                </Form.Item>

                <Form.Item name="inStock" label="В наличии" valuePropName="checked">
                    <Switch />
                </Form.Item>
            </Form>
        </Modal>
    );
};
