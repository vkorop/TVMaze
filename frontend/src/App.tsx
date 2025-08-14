import { Route, Routes, BrowserRouter } from "react-router-dom";
import "./App.css";
import { lazy } from "react";
import DefaultLayout from "./layouts/DefaultLayout";
import QueryClientProvider from "./providers/QueryClientProvider";

const Home = lazy(() => import("./pages/Home"));

function App() {
  return (
    <BrowserRouter>
      <QueryClientProvider>
        <Routes>
          <Route element={<DefaultLayout />}>
            <Route path="/" element={<Home />} />
          </Route>
        </Routes>
      </QueryClientProvider>
    </BrowserRouter>
  );
}

export default App;
