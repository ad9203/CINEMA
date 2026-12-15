
import React from "react";
import ReactDOM from "react-dom/client";

import App from "./App";
import "./index.css";

import { CityProvider } from "./context/CityContext";
import { AuthProvider } from "./context/AuthContext";

ReactDOM.createRoot(document.getElementById("root")).render(
    <React.StrictMode>
        <CityProvider>
            <AuthProvider>
                <App />
            </AuthProvider>
        </CityProvider>
    </React.StrictMode>
);
