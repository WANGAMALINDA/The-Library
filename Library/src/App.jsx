import { useEffect, useState } from "react";
import Home from "./pages/Home";
import Menu from "./pages/Menu";
import About from "./pages/About";
import Contact from "./pages/Contact";

// Minimal path-based router so all 4 pages work with plain <a href> links
// and the browser back/forward buttons, without adding a router dependency.
const routes = {
  "/": Home,
  "/menu": Menu,
  "/about": About,
  "/contact": Contact,
};

export default function App() {
  const [path, setPath] = useState(window.location.pathname);

  useEffect(() => {
    const onClick = (e) => {
      const anchor = e.target.closest("a");
      if (!anchor) return;
      const href = anchor.getAttribute("href");
      if (!href || !href.startsWith("/")) return;
      e.preventDefault();
      window.history.pushState({}, "", href);
      setPath(href);
      window.scrollTo(0, 0);
    };
    const onPop = () => setPath(window.location.pathname);

    document.addEventListener("click", onClick);
    window.addEventListener("popstate", onPop);
    return () => {
      document.removeEventListener("click", onClick);
      window.removeEventListener("popstate", onPop);
    };
  }, []);

  const Page = routes[path] || Home;
  return <Page />;
}
