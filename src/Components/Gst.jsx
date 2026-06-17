import React, { useState } from "react";
import "./Gst.css";

const Gst = () => {
  const [amount, setAmount] = useState("");
  const [checkAmount, setCheckAmount] = useState("");
  const [GSTRate, setGSTRate] = useState("");
  const [checkRate, setCheckRate] = useState("");
  const [include, setInclude] = useState(true);
  const [GSTAmount, setGSTAmount] = useState(0);
  const [output, setOutput] = useState(0);
  const [reset, setReset] = useState(false);

  const calculateGST = () => {
    let isvalid = true;

    if (amount.trim() === "") {
      setCheckAmount("Please enter Amount");
      isvalid = false;
    } else if (amount <= 0) {
      setCheckAmount("Please enter amount greater than zero");
      isvalid = false;
    } else {
      setCheckAmount("");
    }

    if (GSTRate == "") {
      setCheckRate("Please choose gst rate");
      isvalid = false;
    } else {
      setCheckRate("");
    }

    if (!isvalid) return;

    let calculation;

    if (include) {
      calculation = amount * (GSTRate / 100);
      setOutput(Number(calculation) + Number(amount));
      setGSTAmount(calculation);
    } else {
      calculation = amount / (1 + GSTRate / 100);
      setOutput(Number(calculation));
      setGSTAmount(amount - Number(calculation));
    }

    setReset(true);

    let cgst = GSTRate / 2;
    let sgst = GSTRate / 2;
  };

  const resetValues = () => {
    setAmount("");
    setGSTRate("");
    setInclude(true);
    setReset(false);
    setOutput(0);
    setGSTAmount(0);
  };

  return (
    <div className="gst-container">
      <div className="gst-card">
        <h1 className="gst-author">
          Created by Meet Patadiya
          <span className="gst-email">
            {" "}
            | Email : meetpatdiya9@gmail.com
          </span>
        </h1>

        <h2 className="gst-title">GST Calculator</h2>

        <div className="gst-field">
          <label className="gst-label">Enter Amount</label>

          <input
            className="gst-input"
            type="number"
            value={amount}
            onChange={(e) => {
              setAmount(e.target.value);
              setReset(false);
            }}
            placeholder="Enter amount"
          />

          {checkAmount && (
            <p className="gst-error">
              {checkAmount}
            </p>
          )}
        </div>

        <div className="gst-field">
          <label className="gst-label">Select GST Rate</label>

          <select
            className="gst-select"
            value={GSTRate}
            onChange={(e) => {
              setGSTRate(e.target.value);
              setReset(false);
            }}
          >
            <option value="">Please choose from this</option>
            <option value="5">5%</option>
            <option value="12">12%</option>
            <option value="18">18%</option>
            <option value="28">28%</option>
          </select>

          {checkRate && (
            <p className="gst-error">
              {checkRate}
            </p>
          )}
        </div>

        <div className="gst-field">
          <p className="gst-label">GST Type</p>

          <div className="gst-radio-group">
            <label className="gst-radio-label">
              <input
                type="radio"
                name="hey"
                value="true"
                checked={include === true}
                onChange={() => {
                  setInclude(true);
                  setReset(false);
                }}
              />
              GST Not Included
            </label>

            <label className="gst-radio-label">
              <input
                type="radio"
                name="hey"
                value="false"
                checked={include === false}
                onChange={() => {
                  setInclude(false);
                  setReset(false);
                }}
              />
              GST Already Included
            </label>
          </div>
        </div>

        <div className="gst-btn-group">
          <button
            className="gst-btn calculate-btn"
            onClick={calculateGST}
          >
            Calculate
          </button>

          <button
            className="gst-btn reset-btn"
            onClick={resetValues}
          >
            Reset
          </button>
        </div>

        {reset && (
          <div className="gst-result">
            <h3 className="result-title">Calculation Result</h3>

            <p>
              <strong>Original Amount:</strong> ₹{amount}
            </p>

            {include ? (
              <p>
                <strong>Total Amount:</strong> ₹{output.toFixed(2)}
              </p>
            ) : (
              <p>
                <strong>Base Amount:</strong> ₹{output.toFixed(2)}
              </p>
            )}

            <p>
              <strong>GST Rate:</strong> {GSTRate}%
            </p>

            <p>
              <strong>GST Amount:</strong> ₹{GSTAmount.toFixed(2)}
            </p>

            <p>
              <strong>CGST:</strong> ₹{(GSTAmount / 2).toFixed(2)}
            </p>

            <p>
              <strong>SGST:</strong> ₹{(GSTAmount / 2).toFixed(2)}
            </p>
          </div>
        )}

        <div className="gst-footer">
          <a
            className="gst-link"
            href="https://digitalheroesco.com"
            target="_blank"
            rel="noreferrer"
          >
            Built for Digital Heroes
          </a>
        </div>
      </div>
    </div>
  );
};

export default Gst;