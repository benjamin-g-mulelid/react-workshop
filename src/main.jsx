import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import Case1 from "./cases/1";
import Case2 from "./cases/2";

const currentCase = import.meta.env.VITE_CASE;
const getCase = () => {
  if (currentCase == 1)
    return <Case1 />;
  if (currentCase == 2)
    return <Case2 />;
  return <></>;
}

const container = document.getElementById("root");
createRoot(container).render(
  <StrictMode>
    {getCase()}
  </StrictMode>,
);
