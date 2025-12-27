import React, { useState } from "react";
import Input from "../ui/Input";
import Button from "../ui/Button";

const CreditCardForm = ({ onSubmit, isLoading, total }) => {
  const [cardData, setCardData] = useState({
    holder: "",
    number: "",
    expiry: "",
    cvc: "",
  });

  // Auto-format Credit Card Number with spaces
  const handleNumberChange = (e) => {
    const val = e.target.value.replace(/\D/g, "").substring(0, 16);
    const parts = [];
    for (let i = 0, len = val.length; i < len; i += 4) {
      parts.push(val.substring(i, i + 4));
    }
    setCardData({ ...cardData, number: parts.join(" ") });
  };

  const handleExpiryChange = (e) => {
    let val = e.target.value.replace(/\D/g, "").substring(0, 4);
    if (val.length >= 3) {
      val = `${val.substring(0, 2)}/${val.substring(2, 4)}`;
    }
    setCardData({ ...cardData, expiry: val });
  };

  return (
    <div className="p-6 border shadow-2xl bg-gradient-to-br from-gray-900 to-black rounded-xl border-zenkai-border">
      <div className="flex items-center justify-between mb-6">
        <h3 className="font-bold tracking-wider text-white">CREDIT CARD</h3>
        <div className="flex gap-2">
          {/* Visual Icons for trust */}
          <div className="w-8 h-5 rounded bg-white/10"></div>
          <div className="w-8 h-5 rounded bg-white/10"></div>
        </div>
      </div>

      <div className="space-y-4">
        <Input
          label="Cardholder Name"
          placeholder="JIN SUNG"
          value={cardData.holder}
          onChange={(e) => setCardData({ ...cardData, holder: e.target.value })}
        />

        <div>
          <label className="block mb-2 text-sm font-medium text-zenkai-muted">
            Card Number
          </label>
          <input
            type="text"
            placeholder="0000 0000 0000 0000"
            className="w-full px-4 py-3 font-mono tracking-widest text-white border rounded bg-zenkai-dark border-zenkai-border focus:outline-none focus:border-zenkai-highlight"
            value={cardData.number}
            onChange={handleNumberChange}
            maxLength="19"
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block mb-2 text-sm font-medium text-zenkai-muted">
              Expiry Date
            </label>
            <input
              type="text"
              placeholder="MM/YY"
              className="w-full px-4 py-3 text-center text-white border rounded bg-zenkai-dark border-zenkai-border focus:outline-none focus:border-zenkai-highlight"
              value={cardData.expiry}
              onChange={handleExpiryChange}
              maxLength="5"
            />
          </div>
          <Input
            label="CVC"
            placeholder="123"
            type="password"
            maxLength="3"
            value={cardData.cvc}
            onChange={(e) => setCardData({ ...cardData, cvc: e.target.value })}
          />
        </div>
      </div>

      <Button
        className="w-full mt-6 bg-gradient-to-r from-zenkai-highlight to-teal-600 hover:from-teal-400 hover:to-teal-500"
        onClick={() => onSubmit(cardData)}
        disabled={isLoading}
      >
        {isLoading
          ? "Processing Secure Payment..."
          : `Pay $${total.toFixed(2)}`}
      </Button>

      <p className="flex items-center justify-center gap-1 mt-4 text-xs text-center text-zenkai-muted">
        🔒 256-bit SSL Secure Encrypted Payment
      </p>
    </div>
  );
};

export default CreditCardForm;
