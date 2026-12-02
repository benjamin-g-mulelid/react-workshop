import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import Case1 from "./cases/1";
import Case2 from "./cases/2";
import Case3 from "./cases/3";
import Case4 from "./cases/4";
import Case5 from "./cases/5";
import Case6 from "./cases/6";

const currentCase = import.meta.env.VITE_CASE;
const getCase = () => {
  if (currentCase == 1)
    return <Case1 />;
  if (currentCase == 2)
    return <Case2 />;
  if (currentCase == 3)
    return <Case3 />;
  if (currentCase == 4)
    return <Case4 />;
  if (currentCase == 5)
    return <Case5 />;
  if (currentCase == 6)
    return <Case6 />;
  return <></>;
}

const container = document.getElementById("root");
createRoot(container).render(
  <StrictMode>
    {getCase()}
  </StrictMode>,
);
