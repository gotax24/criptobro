import { Link } from "react-router-dom";
import { useFavorites, useRemoveFavorite } from "../api/favorites";
import { useCoins } from "../api/coin";
import FormatNumber from "../helpers/FormatNumber";
import Loading from "./Loading";
import "../css/favorites.css";

const Favorites = () => {
  const { data: favorites, isLoading, error } = useFavorites();
  const { data: coins } = useCoins();
  const {
    mutate: removeFavorite,
    isPending: removing,
    variables: removingId,
    error: removeError,
  } = useRemoveFavorite();

  if (isLoading) return <Loading />;

  if (error) {
    return (
      <main className="favoritos-error">
        <p className="favoritos-error-message" role="alert">
          Error al cargar tus favoritos: {error.message}
        </p>
      </main>
    );
  }

  if (!favorites || favorites.length === 0) {
    return (
      <main className="container-favoritos">
        <header className="favoritos-header">
          <h1 className="titulo-favoritos">Mis Favoritos</h1>
        </header>
        <div className="favoritos-empty">
          <p className="empty-message">
            No tienes criptomonedas favoritas aún. Explora la lista del mercado
            y guarda tus activos con el botón de estrella.
          </p>
          <Link to="/criptomonedas" className="link-ver-criptos">
            Explorar criptomonedas
          </Link>
        </div>
      </main>
    );
  }

  const coinsById = new Map((coins ?? []).map((coin) => [coin.id, coin]));

  return (
    <main className="container-favoritos">
      <header className="favoritos-header">
        <h1 className="titulo-favoritos">Mis Favoritos</h1>
        <span className="favoritos-count">
          {favorites.length}{" "}
          {favorites.length === 1 ? "activo guardado" : "activos guardados"}
        </span>
      </header>

      {removeError && (
        <p
          className="favoritos-error-message favoritos-mutation-error"
          role="alert"
        >
          No se pudo quitar el favorito: {removeError.message}
        </p>
      )}

      <ul className="lista-favoritos">
        {favorites.map((fav) => {
          const liveCoin = coinsById.get(fav.coin_id);
          const change = liveCoin?.price_change_percentage_24h;
          const isPositive = (change ?? 0) >= 0;

          return (
            <li key={fav.id} className="item-favorito">
              <Link
                to={`/criptomonedas/${fav.coin_id}`}
                className="link-favorito"
              >
                <div className="favorito-identidad">
                  {liveCoin?.image && (
                    <img
                      src={liveCoin.image}
                      alt={fav.coin_name}
                      width="32"
                      height="32"
                      loading="lazy"
                      className="favorito-img"
                    />
                  )}
                  <div className="favorito-meta">
                    <span className="favorito-nombre">{fav.coin_name}</span>
                    <span className="favorito-simbolo">
                      {fav.coin_symbol.toUpperCase()}
                      {liveCoin?.market_cap_rank
                        ? ` · #${liveCoin.market_cap_rank}`
                        : ""}
                    </span>
                  </div>
                </div>

                {liveCoin?.current_price != null && (
                  <div className="favorito-mercado">
                    <span className="favorito-precio">
                      {FormatNumber(liveCoin.current_price)}
                    </span>
                    {change != null && (
                      <span
                        className={`favorito-cambio ${
                          isPositive ? "is-positive" : "is-negative"
                        }`}
                      >
                        {isPositive ? "+" : ""}
                        {change.toFixed(2)}%
                      </span>
                    )}
                  </div>
                )}
              </Link>

              <button
                type="button"
                className="btn-quitar-favorito"
                onClick={() => removeFavorite(fav.id)}
                disabled={removing && removingId === fav.id}
                aria-label={`Quitar ${fav.coin_name} de favoritos`}
              >
                {removing && removingId === fav.id ? "Quitando..." : "Quitar"}
              </button>
            </li>
          );
        })}
      </ul>
    </main>
  );
};

export default Favorites;
