import { NavLink, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { useAuthStore } from "../stores/authStore";
import { useTheme } from "../hooks/useTheme";
import ThemeToggle from "./ThemeToggle";
import "../css/menu.css";

const Menu = () => {
  const session = useAuthStore((s) => s.session);
  const profile = useAuthStore((s) => s.profile);
  const loading = useAuthStore((s) => s.loading);
  const signOut = useAuthStore((s) => s.signOut);

  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const VITE_NAME = import.meta.env.VITE_NAME_PAGE ?? "CriptoBro";
  const { theme } = useTheme();
  const logoSrc = theme === "dark" ? "/logo-white.svg" : "/logo-black.svg";
  const [menuOpen, setMenuOpen] = useState(false);

  const signOutSession = async () => {
    setMenuOpen(false);
    navigate("/");
    await signOut();
    queryClient.removeQueries({ queryKey: ["favorites"] });
  };

  const toggleMenu = () => {
    setMenuOpen((prev) => !prev);
  };

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "auto";
    return () => {
      document.body.style.overflow = "auto";
    };
  }, [menuOpen]);

  useEffect(() => {
    if (!menuOpen) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
      }
    };

    const mediaQuery = window.matchMedia("(min-width: 869px)");
    const handleViewportChange = (event) => {
      if (event.matches) {
        setMenuOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    mediaQuery.addEventListener("change", handleViewportChange);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      mediaQuery.removeEventListener("change", handleViewportChange);
    };
  }, [menuOpen]);

  return (
    <header className="main-menu">
      <NavLink
        to="/"
        className="logo-title-container"
        onClick={() => setMenuOpen(false)}
      >
        <img className="logo-menu" src={logoSrc} alt="" />
        <span className="tittle-menu">{VITE_NAME}</span>
      </NavLink>

      <button
        type="button"
        className={`hamburger-menu ${menuOpen ? "open" : ""}`}
        onClick={toggleMenu}
        aria-label={menuOpen ? "Cerrar menú" : "Abrir menú"}
        aria-expanded={menuOpen}
      >
        <div className="hamburger-icon">
          <span></span>
          <span></span>
          <span></span>
        </div>
      </button>

      <nav
        className={`nav-menu ${menuOpen ? "active" : ""}`}
        aria-label="Navegación principal"
      >
        <ul>
          <li className="item-nav">
            <NavLink to="/" end onClick={() => setMenuOpen(false)}>
              Inicio
            </NavLink>
          </li>
          <li className="item-nav">
            <NavLink to="/criptomonedas" onClick={() => setMenuOpen(false)}>
              Lista de criptos
            </NavLink>
          </li>

          {session && (
            <>
              <li className="item-nav">
                <NavLink to="/favoritos" onClick={() => setMenuOpen(false)}>
                  Favoritos
                </NavLink>
              </li>
              <li className="item-nav">
                <NavLink to="/perfil" onClick={() => setMenuOpen(false)}>
                  Perfil de {profile?.full_name ?? "Usuario"}
                </NavLink>
              </li>
            </>
          )}

          <li className="item-nav theme-toggle-item">
            <ThemeToggle />
          </li>

          {!loading && (
            <li className="item-nav">
              {session ? (
                <button
                  type="button"
                  className="logout-button"
                  onClick={signOutSession}
                >
                  Cerrar sesión
                </button>
              ) : (
                <NavLink to="/login" onClick={() => setMenuOpen(false)}>
                  Iniciar sesión
                </NavLink>
              )}
            </li>
          )}
        </ul>
      </nav>
    </header>
  );
};

export default Menu;
