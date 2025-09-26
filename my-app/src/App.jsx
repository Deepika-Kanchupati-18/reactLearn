import { BrowserRouter, Routes, Route } from "react-router-dom";
import LoginPage from "./components/auth/LoginPage";
import SignupPage from "./components/auth/SignupPage";
import NavBar from "./components/common/NavBar";
import SideBar from "./components/common/SideBar";
import Footer from "./components/common/Footer";
import Dashboard from "./components/admin/Dashboard";
import ProductsList from "./components/products/ProductsList";
import AddProduct from "./components/products/AddProduct";
import UpdateProduct from "./components/products/UpdateProduct";
import UsersList from "./components/users/UsersList";
import AddUser from "./components/users/AddUser";
import ProtectedRoute from "./ProtectedRoute";
import "./App.css";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LoginPage />} />
        <Route path="/signup" element={<SignupPage />} />
        
        {/* Protected routes with the main layout */}
        <Route path="/dashboard" element={
          <ProtectedRoute>
            <div className="app-container-v2">
              <NavBar />
              <div className="main-layout-content">
                <SideBar />
                <main className="main-content">
                  <Dashboard />
                </main>
              </div>
              <Footer />
            </div>
          </ProtectedRoute>
        } />
        <Route path="/products" element={
           <ProtectedRoute>
            <div className="app-container-v2">
              <NavBar />
              <div className="main-layout-content">
                <SideBar />
                <main className="main-content">
                  <ProductsList />
                </main>
              </div>
              <Footer />
            </div>
          </ProtectedRoute>
        } />
         <Route path="/add-product" element={
           <ProtectedRoute>
            <div className="app-container-v2">
              <NavBar />
              <div className="main-layout-content">
                <SideBar />
                <main className="main-content">
                  <AddProduct />
                </main>
              </div>
              <Footer />
            </div>
          </ProtectedRoute>
        } />
        <Route path="/products/edit/:id" element={
           <ProtectedRoute>
            <div className="app-container-v2">
              <NavBar />
              <div className="main-layout-content">
                <SideBar />
                <main className="main-content">
                  <UpdateProduct />
                </main>
              </div>
              <Footer />
            </div>
          </ProtectedRoute>
        } />
        <Route path="/users" element={
           <ProtectedRoute>
            <div className="app-container-v2">
              <NavBar />
              <div className="main-layout-content">
                <SideBar />
                <main className="main-content">
                  <UsersList />
                </main>
              </div>
              <Footer />
            </div>
          </ProtectedRoute>
        } />
        <Route path="/add-user" element={
           <ProtectedRoute>
            <div className="app-container-v2">
              <NavBar />
              <div className="main-layout-content">
                <SideBar />
                <main className="main-content">
                  <AddUser />
                </main>
              </div>
              <Footer />
            </div>
          </ProtectedRoute>
        } />
      </Routes>
    </BrowserRouter>
  );
}

export default App;