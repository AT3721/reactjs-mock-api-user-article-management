import { BrowserRouter, Route, Routes } from "react-router-dom";
import UserListPage from "./pages/UserListPage";
import UserDetailPage from "./pages/UserDetailPage";
import UserEditPage from "./pages/UserEditPage";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<UserListPage />} />
        <Route path="/add" element={<UserDetailPage />} />
        <Route path="/edit/:id" element={<UserEditPage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;