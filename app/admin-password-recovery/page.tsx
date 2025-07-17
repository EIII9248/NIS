'use client';

import React, { useState } from 'react';
import { Card, Form, Input, Button, message, Alert, Steps, Typography, Divider } from 'antd';
import { LockOutlined, UserOutlined, MailOutlined, SafetyOutlined } from '@ant-design/icons';

const { Title, Text, Paragraph } = Typography;
const { Step } = Steps;

interface RecoveryFormData {
  username: string;
  email: string;
  websiteUrl: string;
  newPassword: string;
  confirmPassword: string;
}

export default function AdminPasswordRecovery() {
  const [currentStep, setCurrentStep] = useState(0);
  const [loading, setLoading] = useState(false);
  const [form] = Form.useForm();

  const steps = [
    {
      title: '验证身份',
      icon: <UserOutlined />,
      description: '输入管理员信息'
    },
    {
      title: '重置密码',
      icon: <LockOutlined />,
      description: '设置新密码'
    },
    {
      title: '完成',
      icon: <SafetyOutlined />,
      description: '密码重置成功'
    }
  ];

  const handleStep1Submit = async (values: Partial<RecoveryFormData>) => {
    setLoading(true);
    try {
      // 模拟验证过程
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // 这里应该调用实际的验证API
      console.log('验证信息:', values);
      
      setCurrentStep(1);
      message.success('身份验证成功！');
    } catch (error) {
      message.error('验证失败，请检查信息是否正确');
    } finally {
      setLoading(false);
    }
  };

  const handleStep2Submit = async (values: RecoveryFormData) => {
    setLoading(true);
    try {
      // 模拟密码重置过程
      await new Promise(resolve => setTimeout(resolve, 3000));
      
      // 这里应该调用实际的密码重置API
      console.log('重置密码:', values);
      
      setCurrentStep(2);
      message.success('密码重置成功！');
    } catch (error) {
      message.error('密码重置失败，请重试');
    } finally {
      setLoading(false);
    }
  };

  const generateRecoveryCode = () => {
    const code = Math.random().toString(36).substring(2, 8).toUpperCase();
    message.info(`恢复代码: ${code}`);
    return code;
  };

  const renderStepContent = () => {
    switch (currentStep) {
      case 0:
        return (
          <Form
            form={form}
            layout="vertical"
            onFinish={handleStep1Submit}
            initialValues={{
              websiteUrl: 'https://www.nis.ac.th'
            }}
          >
            <Form.Item
              label="网站地址"
              name="websiteUrl"
              rules={[{ required: true, message: '请输入网站地址' }]}
            >
              <Input 
                prefix={<MailOutlined />} 
                placeholder="https://www.nis.ac.th"
                disabled
              />
            </Form.Item>

            <Form.Item
              label="管理员用户名"
              name="username"
              rules={[{ required: true, message: '请输入管理员用户名' }]}
            >
              <Input 
                prefix={<UserOutlined />} 
                placeholder="admin"
              />
            </Form.Item>

            <Form.Item
              label="管理员邮箱"
              name="email"
              rules={[
                { required: true, message: '请输入管理员邮箱' },
                { type: 'email', message: '请输入有效的邮箱地址' }
              ]}
            >
              <Input 
                prefix={<MailOutlined />} 
                placeholder="admin@nis.ac.th"
              />
            </Form.Item>

            <Button 
              type="primary" 
              htmlType="submit" 
              loading={loading}
              size="large"
              block
            >
              验证身份
            </Button>
          </Form>
        );

      case 1:
        return (
          <Form
            form={form}
            layout="vertical"
            onFinish={handleStep2Submit}
          >
            <Alert
              message="安全提示"
              description="请设置一个强密码，包含大小写字母、数字和特殊字符"
              type="info"
              showIcon
              style={{ marginBottom: 24 }}
            />

            <Form.Item
              label="新密码"
              name="newPassword"
              rules={[
                { required: true, message: '请输入新密码' },
                { min: 8, message: '密码至少8位' },
                {
                  pattern: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]/,
                  message: '密码必须包含大小写字母、数字和特殊字符'
                }
              ]}
            >
              <Input.Password 
                prefix={<LockOutlined />} 
                placeholder="输入新密码"
              />
            </Form.Item>

            <Form.Item
              label="确认密码"
              name="confirmPassword"
              dependencies={['newPassword']}
              rules={[
                { required: true, message: '请确认密码' },
                ({ getFieldValue }) => ({
                  validator(_, value) {
                    if (!value || getFieldValue('newPassword') === value) {
                      return Promise.resolve();
                    }
                    return Promise.reject(new Error('两次输入的密码不一致'));
                  },
                }),
              ]}
            >
              <Input.Password 
                prefix={<LockOutlined />} 
                placeholder="再次输入新密码"
              />
            </Form.Item>

            <Button 
              type="primary" 
              htmlType="submit" 
              loading={loading}
              size="large"
              block
            >
              重置密码
            </Button>
          </Form>
        );

      case 2:
        return (
          <div style={{ textAlign: 'center' }}>
            <SafetyOutlined style={{ fontSize: 64, color: '#52c41a', marginBottom: 24 }} />
            <Title level={3}>密码重置成功！</Title>
            <Paragraph>
              您的管理员密码已经成功重置。请使用新密码登录您的WordPress管理后台。
            </Paragraph>
            <Alert
              message="重要提醒"
              description="请妥善保管您的新密码，建议定期更换密码以确保账户安全。"
              type="success"
              showIcon
              style={{ marginBottom: 24 }}
            />
            <Button 
              type="primary" 
              size="large"
              onClick={() => window.open('https://www.nis.ac.th/wp-login.php', '_blank')}
            >
              前往登录页面
            </Button>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div style={{ 
      minHeight: '100vh', 
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      padding: '20px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center'
    }}>
      <Card 
        style={{ 
          width: '100%', 
          maxWidth: 600,
          boxShadow: '0 8px 32px rgba(0,0,0,0.1)',
          borderRadius: 12
        }}
      >
        <div style={{ textAlign: 'center', marginBottom: 32 }}>
          <Title level={2} style={{ color: '#1976D2', marginBottom: 8 }}>
            WordPress 管理员密码恢复
          </Title>
          <Text type="secondary">
            安全重置您的WordPress管理员密码
          </Text>
        </div>

        <Steps current={currentStep} style={{ marginBottom: 32 }}>
          {steps.map((step, index) => (
            <Step 
              key={index}
              title={step.title}
              description={step.description}
              icon={step.icon}
            />
          ))}
        </Steps>

        <Divider />

        {renderStepContent()}

        {currentStep < 2 && (
          <div style={{ marginTop: 24, textAlign: 'center' }}>
            <Button 
              type="link" 
              onClick={generateRecoveryCode}
              icon={<SafetyOutlined />}
            >
              生成恢复代码
            </Button>
          </div>
        )}
      </Card>
    </div>
  );
} 