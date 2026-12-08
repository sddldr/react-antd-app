import { useEffect } from 'react';
import { Modal, Form, Input, InputNumber, Select } from 'antd';
import type { Product, ProductFormData } from '../../types/product';

interface Props {
  open: boolean;
  currentProduct?: Product | null;
  onCancel: () => void;
  onSubmit: (values: ProductFormData) => void;
}

function ProductModal({
  open,
  currentProduct,
  onCancel,
  onSubmit,
}: Props) {
  const [form] = Form.useForm<ProductFormData>();

  useEffect(() => {
    if (!open) return;

    if (currentProduct) {
      form.setFieldsValue({
        name: currentProduct.name,
        price: currentProduct.price,
        stock: currentProduct.stock,
        category: currentProduct.category,
        status: currentProduct.status,
        description: currentProduct.description,
      });
    } else {
      form.resetFields();
    }
  }, [open, currentProduct, form]);

  const handleOk = async () => {
    const values = await form.validateFields();
    onSubmit(values);
    form.resetFields();
  };

  return (
    <Modal
      title={currentProduct ? '编辑商品' : '新增商品'}
      open={open}
      onCancel={onCancel}
      onOk={handleOk}
      destroyOnHidden
    >
      <Form
        form={form}
        layout="vertical"
        initialValues={currentProduct || {
          name: '',
          price: 0,
          stock: 0,
          category: '电子产品',
          status: 'on',
          description: '',
        }}
      >
        <Form.Item
          name="name"
          label="商品名称"
          rules={[{ required: true, message: '请输入商品名称' }]}
        >
          <Input />
        </Form.Item>

        <Form.Item
          name="price"
          label="商品价格"
          rules={[{ required: true, message: '请输入价格' }]}
        >
          <InputNumber min={0} style={{ width: '100%' }} />
        </Form.Item>

        <Form.Item
          name="stock"
          label="库存"
          rules={[{ required: true, message: '请输入库存' }]}
        >
          <InputNumber min={0} precision={0} style={{ width: '100%' }} />
        </Form.Item>

        <Form.Item name="category" label="商品分类">
          <Select
            options={[
              { label: '电子产品', value: '电子产品' },
              { label: '电脑配件', value: '电脑配件' },
              { label: '生活用品', value: '生活用品' },
            ]}
          />
        </Form.Item>

        <Form.Item name="status" label="商品状态">
          <Select
            options={[
              { label: '上架', value: 'on' },
              { label: '下架', value: 'off' },
            ]}
          />
        </Form.Item>

        <Form.Item name="description" label="商品描述">
          <Input.TextArea rows={3} />
        </Form.Item>
      </Form>
    </Modal>
  );
}

export default ProductModal;