import { useContext, useEffect } from 'react';
import { Outlet } from 'react-router-dom';
import { Spin } from 'antd';
import Header from './components/layout/header';
import { AuthContext } from './components/context/auth.context';
import axios from './util/axios.customize';

function App() {
    const { setAuth, appLoading, setAppLoading } = useContext(AuthContext);

    useEffect(() => {
        const fetchAccount = async () => {
            const token = localStorage.getItem('access_token');
            if (!token) {
                setAppLoading(false);
                return;
            }

            try {
                const res = await axios.get('/v1/api/account');
                if (res && !res.message) {
                    setAuth({
                        isAuthenticated: true,
                        user: { email: res.email ?? '', name: res.name ?? '' },
                    });
                }
            } catch (error) {
                localStorage.removeItem('access_token');
                setAuth({ isAuthenticated: false, user: { email: '', name: '' } });
            } finally {
                setAppLoading(false);
            }
        };

        fetchAccount();
    }, [setAuth, setAppLoading]);

    return (
        <div>
            {appLoading === true ? (
                <div style={{ position: 'fixed', top: '50%', left: '50%', transform: 'translate(-50%, -50%)' }}>
                    <Spin />
                </div>
            ) : (
                <>
                    <Header />
                    <Outlet />
                </>
            )}
        </div>
    );
}

export default App;
