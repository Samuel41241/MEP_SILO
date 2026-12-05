// pages/Dev/DevIndex.jsx
import { Link } from "react-router-dom";

const previews = [
  { path: "/", label: "Home page (full)" },
  { path: "/dev/header", label: "Header" },
  { path: "/dev/hero", label: "HeroSection" },
  { path: "/dev/playbtn", label: "PlayBtn" },
  { path: "/dev/footer", label: "Footer" },
];

function DevIndex() {
  return (
    <ul>
      {previews.map((p) => (
        <li key={p.path}>
          <Link to={p.path}>{p.label}</Link>
        </li>
      ))}
    </ul>
  );
}

export default DevIndex;
