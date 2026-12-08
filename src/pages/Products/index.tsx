import { useMemo, useState } from 'react';
import {
  Button,
  Input,
  Table,
  Space,
  Tag,
  Popconfirm,
  message,
  Select,
} from 'antd';
import type { ColumnsType } from 'antd/es/table';

import type { Product, ProductFormData } from '../../types/product';
import { useProducts } from '../../hooks/useProducts';
import { useUserStore } from '../../stores/userStore';
import { hasPermission } from '../../utils/permission';
import ProductModal from './ProductModal';
import styles from './product.module.scss';

function Products() {
  const {
    products,
    addProduct,
    updateProduct,
    deleteProduct,
  } = useProducts();

  const userInfo = useUserStore((state) => state.userInfo);

  const [keyword, setKeyword] = useState('');
  const [category, setCategory] = useState<string>();
  const [status, setStatus] = useState<Product['status']>();
  const [open, setOpen] = useState(false);
  const [currentProduct, setCurrentProduct] = useState<Product | null>(null);

  // 搜索和筛选
  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      const matchName = product.name
        .toLowerCase()
        .includes(keyword.toLowerCase());

      const matchCategory = !category || product.category === category;
      const matchStatus = !status || product.status === status;

      return matchName && matchCategory && matchStatus;
    });
  }, [products, keyword, category, status]);

  // 新增
  const handleAdd = () => {
    setCurrentProduct(null);
    setOpen(true);
  };

  // 编辑
  const handleEdit = (product: Product) => {
    console.log('handleEdit', product);
    setCurrentProduct(product);
    setOpen(true);
  };

  // 提交
  const handleSubmit = (values: ProductFormData) => {
    if (currentProduct) {
      updateProduct(currentProduct.id, values);
      message.success('修改成功');
    } else {
      addProduct(values);
      message.success('新增成功');
    }

    setOpen(false);
  };

  // 删除
  const handleDelete = (id: number) => {
    deleteProduct(id);
    message.success('删除成功');
  };

  const columns: ColumnsType<Product> = [
    {
      title: 'ID',
      dataIndex: 'id',
      key: 'id',
    },
    {
      title: '商品名称',
      dataIndex: 'name',
      key: 'name',
    },
    {
      title: '价格',
      dataIndex: 'price',
      render: (price: number) => `¥${price}`,
    },
    {
      title: '库存',
      dataIndex: 'stock',
    },
    {
      title: '分类',
      dataIndex: 'category',
    },
    {
      title: '状态',
      dataIndex: 'status',
      render: (value: Product['status']) => (
        <Tag color={value === 'on' ? 'success' : 'default'}>
          {value === 'on' ? '上架' : '下架'}
        </Tag>
      ),
    },
    {
      title: '操作',
      render: (_, record) => (
        <Space>
          {hasPermission(userInfo?.role, 'product:edit') && (
            <Button type="link" onClick={() => handleEdit(record)}>
              编辑
            </Button>
          )}

          {hasPermission(userInfo?.role, 'product:delete') && (
            <Popconfirm
              title="确定删除该商品吗？"
              onConfirm={() => handleDelete(record.id)}
            >
              <Button type="link" danger>
                删除
              </Button>
            </Popconfirm>
          )}
        </Space>
      ),
    },
  ];

  return (
    <div>
      <h2>商品管理</h2>

      <Space className={styles.space} wrap style={{ marginBottom: 16 }}>
        <Input
          placeholder="搜索商品名称"
          value={keyword}
          onChange={(e) => setKeyword(e.target.value)}
          allowClear
        />

        <Select
          placeholder="商品分类"
          allowClear
          style={{ width: 140 }}
          value={category}
          onChange={setCategory}
          options={[
            { label: '电子产品', value: '电子产品' },
            { label: '电脑配件', value: '电脑配件' },
            { label: '生活用品', value: '生活用品' },
          ]}
        />

        <Select
          placeholder="商品状态"
          allowClear
          style={{ width: 120 }}
          value={status}
          onChange={setStatus}
          options={[
            { label: '上架', value: 'on' },
            { label: '下架', value: 'off' },
          ]}
        />

        {hasPermission(userInfo?.role, 'product:add') && (
          <Button type="primary" onClick={handleAdd}>
            新增商品
          </Button>
        )}
      </Space>

      <Table<Product>
        rowKey="id"
        columns={columns}
        dataSource={filteredProducts}
        pagination={{
          pageSize: 5,
          showTotal: (total) => `共 ${total} 条`,
        }}
      />

      <ProductModal
        open={open}
        currentProduct={currentProduct}
        onCancel={() => setOpen(false)}
        onSubmit={handleSubmit}
      />
    </div>
  );
}

export default Products;