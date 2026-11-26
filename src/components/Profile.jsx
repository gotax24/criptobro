import { useState } from "react";
import { Link } from "react-router-dom";
import { useAuthStore } from "../stores/authStore";
import { useFavorites } from "../api/favorites";
import Loading from "./Loading";
import "../css/perfil.css";

const PROVIDER_LABELS = {
  google: "Google OAuth",
  github: "GitHub OAuth",
  email: "Correo y contraseña",
};

const Profile = () => {
  const session = useAuthStore((s) => s.session);
  const profile = useAuthStore((s) => s.profile);
  const loading = useAuthStore((s) => s.loading);
  const { data: favorites } = useFavorites();
  const [failedAvatarUrl, setFailedAvatarUrl] = useState(null);

  if (loading) return <Loading />;

  const email = session?.user?.email ?? "Sin correo";
  const fullName = profile?.full_name ?? "Usuario";
  const avatarUrl = profile?.avatar_url;
  const effectiveAvatar =
    avatarUrl && avatarUrl !== failedAvatarUrl ? avatarUrl : "/profile.svg";

  const rawProvider = session?.user?.app_metadata?.provider ?? "email";
  const providerLabel = PROVIDER_LABELS[rawProvider] ?? rawProvider;
  const favoritesCount = favorites?.length ?? 0;

  return (
    <main className="perfil-page">
      <section className="container-perfil" aria-labelledby="perfil-heading">
        <div className="perfil-header">
          <div className="perfil-avatar-wrapper">
            <img
              className="img-perfil"
              src={effectiveAvatar}
              alt={`Foto de perfil de ${fullName}`}
              width="88"
              height="88"
              onError={() => {
                if (avatarUrl) setFailedAvatarUrl(avatarUrl);
              }}
            />
          </div>

          <div className="perfil-identidad">
            <h1 id="perfil-heading" className="name-perfil">
              {fullName}
            </h1>
            <p className="correo-perfil">{email}</p>
          </div>
        </div>

        <dl className="perfil-specs">
          <div className="perfil-spec-row">
            <dt className="perfil-spec-label">Método de acceso</dt>
            <dd className="perfil-spec-value">{providerLabel}</dd>
          </div>

          <div className="perfil-spec-row">
            <dt className="perfil-spec-label">Activos en favoritos</dt>
            <dd className="perfil-spec-value">
              <Link to="/favoritos" className="perfil-link-favoritos">
                <span className="mono">{favoritesCount}</span>{" "}
                {favoritesCount === 1 ? "criptomoneda" : "criptomonedas"}
              </Link>
            </dd>
          </div>

          <div className="perfil-spec-row">
            <dt className="perfil-spec-label">Seguridad de datos</dt>
            <dd className="perfil-spec-value">Row Level Security (RLS)</dd>
          </div>
        </dl>

        <p className="nota-perfil">
          Tu información de perfil se sincroniza automáticamente con Supabase
          Auth y la tabla <span className="mono">profiles</span>.
        </p>
      </section>
    </main>
  );
};

export default Profile;
