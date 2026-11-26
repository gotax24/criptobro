const FormatNumber = (numero) => {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 3,
    maximumFractionDigits: 3,
  }).format(numero);
};

export const FormatQuantity = (numero) => {
  return new Intl.NumberFormat("en-US", {
    maximumFractionDigits: 0,
  }).format(numero);
};

export default FormatNumber;
