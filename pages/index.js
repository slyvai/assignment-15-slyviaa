import { Layout, Menu } from 'antd';
import {
  HomeOutlined,
  InfoCircleOutlined,
  PhoneOutlined,
} from '@ant-design/icons';
const { Header, Footer, Sider, Content } = Layout;
export default function Home() {
  return (
    <Layout style={{ minHeight: '100vh' }}>
      <Header style={{ color: 'white', fontSize: 20 }}>
        Header
      </Header>
      <Layout>
        <Sider>
          <Menu theme="dark" defaultSelectedKeys={['home']} mode="inline">
            <Menu.Item key="home" icon={<HomeOutlined />}>
              Home
            </Menu.Item>
            <Menu.Item key="about" icon={<InfoCircleOutlined />}>
              About
            </Menu.Item>
            <Menu.Item key="contact" icon={<PhoneOutlined />}>
              Contact
            </Menu.Item>
          </Menu>
        </Sider>
        <Content style={{ margin: '24px 16px', padding: 24, background: '#fff' }}>
          Content
        </Content>
      </Layout>
      <Footer style={{ textAlign: 'center' }}>
        Footer
      </Footer>
    </Layout>
  );
}