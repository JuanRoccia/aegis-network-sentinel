# Aegis Network Sentinel

[![Deploy to Cloudflare](https://deploy.workers.cloudflare.com/button)](https://deploy.workers.cloudflare.com/?url=https://github.com/JuanRoccia/aegis-network-sentinel)

Aegis Network Sentinel is a sophisticated and visually stunning web application designed to simulate the scanning and monitoring of a user's personal network. It provides a high-tech dashboard interface that visualizes connected devices, network traffic, and potential security alerts in real-time.

The core purpose is to raise security awareness by presenting a professional-grade, interactive simulation of network analysis tools. The application is built for educational and personal security awareness purposes only and does not perform actual network scanning, respecting user privacy and browser security limitations. The UI is crafted to be a piece of art, combining a dark, cyberpunk-inspired aesthetic with fluid animations and clear data visualizations to create an engaging and impressive user experience.

## Key Features

*   **Simulated Network Scanning:** Experience a realistic simulation of a local network security scan.
*   **Interactive Dashboard:** A single-page, dynamic dashboard displaying all network information.
*   **Real-time Visualization:** See connected devices on a network map, monitor a live traffic chart, and track a feed of security alerts.
*   **High-Tech UI/UX:** A modern, dark-themed 'cybersecurity' interface with glowing effects and smooth animations.
*   **Privacy First:** The application is a complete simulation and performs **no actual network scanning**. All data is mock data generated client-side.
*   **Responsive Design:** A flawless experience across all device sizes, from mobile phones to desktops.

## Technology Stack

*   **Frontend:** React, Vite, TypeScript
*   **Backend:** Hono on Cloudflare Workers
*   **Styling:** Tailwind CSS with shadcn/ui components
*   **State Management:** Zustand
*   **Animations:** Framer Motion
*   **Charts & Visualization:** Recharts
*   **Icons:** Lucide React

## Getting Started

Follow these instructions to get a copy of the project up and running on your local machine for development and testing purposes.

### Prerequisites

*   [Bun](https://bun.sh/) installed on your machine.
*   A [Cloudflare account](https://dash.cloudflare.com/sign-up).

### Installation

1.  **Clone the repository:**
    ```bash
    git clone https://github.com/your-username/aegis_network_sentinel.git
    ```

2.  **Navigate to the project directory:**
    ```bash
    cd aegis_network_sentinel
    ```

3.  **Install dependencies:**
    ```bash
    bun install
    ```

## Development

To run the application in development mode, which includes hot-reloading for both the frontend and the Cloudflare Worker:

```bash
bun dev
```

The application will be available at `http://localhost:3000` (or the port specified in your environment).

## Deployment

This project is configured for seamless deployment to Cloudflare Pages.

1.  **Login to Wrangler:**
    ```bash
    bunx wrangler login
    ```

2.  **Deploy the application:**
    ```bash
    bun deploy
    ```

This command will build the frontend application, and then deploy both the static assets and the worker functions to your Cloudflare account.

Alternatively, you can deploy directly from your GitHub repository with a single click.

[![Deploy to Cloudflare](https://deploy.workers.cloudflare.com/button)](https://deploy.workers.cloudflare.com/?url=https://github.com/JuanRoccia/aegis-network-sentinel)

## Disclaimer

Aegis Network Sentinel is a **simulation tool** created for educational and security awareness purposes only. It **does not perform any real network scanning** or analysis. All data displayed is mock data generated for demonstration. This tool should not be used for any unauthorized or malicious activities.