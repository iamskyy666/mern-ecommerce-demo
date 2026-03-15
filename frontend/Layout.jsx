import { Outlet } from "react-router";
import Navbar from "./src/components/Navbar";

export default function Layout() {
  return (
    <>
      <Navbar />
      <Outlet />
    </>
  );
}
