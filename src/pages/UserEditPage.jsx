import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import {
    deleteArticle,
    getArticlesByUserId,
    getUserById,
    updateArticle,
    updateUser,
} from "../api/apiClient";

function UserEditPage() {
    const { id } = useParams();

    const [name, setName] = useState("");
    const [articles, setArticles] = useState([]);

    const [editingArticleId, setEditingArticleId] = useState(null);
    const [editingTitle, setEditingTitle] = useState("");

    useEffect(() => {
        let active = true;

        const loadData = async () => {
            try {
                const [userRes, articlesRes] = await Promise.all([
                    getUserById(id),
                    getArticlesByUserId(id),
                ]);
                if (active) {
                    setName(userRes.data.name);
                    setArticles(articlesRes.data);
                }
            } catch (err) {
                if (active) console.error("Lỗi tải dữ liệu edit:", err);
            }
        };

        loadData();
        return () => {
            active = false;
        };
    }, [id]);

    const handleUpdateUser = async (e) => {
        e.preventDefault();
        try {
            const res = await updateUser(id, { name: name.trim() });
            alert(`Cập nhật user thành công: ${JSON.stringify(res.data)}`);
        } catch (err) {
            console.error("Lỗi cập nhật user:", err);
            alert("Cập nhật user thất bại!");
        }
    };

    const startEditArticle = (article) => {
        setEditingArticleId(article.id);
        setEditingTitle(article.title);
    };

    const handleUpdateArticle = async (article) => {
        try {
            const res = await updateArticle(article.id, {
                title: editingTitle.trim(),
                user_id: article.user_id,
            });
            alert(`Cập nhật article thành công: ${JSON.stringify(res.data)}`);
            setArticles((prev) =>
                prev.map((item) => (item.id === article.id ? res.data : item))
            );
            setEditingArticleId(null);
            setEditingTitle("");
        } catch (err) {
            console.error("Lỗi cập nhật article:", err);
            alert("Cập nhật article thất bại!");
        }
    };

    const handleDeleteArticle = async (articleId) => {
        try {
            await deleteArticle(articleId);
            alert("Delete article thành công!");
            setArticles((prev) => prev.filter((item) => item.id !== articleId));
        } catch (err) {
            console.error("Lỗi xóa article:", err);
            alert("Delete article thất bại!");
        }
    };

    return (
        <div className="page-container">
            <div className="page-header">
                <h1 className="page-title">Edit User</h1>
                <Link to="/" className="btn btn-secondary">
                    Back to Home
                </Link>
            </div>

            <form className="form-card" onSubmit={handleUpdateUser}>
                <div className="form-group">
                    <label htmlFor="edit-user-name">Name</label>
                    <input
                        id="edit-user-name"
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        required
                    />
                </div>
                <div className="form-actions">
                    <button type="submit" className="btn btn-primary">
                        Update
                    </button>
                </div>
            </form>

            <div style={{ marginTop: "28px" }}>
                <h2>Articles</h2>
                <table className="book-table">
                    <thead>
                        <tr>
                            <th>Title</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {articles.map((article) => (
                            <tr key={article.id}>
                                <td>
                                    {editingArticleId === article.id ? (
                                        <input
                                            type="text"
                                            value={editingTitle}
                                            onChange={(e) => setEditingTitle(e.target.value)}
                                        />
                                    ) : (
                                        article.title
                                    )}
                                </td>
                                <td>
                                    <div className="actions-cell">
                                        {editingArticleId === article.id ? (
                                            <>
                                                <button
                                                    type="button"
                                                    className="btn btn-primary"
                                                    onClick={() => handleUpdateArticle(article)}
                                                >
                                                    Update
                                                </button>
                                                <button
                                                    type="button"
                                                    className="btn btn-secondary"
                                                    onClick={() => setEditingArticleId(null)}
                                                >
                                                    Cancel
                                                </button>
                                            </>
                                        ) : (
                                            <>
                                                <button
                                                    type="button"
                                                    className="btn btn-secondary"
                                                    onClick={() => startEditArticle(article)}
                                                >
                                                    Edit
                                                </button>
                                                <button
                                                    type="button"
                                                    className="btn btn-danger"
                                                    onClick={() => handleDeleteArticle(article.id)}
                                                >
                                                    Delete
                                                </button>
                                            </>
                                        )}
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}

export default UserEditPage;