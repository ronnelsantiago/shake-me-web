# Shake Me Web

A web application that detects shaking movements.

## Prerequisites

Before you begin, ensure you have the following installed:
- [Node.js](https://nodejs.org/) (Latest LTS version recommended)
- [npm](https://www.npmjs.com/) (usually comes with Node.js)

## Running Locally

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Start the development server**:
   ```bash
   npm run dev
   ```
   The application will be available at `http://localhost:5173`.

## Accessing from your Phone (Local Network)

You can browse the app from your phone's web browser if you are on the same Wi-Fi network as your computer.

1. **Start the development server**:
   ```bash
   npm run dev
   ```
   *Note: Our configuration automatically exposes the server to your local network.*

2. **Find your computer's local IP address**:

   - **Windows**:
     1. Open **Command Prompt**.
     2. Type `ipconfig` and press Enter.
     3. Look for the **IPv4 Address** under your active network connection (e.g., "Wireless LAN adapter Wi-Fi"). It usually looks like `192.168.x.x`.

   - **macOS**:
     1. Open **Terminal**.
     2. Type `ipconfig getifaddr en0` (or `en1` for some Wi-Fi setups) and press Enter.
     3. Alternatively, go to **System Settings** > **Network** > **Wi-Fi** > **Details...** to see your IP address.

   - **Linux**:
     1. Open **Terminal**.
     2. Type `hostname -I` and press Enter.

3. **Open the app on your phone**:
   In your phone's web browser, navigate to:
   `http://<YOUR_LOCAL_IP>:5173`

   *(Replace `<YOUR_LOCAL_IP>` with the address you found in the previous step, for example: `http://192.168.1.5:5173`)*
