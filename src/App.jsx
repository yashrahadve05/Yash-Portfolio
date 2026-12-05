import { useEffect } from "react";
import {
  BrowserRouter,
  Link,
  Routes,
  Route,
  useLocation,
} from "react-router-dom";
import { ThemeProvider } from "@/components/ThemeProvider";
import "@/styles/portfolio.css";
import { Navbar } from "@/layout/Navbar";
import { PortfolioHome } from "@/pages/PortfolioHome";
import { Footer } from "./layout/Footer";
import { ProjectsPage } from "@/pages/ProjectsPage";

const Home = PortfolioHome;

function RouteScroll() {
  const { pathname, hash, key } = useLocation();
  useEffect(() => {
    const timer = requestAnimationFrame(() => {
      if (hash) {
        const section = document.getElementById(hash.slice(1));
        if (section) {
          section.scrollIntoView({ behavior: "instant" });
          section.setAttribute("tabindex", "-1");
          section.focus({ preventScroll: true });
        }
      } else window.scrollTo({ top: 0, behavior: "instant" });
    });
    return () => cancelAnimationFrame(timer);
  }, [pathname, hash, key]);
  return null;
}

function EmptyPage({ title, children }) {
  return (
    <section className="empty-page wrap">
      <p className="eyebrow">Yash Kumar Rahadve</p>
      <h1>{title}</h1>
      <p>{children}</p>
      <Link className="button" to="/">
        Back to portfolio
      </Link>
    </section>
  );
}

function App() {
  return (
    <ThemeProvider>
      <BrowserRouter>
        <RouteScroll />
        <div className="app-shell">
          <Navbar />
          <a className="skip-link" href="#main-content">
            Skip to content
          </a>
          <main id="main-content" tabIndex={-1}>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route
                path="/editorial"
                element={
                  <EmptyPage title="Notes & explorations.">
                    Writing will appear here when it’s ready. In the meantime,
                    explore my projects.
                  </EmptyPage>
                }
              />
              <Route path="/projects" element={<ProjectsPage />} />
              <Route
                path="*"
                element={
                  <EmptyPage title="Page not found.">
                    This page doesn’t exist. Let’s get you back to the
                    portfolio.
                  </EmptyPage>
                }
              />
            </Routes>
          </main>
          <Footer />
        </div>
      </BrowserRouter>
    </ThemeProvider>
  );
}

export default App;
