import React, { useContext } from "react";
import { CurrencyContext } from "./CurrencyContext.jsx";

const CurrencySwitcher = () => {
  const { currency, changeCurrency, loading } = useContext(CurrencyContext);

  if (loading) return <span>Loading currencies...</span>;

  return (
    <select value={currency} onChange={(e) => changeCurrency(e.target.value)}>
      <option value="USD">USD</option>
      <option value="INR">INR</option>
      <option value="EUR">EUR</option>
      <option value="GBP">GBP</option>
      <option value="JPY">JPY</option>
      {/* Add more currencies as needed */}
    </select>
  );
};

export default CurrencySwitcher; 