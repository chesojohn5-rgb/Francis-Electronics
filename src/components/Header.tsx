import { ArrowUpRight, Menu, X, Zap } from "lucide-react";
import { useEffect, useState } from "react";
import { pageLinks, type PageId } from "../data/navigation";

type Props = {
  currentPage: PageId;
};

export function Header({ currentPage }: Props) {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (!menuOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="site-header">
      <div className="header-inner page-width">
        <a className="brand" href="index.html" onClick={closeMenu} aria-label="Francis Electrical & Electronics home">
          <span className="brand-mark"><Zap size={21} fill="currentColor" strokeWidth={2.2} /></span>
          <span className="brand-name">Francis Electrical<span>&amp; Electronics</span></span>
        </a>
        <button
          className="menu-toggle"
          type="button"
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={menuOpen}
          aria-controls="primary-navigation"
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? <X size={23} /> : <Menu size={23} />}
        </button>
        <nav
          className={`main-nav${menuOpen ? " is-open" : ""}`}
          id="primary-navigation"
          aria-label="Main navigation"
        >
          <div className="mobile-nav-brand">
            <span className="brand-mark"><Zap size={19} fill="currentColor" /></span>
            <span>Explore</span>
          </div>
          {pageLinks.map(({ id, label, href }) => (
            <a
              className="nav-link"
              href={href}
              key={id}
              aria-current={currentPage === id ? "page" : undefined}
              onClick={closeMenu}
            >
              {label}
            </a>
          ))}
          <a className="button button-nav" href="contact.html" onClick={closeMenu}>
            Get a quote <ArrowUpRight size={16} />
          </a>
        </nav>
      </div>
    </header>
  );
}
