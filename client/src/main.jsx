import React from "react";
import ReactDOM from "react-dom/client";

import App from "./app/App";

import {
    SchoolProvider
} from "./context/SchoolContext";

import "./styles/globals.css";


ReactDOM
    .createRoot(
        document.getElementById("root")
    )
    .render(

        <React.StrictMode>

            <SchoolProvider>

                <App />

            </SchoolProvider>

        </React.StrictMode>

    );