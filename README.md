# Gold & Silver Price Tracker

A premium, glassmorphism-styled web application to track real-time Gold (XAU) and Silver (XAG) prices.

## Features

- **Live Prices**: Real-time spot prices, high/low, and 24h change.
- **Premium Design**: Dark mode, glassmorphism UI, and smooth animations.
- **Demo Mode**: Works instantly with realistic mock data if no API key is provided.
- **API Integration**: Supports [GoldAPI.io](https://www.goldapi.io/) for real data.

## Getting Started

1.  **Install dependencies**:
    ```bash
    npm install
    ```

2.  **Start the development server**:
    ```bash
    npm run dev
    ```

3.  **Open the app**:
    Open the URL shown in the terminal (usually `http://localhost:5173`).

## API Key Configuration

To get real-time live data:
1.  Get a free API key from [GoldAPI.io](https://www.goldapi.io/).
2.  Click the **Settings** icon (gear) in the app header.
3.  Enter your API key and click **Save**.

The app will automatically switch to fetching live data. If the limit is reached or the key is invalid, it gracefully falls back to Demo Mode.

## Technologies

- React + Vite
- Vanilla CSS (Glassmorphism & Gradients)
- Lucide React (Icons)
