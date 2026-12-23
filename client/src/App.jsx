import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Login from "./dashboard/pages/Login";
import MainLayout from "./dashboard/layout/MainLayout";
import AdminIndex from "./dashboard/pages/AdminIndex";
import ProtectDashboard from "./middleware/ProtectDashboard";
import ProtectRole from "./middleware/ProtectRole";
import Unable from "./dashboard/pages/Unable";
import Profile from "./dashboard/pages/Profile";
import News from "./dashboard/pages/News";
import AddWriter from "./dashboard/pages/AddWriter";
import Writers from "./dashboard/pages/Writers";
import CreateNews from "./dashboard/pages/CreateNews";
import WriterIndex from "./dashboard/pages/WriterIndex";
import { useContext } from "react";
import StoreContext from "./context/storeContext";
import EditWriter from "./dashboard/pages/EditWriter";
import EditNews from "./dashboard/pages/EditNews";

function App() {
  const { store } = useContext(StoreContext);

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/login" replace />} />
        <Route path="/login" element={<Login />} />
        <Route path="/dashboard" element={<ProtectDashboard />}>
          <Route path="" element={<MainLayout />}>
            <Route
              path=""
              element={
                store.userInfo.role === "admin" ? (
                  <Navigate to="/dashboard/admin" />
                ) : (
                  <Navigate to="/dashboard/writer" />
                )
              }
            />
            <Route path="unable-access" element={<Unable />} />

            <Route path="profile" element={<Profile />} />
            <Route path="news" element={<News />} />

            <Route path="" element={<ProtectRole role="admin" />}>
              <Route path="admin" element={<AdminIndex />} />
              <Route path="writer/add" element={<AddWriter />} />
              <Route path="writers" element={<Writers />} />
              <Route path="writer/edit/:id" element={<EditWriter />} />
            </Route>

            <Route path="" element={<ProtectRole role="writer" />}>
              <Route path="writer" element={<WriterIndex />} />
              <Route path="news/create" element={<CreateNews />} />
              <Route path="news/edit/:news_id" element={<EditNews />} />
            </Route>
          </Route>
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
