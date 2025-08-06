import { CurrencyProvider } from "./CurrencyContext";
import CurrencySwitcher from "./CurrencySwitcher.jsx";
import Price from "./Price";

function App() {
  return (
    <CurrencyProvider>
      <div style={{ padding: 20 }}>
        <h2>Currency Switcher Demo</h2>
        <CurrencySwitcher />
        <div style={{ marginTop: 20 }}>
          <p>Product 1: <Price amountINR={100} /></p>
          <p>Product 2: <Price amountINR={49.99} /></p>
        </div>
      </div>
    </CurrencyProvider>
  );
} 