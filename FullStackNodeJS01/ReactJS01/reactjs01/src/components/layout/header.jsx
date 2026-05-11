import { useContext } from 'react';
import { HomeOutlined, SettingOutlined, UsergroupAddOutlined } from '@ant-design/icons';
import { Menu } from 'antd';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/auth.context';

const Header = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const { auth, setAuth } = useContext(AuthContext);

    const handleLogout = () => {
        localStorage.removeItem('access_token');
        setAuth({ isAuthenticated: false, user: { email: '', name: '' } });
        navigate('/');
    };

    const items = [
        { label: <Link to="/">Home Page</Link>, key: '/', icon: <HomeOutlined /> },
        ...(auth.isAuthenticated
            ? [{ label: <Link to="/user">Users</Link>, key: '/user', icon: <UsergroupAddOutlined /> }]
            : []),
        {
            label: auth.isAuthenticated ? `Welcome ${auth?.user?.email ?? ''}` : 'Tài khoản',
            key: 'account',
            icon: <SettingOutlined />,
            children: [
                ...(auth.isAuthenticated
                    ? [{ label: <span onClick={handleLogout}>Đăng xuất</span>, key: 'logout' }]
                    : [
                        { label: <Link to="/login">Đăng nhập</Link>, key: '/login' },
                        { label: <Link to="/register">Đăng ký</Link>, key: '/register' },
                    ]),
            ],
        },
    ];

    return <Menu selectedKeys={[location.pathname]} mode="horizontal" items={items} />;
};

export default Header;
