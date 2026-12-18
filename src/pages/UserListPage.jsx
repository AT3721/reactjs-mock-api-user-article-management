import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { deleteArticle, deleteUser, getArticlesByUserId, getUsers } from "../api/apiClient";

function UserListPage() {
    const [users, setUsers] = useState([]);
    const navigate = useNavigate();

    useEffect(() => {
        let active = true;

        const loadUsers = async () => {
            try {
                const res = await getUsers();
                if (active) setUsers(res.data);
            } catch (err) {
                if (active) console.error("Lỗi tải users:", err);
            }
        };

        loadUsers();
        return () => {
            active = false;
        };
    }, []);

    const handleDelete = async (userId) => {
        try {
            const articlesRes = await getArticlesByUserId(userId);
            await Promise.all(articlesRes.data.map((article) => deleteArticle(article.id)));
            await deleteUser(userId);

            alert("Delete user và articles thành công!");
            setUsers((prev) => prev.filter((u) => u.id !== userId));
        } catch (err) {
            console.error("Lỗi xóa user:", err);
            alert("Delete thất bại!");
        }
    };

    return (
        <div className="page-container">
            <div className="page-header">
                <h1 className="page-title">Users</h1>
                <Link to="/add" className="btn btn-primary">
                    Add User
                </Link>
            </div>

            <table className="book-table">
                <thead>
                    <tr>
                        <th>Name</th>
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {users.map((user) => (
                        <tr key={user.id}>
                            <td>{user.name}</td>
                            <td>
                                <div className="actions-cell">
                                    <button
                                        type="button"
                                        className="btn btn-secondary"
                                        onClick={() => navigate(`/edit/${user.id}`)}
                                    >
                                        Edit
                                    </button>
                                    <button
                                        type="button"
                                        className="btn btn-danger"
                                        onClick={() => handleDelete(user.id)}
                                    >
                                        Delete
                                    </button>
                                </div>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}

export default UserListPage;