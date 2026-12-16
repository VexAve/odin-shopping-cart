import { NavLink } from "react-router";

function NavItem({ to }) {
  const path =
    to === "Home" ? "/" : `/${to.toLowerCase().replace(" ", "-")}`;

  return <NavLink to={path}>{to}</NavLink>;
}

export default NavItem;
