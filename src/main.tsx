import { StrictMode } from "react"
import { createRoot } from "react-dom/client"
import "./index.css"
import { Provider } from "react-redux"
import store from "./app/store"
import App from "./App.jsx"

const container = document.getElementById("root")
if (!container) throw new Error("Root element not found")

createRoot(container).render(
  <StrictMode>
    <Provider store={store}>
      <App />
    </Provider>
  </StrictMode>
)
