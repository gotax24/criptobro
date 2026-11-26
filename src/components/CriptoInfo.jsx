import FormatNumber, { FormatQuantity } from "../helpers/FormatNumber";
import CambioEmoji from "../helpers/ChangeEmoji";
import RedAndGreen from "../helpers/RedAndGreen";
import { useFavoriteToggle } from "../hooks/useFavoriteToggle";

const CriptoInfo = ({ coin }) => {
  const {
    name,
    symbol,
    current_price,
    price_change_percentage_24h,
    market_cap_rank,
    market_cap,
    total_volume,
    high_24h,
    low_24h,
    circulating_supply,
    total_supply,
    max_supply,
  } = coin;

  const { isFavorite, disabled, error, toggle } = useFavoriteToggle(coin);
  const upperSymbol = symbol?.toUpperCase() ?? "";

  return (
    <div className="info">
      <h1 className="name-info">
        {name} #{market_cap_rank}
      </h1>
      <h2 className="codigo-info">Código: {symbol}</h2>

      <p className="p-info">
        Precio en tiempo real:{" "}
        <span className="number">{FormatNumber(current_price)}</span>
      </p>

      <p className="p-info">
        Cambio de las últimas 24H:{" "}
        <span className={RedAndGreen(price_change_percentage_24h ?? 0)}>
          {price_change_percentage_24h?.toFixed(3) ?? "—"}%
        </span>
        {CambioEmoji(price_change_percentage_24h ?? 0)}
      </p>

      <p className="p-info">
        Máximo 24H:{" "}
        <span className="number">
          {high_24h != null ? FormatNumber(high_24h) : "—"}
        </span>
      </p>

      <p className="p-info">
        Mínimo 24H:{" "}
        <span className="number">
          {low_24h != null ? FormatNumber(low_24h) : "—"}
        </span>
      </p>

      <p className="p-info">
        Market Cap: <span className="number">{FormatNumber(market_cap)}</span>
      </p>

      <p className="p-info">
        Volumen 24H:{" "}
        <span className="number">{FormatNumber(total_volume)}</span>
      </p>

      <p className="p-info">
        Suministro circulante:{" "}
        <span className="number">
          {circulating_supply != null
            ? `${FormatQuantity(circulating_supply)} ${upperSymbol}`
            : "—"}
        </span>
      </p>

      <p className="p-info">
        Suministro total:{" "}
        <span className="number">
          {total_supply != null
            ? `${FormatQuantity(total_supply)} ${upperSymbol}`
            : "—"}
        </span>
      </p>

      <p className="p-info">
        Suministro máximo:{" "}
        <span className="number">
          {max_supply != null
            ? `${FormatQuantity(max_supply)} ${upperSymbol}`
            : "—"}
        </span>
      </p>

      <div className="favorito-detalle">
        <button
          type="button"
          className={`btn-favorito-detalle ${isFavorite ? "is-favorite" : ""}`}
          onClick={toggle}
          disabled={disabled}
        >
          {isFavorite ? "★ En tus favoritos" : "☆ Agregar a favoritos"}
        </button>
        {error && (
          <p className="error" role="alert">
            {error}
          </p>
        )}
      </div>
    </div>
  );
};

export default CriptoInfo;
