import { notification, Table } from 'antd';
import { useEffect, useState } from 'react';
import { getUserApi } from '../util/api';

const UserPage = () => {
    const [dataSource, setDataSource] = useState([]);

    useEffect(() => {
        const fetchUser = async () => {
            try {
                const res = await getUserApi();
                setDataSource(Array.isArray(res) ? res : []);
            } catch (error) {
                notification.error({
                    message: 'Unauthorized',
                    description: error?.message ?? 'Không thể tải danh sách người dùng',
                });
            }
        };

        fetchUser();
    }, []);

    const columns = [
        { title: 'Id', dataIndex: '_id' },
        { title: 'Email', dataIndex: 'email' },
        { title: 'Name', dataIndex: 'name' },
        { title: 'Role', dataIndex: 'role' },
    ];

    return (
        <div style={{ padding: 30 }}>
            <Table bordered dataSource={dataSource} columns={columns} rowKey="_id" />
        </div>
    );
};

export default UserPage;
