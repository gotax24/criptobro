import { useState } from "react";
import { useCoins } from "../api/coin";
import Element from "./Element";
import Loading from "./Loading";
import "../css/Cuadricula.css";

function LayoutCrypto() {
  const { data: coins, isLoading, error } = useCoins();
  const [search, setSearch] = useState("");

  if (isLoading) return <Loading />;

  if (error) {
    return (
      <div className="container">
        <p className="error-message">Error: {error.message}</p>
      </div>
    );
  }

  const normalizedQuery = search.trim().toLowerCase();
  const totalCount = coins?.length ?? 0;
  const filteredCoins = normalizedQuery
    ? (coins ?? []).filter(
        (coin) =>
          coin.name.toLowerCase().includes(normalizedQuery) ||
          coin.symbol.toLowerCase().includes(normalizedQuery),
      )
    : (coins ?? []);

  return (
    <main className="cuadricula-page">
      <header className="cuadricula-header">
        <div className="cuadricula-title-row">
          <h1 className="titulo-cuadricula">Lista de Criptomonedas</h1>
          <span className="cuadricula-count">
            {normalizedQuery
              ? `${filteredCoins.length} de ${totalCount} activos`
              : `${totalCount} activos`}
          </span>
        </div>

        <div className="cuadricula-search-bar">
          <input
            type="search"
            className="input-search-cripto"
            placeholder="Filtrar por nombre o símbolo (ej. Bitcoin, BTC, Solana)..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            aria-label="Filtrar criptomonedas por nombre o símbolo"
          />
          {search && (
            <button
              type="button"
              className="btn-clear-search"
              onClick={() => setSearch("")}
            >
              Limpiar
            </button>
          )}
        </div>
      </header>

      {filteredCoins.length === 0 ? (
        <div className="cuadricula-empty" role="status">
          <p className="cuadricula-empty-text">
            No encontramos criptomonedas que coincidan con &laquo;{search}
            &raquo;.
          </p>
          <button
            type="button"
            className="btn-reset-search"
            onClick={() => setSearch("")}
          >
            Mostrar las {totalCount} criptomonedas
          </button>
        </div>
      ) : (
        <div className="container">
          {filteredCoins.map((coin) => (
            <Element key={coin.id} coin={coin} />
          ))}
        </div>
      )}
    </main>
  );
}

export default LayoutCrypto;
