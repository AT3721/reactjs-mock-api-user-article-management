import { useState } from "react";
import { Link } from "react-router-dom";
import { createArticle, createUser, updateUser } from "../api/apiClient";

function UserDetailPage() {
    const [name, setName] = useState("");
    const [createdUserId, setCreatedUserId] = useState(null);

    const [articleTitle, setArticleTitle] = useState("");
    const [articles, setArticles] = useState([]);

    const handleSaveUser = async (e) => {
        e.preventDefault();
        const trimmedName = name.trim();
        if (!trimmedName) return;

        try {
            if (!createdUserId) {
                const res = await createUser({ name: trimmedName });
                setCreatedUserId(res.data.id);
                alert(`Tạo user thành công: ${JSON.stringify(res.data)}`);
            } else {
                const res = await updateUser(createdUserId, { name: trimmedName });
                alert(`Cập nhật user thành công: ${JSON.stringify(res.data)}`);
            }
        } catch (err) {
            console.error("Lỗi lưu user:", err);
            alert("Lưu user thất bại!");
        }
    };

    const handleAddArticle = async (e) => {
        e.preventDefault();
        const trimmedTitle = articleTitle.trim();
        if (!trimmedTitle || !createdUserId) return;

        try {
            const res = await createArticle({
                title: trimmedTitle,
                user_id: createdUserId,
            });
            alert(`Tạo article thành công: ${JSON.stringify(res.data)}`);
            setArticles((prev) => [...prev, res.data]);
            setArticleTitle("");
        } catch (err) {
            console.error("Lỗi tạo article:", err);
            alert("Tạo article thất bại!");
        }
    };

    return (
        <div className="page-container">
            <div className="page-header">
                <h1 className="page-title">User Detail</h1>
                <Link to="/" className="btn btn-secondary">
                    Back to Home
                </Link>
            </div>

            <form className="form-card" onSubmit={handleSaveUser}>
                <div className="form-group">
                    <label htmlFor="user-name">Name</label>
                    <input
                        id="user-name"
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        required
                    />
                </div>
                <div className="form-actions">
                    <button type="submit" className="btn btn-primary">
                        {createdUserId ? "Update" : "Add"}
                    </button>
                </div>
            </form>

            {createdUserId && (
                <div style={{ marginTop: "28px" }}>
                    <h2>Articles</h2>
                    <form className="form-card" onSubmit={handleAddArticle}>
                        <div className="form-group">
                            <label htmlFor="article-title">Title</label>
                            <input
                                id="article-title"
                                type="text"
                                value={articleTitle}
                                onChange={(e) => setArticleTitle(e.target.value)}
                                required
                            />
                        </div>
                        <div className="form-actions">
                            <button type="submit" className="btn btn-primary">
                                Add
                            </button>
                        </div>
                    </form>

                    {articles.length > 0 && (
                        <table className="book-table">
                            <thead>
                                <tr>
                                    <th>Title</th>
                                </tr>
                            </thead>
                            <tbody>
                                {articles.map((a) => (
                                    <tr key={a.id}>
                                        <td>{a.title}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    )}
                </div>
            )}
        </div>
    );
}

export default UserDetailPage;