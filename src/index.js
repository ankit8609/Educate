import React from "react";
import { createRoot } from "react-dom/client";
import { StrictMode } from "react";
import App from "./App";
import { initializeIcons } from "@fluentui/font-icons-mdl2";

initializeIcons();
// const container = document.getElementById("root");
// const root = createRoot(container);
// root.render(<App />);

const AppLayout = ()=>{

    return(
        <StrictMode>
            <App/>
        </StrictMode>
    )
};

createRoot(document.getElementById('root')).render(<AppLayout/>)