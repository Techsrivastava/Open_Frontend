import React, { createContext, useState, useEffect } from "react";
import Freecurrencyapi from "@everapi/freecurrencyapi-js";

export const CurrencyContext = createContext();

// Base currency is now INR
const client = new Freecurrencyapi("fca_live_emaum5jc8YhgZeN97O6vE9NBBHplydtmTNW0ZaAY");

export const CurrencyProvider = ({ children }) => {
  const [currency, setCurrency] = useState("INR");
  const [rates, setRates] = useState({ INR: 1 });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    client.call("latest", { base_currency: "INR" }).then((res) => {
      setRates(res.data);
      setLoading(false);
    });
  }, []);

  const changeCurrency = (newCurrency) => {
    setCurrency(newCurrency);
  };

  return (
    <CurrencyContext.Provider value={{ currency, rates, changeCurrency, loading }}>
      {children}
    </CurrencyContext.Provider>
  );
};
