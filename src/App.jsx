import React, { useEffect, useState } from "react";
import Portfolio from "./Portfolio";
import ProjectDetail from "./ProjectDetail";

/* Minimal hash router — no library needed for two route shapes:
     "" / "#about" etc.        -> homepage (existing in-page scrolling)
     "#/project/<slug>"        -> project case-study page
   Hash-based routing needs no server rewrite rules, so it works
   as-is on GitHub Pages project sites. */
function parseRoute(hash) {
  const m = hash.match(/^#\/project\/([\w-]+)/);
  return m ? { name: "project", slug: m[1] } : { name: "home" };
}

export default function App() {
  const [route, setRoute] = useState(() => parseRoute(window.location.hash));

  useEffect(() => {
    const onHashChange = () => setRoute(parseRoute(window.location.hash));
    window.addEventListener("hashchange", onHashChange);
    return () => window.removeEventListener("hashchange", onHashChange);
  }, []);

  if (route.name === "project") {
    return <ProjectDetail slug={route.slug} />;
  }
  return <Portfolio />;
}
