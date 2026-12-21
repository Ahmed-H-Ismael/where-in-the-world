import { Outlet } from "react-router-dom";
import Header from "./Header";

function Applayout() {
  return (
    <div>
      <Header />
      <Outlet />
    </div>
  );
}

export default Applayout;
