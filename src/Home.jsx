import { Link } from "react-router-dom";
import { useCoins } from "./api/coin";
import { useAuthStore } from "./stores/authStore";
import FormatNumber from "./helpers/FormatNumber";
import "./Home.css";

const SKELETON_SLOTS = [1, 2, 3, 4];

const Home = () => {
  const VITE_NAME = import.meta.env.VITE_NAME_PAGE ?? "CriptoBro";
  const session = useAuthStore((s) => s.session);
  const authLoading = useAuthStore((s) => s.loading);
  const { data: coins, isLoading, error } = useCoins();

  const topCoins = coins?.slice(0, 4) ?? [];

  return (
    <main className="home-content">
      <header className="home-hero">
        <h1 className="title-home">
          Seguimiento del mercado cripto en tiempo real con {VITE_NAME}
        </h1>
        <p className="home-lead">
          Consulta cotizaciones en vivo, capitalización de mercado y gráficas
          históricas de los <span className="mono">100</span> activos digitales
          más relevantes con datos directos de CoinGecko.
        </p>
        <div className="home-actions">
          <Link className="link-home" to="/criptomonedas">
            Explorar las 100 criptomonedas
          </Link>
          {!authLoading && (
            <Link
              className="link-home-secondary"
              to={session ? "/favoritos" : "/login"}
            >
              {session ? "Ver mis favoritos" : "Guardar favoritos en mi cuenta"}
            </Link>
          )}
        </div>
      </header>

      <section className="home-market" aria-labelledby="home-market-title">
        <div className="home-market-header">
          <h2 id="home-market-title" className="sub-title">
            Principales activos por capitalización
          </h2>
          <Link className="home-text-link" to="/criptomonedas">
            Ver ranking completo
          </Link>
        </div>

        {error ? (
          <div className="market-feedback" role="status">
            <p className="market-feedback-text">
              No se pudo cargar la vista previa del mercado en este momento.
            </p>
            <Link className="home-text-link" to="/criptomonedas">
              Ir a la lista de criptomonedas
            </Link>
          </div>
        ) : (
          <div className="market-ledger" aria-busy={isLoading}>
            {isLoading
              ? SKELETON_SLOTS.map((slot) => (
                  <div
                    key={slot}
                    className="market-cell is-loading"
                    aria-hidden="true"
                  >
                    <div className="skeleton-line skeleton-title" />
                    <div className="skeleton-line skeleton-price" />
                  </div>
                ))
              : topCoins.map((coin) => {
                  const change = coin.price_change_percentage_24h ?? 0;
                  const isPositive = change >= 0;

                  return (
                    <Link
                      key={coin.id}
                      to={`/criptomonedas/${coin.id}`}
                      className="market-cell"
                    >
                      <div className="market-cell-top">
                        <div className="market-coin">
                          <img
                            src={coin.image}
                            alt={coin.name}
                            width="28"
                            height="28"
                            loading="lazy"
                            className="market-coin-img"
                          />
                          <div className="market-coin-meta">
                            <span className="market-coin-name">
                              {coin.name}
                            </span>
                            <span className="market-coin-symbol">
                              {coin.symbol}
                            </span>
                          </div>
                        </div>
                        <span className="market-coin-rank">
                          #{coin.market_cap_rank}
                        </span>
                      </div>

                      <div className="market-cell-bottom">
                        <span className="market-coin-price">
                          {FormatNumber(coin.current_price)}
                        </span>
                        <span
                          className={`market-coin-change ${
                            isPositive ? "is-positive" : "is-negative"
                          }`}
                        >
                          {isPositive ? "+" : ""}
                          {change.toFixed(2)}%
                        </span>
                      </div>
                    </Link>
                  );
                })}
          </div>
        )}
      </section>

      <section className="home-editorial" aria-labelledby="home-concept-title">
        <div className="home-editorial-prose">
          <h2 id="home-concept-title" className="sub-title">
            ¿Qué son las criptomonedas?
          </h2>
          <p className="p-home">
            Las criptomonedas son una forma de dinero digital diseñada para
            funcionar sin intermediarios. A diferencia de las divisas
            tradicionales (como el dólar o el euro), que son emitidas y
            reguladas por bancos centrales, los activos criptográficos operan en
            redes descentralizadas donde ningún gobierno o institución tiene el
            control absoluto.
          </p>
          <p className="p-home">
            Esta autonomía es posible gracias a la tecnología{" "}
            <strong>blockchain</strong> (cadena de bloques): un libro de
            contabilidad público y distribuido que verifica y registra cada
            transacción de manera criptográfica, transparente e inmutable.
            Activos como Bitcoin y Ethereum lideran este ecosistema financiero.
          </p>
        </div>

        <dl className="home-specs">
          <div className="home-spec-row">
            <dt className="home-spec-term">Cotización en tiempo real</dt>
            <dd className="home-spec-desc">
              Precios actualizados en dólares (<span className="mono">USD</span>
              ), variación porcentual de <span className="mono">24h</span> y
              ranking de las <span className="mono">100</span> monedas con mayor
              capitalización.
            </dd>
          </div>
          <div className="home-spec-row">
            <dt className="home-spec-term">
              Historial y gráficas interactivas
            </dt>
            <dd className="home-spec-desc">
              Análisis visual de la evolución de precios por activo con
              intervalos configurables desde <span className="mono">1</span> día
              hasta <span className="mono">365</span> días.
            </dd>
          </div>
          <div className="home-spec-row">
            <dt className="home-spec-term">Watchlist sincronizada</dt>
            <dd className="home-spec-desc">
              Guarda y administra tus criptomonedas favoritas en la nube con tu
              cuenta personal respaldada por Supabase.
            </dd>
          </div>
        </dl>
      </section>
    </main>
  );
};

export default Home;
