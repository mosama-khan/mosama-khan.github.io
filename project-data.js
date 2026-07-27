const PROJECTS = {
  1: {
    number: '01',
    title: 'Automated FP&A Reporting Engine — AI Variance Commentary',
    tags: ['Python', 'Streamlit', 'Groq API', 'Llama 3.3 70B', 'pandas', 'openpyxl'],
    overview: 'A Python tool that reads a company\'s income statement from Excel, calculates variance analysis, and generates AI-written commentary — automating the manual FP&A variance reporting process into a single-click workflow with a web interface. Built to pair with a manually-built Siemens AG FY2025 Excel FP&A model, created first specifically to validate that the automated output is analytically sound rather than just plausible-sounding text.',
    sections: [
      {
        heading: 'Pipeline Architecture',
        body: 'excel_reader.py searches a sheet for line items by name rather than fixed cell position, so extraction works regardless of exact row layout. variance_calculator.py computes the five calculated subtotal rows (Gross Profit, Operating Income, Income Before Tax, Net Income) and variance/variance % for every line item using the prior period as a budget proxy. narrative_generator.py builds a structured prompt from the variance data and calls the Groq API (Llama 3.3 70B) to generate a six-section commentary, and report_builder.py assembles everything into a timestamped, formatted two-sheet Excel workbook.'
      },
      {
        heading: 'AI Commentary & Prompt Engineering',
        body: 'Groq\'s free Llama 3.3 70B API was chosen deliberately over a frontier model to keep the project fully reproducible at no cost. This required deliberate prompt engineering to prevent the model from fabricating unsupported figures — an earlier prompt version caused it to hallucinate a plausible-looking margin percentage that wasn\'t present in the source data — and to keep commentary analytically deep rather than generic summary language.'
      },
      {
        heading: 'Validation Against a Hand-Built Model',
        body: 'The Excel file used for testing is the same hand-built, full 5-statement FP&A model (Income Statement, Balance Sheet, Cash Flow, Budget vs Actual, Forecast) built manually from Siemens AG\'s FY2025 Consolidated Financial Statements, including hand-written variance commentary. That manual build came first, deliberately, so the AI-generated commentary from this engine could be judged against real analyst reasoning rather than accepted at face value. The engine currently automates only the Income Statement and variance/commentary workflow.'
      }
    ],
    highlights: ['Line-item name matching, not fixed cell position', 'Six-section AI-generated variance commentary', 'Validated against a hand-built Siemens FP&A model', 'Groq Llama 3.3 70B via a one-click Streamlit app'],
    github: 'https://github.com/mosama-khan/fpa-reporting-engine'
  },
  2: {
    number: '02',
    title: 'Smart Soil: IoT-Enabled Parametric Crop Insurance on Blockchain',
    tags: ['Solidity', 'Blockchain', 'IoT', 'Python', 'Ethereum', 'Raspberry Pi', 'Web3'],
    overview: 'A decentralised parametric crop insurance system that reads live soil moisture data from IoT sensors and automatically triggers Ethereum smart contract payouts based on predefined drought and flood thresholds — no manual claims process required. Built with a Raspberry Pi 4, ADS1115 ADC sensor, Solidity smart contract, and Python/Web3.py integration layer.',
    sections: [
      {
        heading: 'System Architecture',
        body: 'Soil moisture readings are collected via an ADS1115 analog-to-digital converter connected to a Raspberry Pi 4 over I2C. Raw sensor values are calibrated and converted to a percentage moisture level. The Python layer processes readings in real time and communicates with a deployed Solidity smart contract on an Ethereum testnet (Ganache) via Web3.py.'
      },
      {
        heading: 'Parametric Trigger Logic',
        body: 'Six risk zones are defined — three drought stages (D1, D2, D3) and three flood stages (F1, F2, F3). Payouts are triggered automatically when a risk zone is sustained for five or more consecutive sensor readings, preventing false positives from momentary fluctuations. Stage severity determines payout size: partial payments at Stage 1 and 2, full payout at Stage 3, after which the contract terminates.'
      },
      {
        heading: 'Smart Contract & Payout Execution',
        body: 'The Solidity contract exposes a reportRisk function that accepts risk type, payout amount in Wei, and stage label. Transactions are signed using the insurance provider private key and broadcast to the network via Web3.py. Each successful payout is recorded on-chain with a transaction hash, providing a fully auditable and tamper-proof claims ledger.'
      }
    ],
    highlights: ['6-stage parametric trigger system', 'Ethereum smart contract payouts', 'Raspberry Pi 4 + ADS1115 sensor', 'Web3.py blockchain integration'],
    github: 'https://github.com/mosama-khan/smart-soil-blockchain-insurance'
  },
  3: {
    number: '03',
    title: 'Nvidia Stock Price Forecasting — Time Series & Monte Carlo',
    tags: ['Python', 'ARIMA', 'Prophet', 'Monte Carlo', 'GBM', 'Time Series'],
    overview: 'A time series forecasting and option pricing pipeline for Nvidia (NVDA) stock built in Python. The project moves from stationarity testing through ARIMA and Facebook Prophet forecasting to Monte Carlo simulation of future price paths and a Monte Carlo-based valuation of a real NVDA call option.',
    sections: [
      {
        heading: 'Stationarity & ARIMA',
        body: 'The raw NVDA price series was non-stationary (ADF p-value = 0.722); after first-order differencing it became stationary (p ≈ 1.5×10⁻²⁷). ARIMA orders were selected via ACF/PACF plots and AIC/BIC comparison, with ARIMA(1,1,1) producing the lowest AIC (3086.9) and BIC (3100.1) among the orders tested. On an 80/20 train-test split, ARIMA(1,1,1) achieved an RMSE of 22.21.'
      },
      {
        heading: 'Prophet Forecasting',
        body: 'A Facebook Prophet model was fit on the same data and benchmarked against ARIMA, substantially outperforming it with an RMSE of 6.25 versus ARIMA\'s 22.21.'
      },
      {
        heading: 'Monte Carlo Option Pricing',
        body: 'Future NVDA price paths were simulated via Monte Carlo under a risk-neutral measure (Geometric Brownian Motion), then used to price a European call option. A final valuation run used parameters sourced from a real NVDA call option — $110 strike, 46.21% implied volatility, ~2-year expiry — producing a model price of $44.73. This is a plausibility check on real market-sourced inputs rather than a validation against an actual quoted market premium, since no comparable real premium was available.'
      }
    ],
    highlights: ['ARIMA(1,1,1) vs Facebook Prophet benchmark', 'Prophet RMSE of 6.25 vs ARIMA\'s 22.21', 'Monte Carlo GBM price-path simulation', 'European call priced from real market parameters'],
    github: 'https://github.com/mosama-khan/nvidia-time-series-forecasting'
  },
  4: {
    number: '04',
    title: 'CAPM & Fama-French Factor Analysis — Euronext 100',
    tags: ['Python', 'CAPM', 'Fama-French', 'OLS Regression', 'Asset Pricing', 'Euronext'],
    overview: 'An empirical asset pricing study applying CAPM and the Fama-French Three-Factor Model to five Euronext 100 equities — ING Groep (Banking), Kering (Luxury Goods), Thales (Defence & Aerospace), Galp Energia (Energy), and Ipsen (Pharmaceuticals) — over a five-year period (Nov 2020–Nov 2025). The project runs OLS regression to estimate factor loadings, compares model fit across both frameworks, and evaluates each stock\'s exposure to market, size, and value risk factors.',
    sections: [
      {
        heading: 'CAPM Estimation',
        body: 'Daily adjusted closing prices for each stock were downloaded from Yahoo Finance and benchmarked against the Euronext 100 index (^N100), using an assumed annualised risk-free rate of 3%. CAPM was estimated via OLS regression of excess stock returns on the market risk premium, producing a beta and Jensen\'s Alpha for each stock.'
      },
      {
        heading: 'Fama-French Three-Factor Model',
        body: 'Each stock\'s returns were then regressed on the Fama-French three factors — market risk premium, SMB (size), and HML (value) — using factor data from the Kenneth French Data Library, to test whether size and value exposure explain returns beyond market beta alone.'
      },
      {
        heading: 'Results & Interpretation',
        body: 'Factor loadings, R², and p-values were compared across the CAPM and Fama-French specifications for each of the five stocks. Results were interpreted against established asset pricing theory and discussed in the context of European market efficiency and the persistence of factor premia in developed equity markets.'
      }
    ],
    highlights: ['5 Euronext 100 equities across 4 sectors', 'OLS regression for CAPM & Fama-French', 'Jensen\'s Alpha estimation', 'Kenneth French factor data (SMB, HML)'],
    github: 'https://github.com/mosama-khan/capm-fama-french-euronext'
  }
};
