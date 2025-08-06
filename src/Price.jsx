import React, { useContext } from "react";
import { CurrencyContext } from "./CurrencyContext.jsx";

const Price = ({ amountINR }) => {
  const { currency, rates, loading } = useContext(CurrencyContext);
  if (loading) return <span>Loading price...</span>;
  // Convert INR to USD, then USD to selected currency
  const inUSD = amountINR / (rates["INR"] || 1);
  const converted = (inUSD * (rates[currency] || 1)).toFixed(2);
  return (
    <span>
      {currency} {converted}
    </span>
  );
};

export default Price; 