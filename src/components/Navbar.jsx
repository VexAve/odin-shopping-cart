import NavItem from "./NavItem";

function Navbar() {
  return (
    <div>
      <NavItem to="Home" />
      <NavItem to="Shop" />
      <NavItem to="Cart" />
    </div>
  )
}

export default Navbar;
