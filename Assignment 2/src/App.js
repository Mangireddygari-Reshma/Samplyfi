import React from 'react';
import './App.css';
import 'antd/dist/reset.css';
import { Row, Col, Card, Modal, Form, Input, Space, Tooltip } from 'antd';
import { EditOutlined, DeleteFilled, HeartOutlined, HeartFilled, MailOutlined, PhoneOutlined, GlobalOutlined } from '@ant-design/icons';

function App() {
  const [users, setUsers] = React.useState([]);
  const [isLoading, setIsLoading] = React.useState(true);
  const [error, setError] = React.useState('');
  const [isModalOpen, setIsModalOpen] = React.useState(false);
  const [editingUser, setEditingUser] = React.useState(null);
  const [form] = Form.useForm();
  const [likedIds, setLikedIds] = React.useState(new Set());

  React.useEffect(() => {
    async function fetchUsers() {
      try {
        setIsLoading(true);
        const response = await fetch('https://jsonplaceholder.typicode.com/users');
        if (!response.ok) throw new Error(`Failed to fetch users: ${response.status}`);
        const data = await response.json();
        setUsers(data);
      } catch (err) {
        setError(err.message || 'Unknown error');
      } finally {
        setIsLoading(false);
      }
    }
    fetchUsers();
  }, []);

  const handleEdit = (user) => {
    setEditingUser(user);
    setIsModalOpen(true);
    form.setFieldsValue({
      name: user.name,
      email: user.email,
      phone: user.phone,
      website: user.website,
    });
  };

  const handleDelete = (userId) => {
    setUsers((prev) => prev.filter((u) => u.id !== userId));
  };

  const toggleLike = (userId) => {
    setLikedIds((prev) => {
      const next = new Set(prev);
      if (next.has(userId)) {
        next.delete(userId);
      } else {
        next.add(userId);
      }
      return next;
    });
  };

  const handleModalOk = async () => {
    try {
      const values = await form.validateFields();
      setUsers((prev) =>
        prev.map((u) =>
          u.id === editingUser.id
            ? {
                ...u,
                name: values.name,
                email: values.email,
                phone: values.phone,
                website: values.website,
              }
            : u
        )
      );
      setIsModalOpen(false);
      setEditingUser(null);
      form.resetFields();
    } catch (_) {
      // validation failed; stay open
    }
  };

  const handleModalCancel = () => {
    setIsModalOpen(false);
    setEditingUser(null);
    form.resetFields();
  };

  return (
    <div className="container" style={{ padding: 24 }}>

      {isLoading && (
        <div style={{ display: 'flex', justifyContent: 'center', margin: '40px 0' }} aria-label="loading">
          <div className="sk-chase">
            <div className="sk-chase-dot"></div>
            <div className="sk-chase-dot"></div>
            <div className="sk-chase-dot"></div>
            <div className="sk-chase-dot"></div>
            <div className="sk-chase-dot"></div>
            <div className="sk-chase-dot"></div>
          </div>
        </div>
      )}

      {error && <div style={{ color: 'red', marginBottom: 16 }}>{error}</div>}

      {!isLoading && !error && (
        <Row gutter={[16, 16]}>
          {users.map((user) => {
            const avatarUrl = `https://api.dicebear.com/6.x/avataaars/svg?seed=${encodeURIComponent(user.username)}&mood=happy`;
            return (
              <Col key={user.id} xs={24} sm={12} md={8} lg={6}>
                <Card
                  style={{ color: '#000' }}
                  cover={
                    <div style={{ display: 'flex', justifyContent: 'center', paddingTop: 12, backgroundColor: '#e9ecef' }}>
                      <img src={avatarUrl} alt={`${user.name} avatar`} style={{ width: 200, height: 200, backgroundColor: '#e9ecef' }} />
                    </div>
                  }
                  actions={[
                    <Tooltip  key="like">
                      <span onClick={() => toggleLike(user.id)} style={{ color: '#000' }}>
                        {likedIds.has(user.id) ? <HeartFilled style={{ fontSize: 20, color: 'red' }} /> : <HeartOutlined style={{ fontSize: 20, color: 'red' }} />}
                      </span>
                    </Tooltip>,
                    <Tooltip  key="edit">
                      <EditOutlined onClick={() => handleEdit(user)} style={{ fontSize: 20 }} />
                    </Tooltip>,
                    <Tooltip  key="delete">
                      <DeleteFilled onClick={() => handleDelete(user.id)} style={{ fontSize: 20 }} />
                    </Tooltip>,
                  ]}
                >
                  <Card.Meta
                    title={<span style={{ color: '#000' }}>{user.name}</span>}
                    description={
                      <Space direction="vertical" size={6} style={{ width: '100%', color: '#595959' }}>
                        <div><MailOutlined style={{ marginRight: 8, fontSize: 16 }} />{user.email}</div>
                        <div><PhoneOutlined style={{ marginRight: 8, fontSize: 16 }} />{user.phone}</div>
                        <div><GlobalOutlined style={{ marginRight: 8, fontSize: 16 }} />{user.website}</div>
                      </Space>
                    }
                  />
                </Card>
              </Col>
            );
          })}
        </Row>
      )}

      <Modal
        open={isModalOpen}
        title={editingUser ? `Edit ${editingUser.name}` : 'Edit User'}
        onOk={handleModalOk}
        onCancel={handleModalCancel}
        okText="Save"
      >
        <Form layout="vertical" form={form}>
          <Space direction="vertical" style={{ width: '100%' }}>
            <Form.Item name="name" label="Name" rules={[{ required: true, message: 'Please input name' }]}>
              <Input />
            </Form.Item>
            <Form.Item name="email" label="Email" rules={[{ required: true, type: 'email', message: 'Enter valid email' }]}>
              <Input />
            </Form.Item>
            <Form.Item name="phone" label="Phone" rules={[{ required: true }]}>
              <Input />
            </Form.Item>
            <Form.Item name="website" label="Website" rules={[{ required: true }]}>
              <Input />
            </Form.Item>
          </Space>
        </Form>
      </Modal>
    </div>
  );
}

export default App;
