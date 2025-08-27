import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import { Provider } from 'react-redux';
import { store } from './store';
import Home from './pages/Home';
import PostDetail from './pages/PostDetail';
import CreateEdit from './pages/CreateEdit';
import Login from './pages/Login';
import Register from './pages/Register';
import Profile from './pages/Profile';
import Admin from './pages/Admin';
import ProtectedRoute from './components/ProtectedRoute';

function Nav() {
  return (
    <nav className="navbar">
      <div className="navbar-inner">
        <Link className="nav-link" to="/">Home</Link>
        <Link className="nav-link" to="/create">Write</Link>
        <Link className="nav-link" to="/profile">Profile</Link>
        <Link className="btn btn-secondary ml-auto" to="/login">Login</Link>
      </div>
    </nav>
  );
}

export default function App(){
  return (
    <Provider store={store}>
      <BrowserRouter>
        <Nav />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/post/:slug" element={<PostDetail />} />
          <Route path="/create" element={<ProtectedRoute><CreateEdit /></ProtectedRoute>} />
          <Route path="/profile" element={<ProtectedRoute><Profile /></ProtectedRoute>} />
          <Route path="/admin" element={<ProtectedRoute role="admin"><Admin /></ProtectedRoute>} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
        </Routes>
      </BrowserRouter>
    </Provider>
  );
}
