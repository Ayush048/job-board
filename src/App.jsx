import { BrowserRouter, Routes, Route, NavLink } from "react-router-dom";
import ApiInfo from "./components/ApiInfo.jsx";
import LoadMorePage from "./pages/LoadMorePage.jsx";
import InfiniteScrollPage from "./pages/InfiniteScrollPage.jsx";

function navLinkClass({ isActive }) {
  return isActive ? "app-nav-link active" : "app-nav-link";
}

function Layout({ children }) {
  return (
    <div>
      <header className="app-header">
        <div className="app-header-left">
          <h2>Hacker News Jobs Board</h2>
          <nav className="app-nav" aria-label="Pagination mode">
            <NavLink to="/" end className={navLinkClass}>
              Load More
            </NavLink>
            <NavLink to="/infinite" className={navLinkClass}>
              Infinite Scroll
            </NavLink>
          </nav>
        </div>
        <ApiInfo />
      </header>
      {children}
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Layout>
        <Routes>
          <Route path="/" element={<LoadMorePage />} />
          <Route path="/infinite" element={<InfiniteScrollPage />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  );
}
