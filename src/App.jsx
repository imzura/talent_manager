/* import "./App.css"; */
import { BrowserRouter } from "react-router-dom";
import AppRoutes from "../src/routes/routes.jsx";
import Layout from "./shared/components/Layout.jsx";

function App() {
  return (
    <BrowserRouter>
      <Layout>
        <AppRoutes />
      </Layout>
    </BrowserRouter>
  );
}

export default App;
