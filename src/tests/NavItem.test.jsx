import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router";
import NavItem from "../components/NavItem";

describe("NavItem component", () => {
  it("renders correctly", () => {
    render(
      <MemoryRouter>
        <NavItem to="Home" />
        <NavItem to="Shop" />
      </MemoryRouter>
    );

    const homeLink = screen.getByRole("link", { name: "Home" });
    const shopLink = screen.getByRole("link", { name: "Shop" });

    expect(homeLink).toHaveAttribute("href", "/");
    expect(shopLink).toHaveAttribute("href", "/shop");
  });

  it("starts active at home", () => {
    render(
      <MemoryRouter>
        <NavItem to="Home" />
      </MemoryRouter>
    );

    const link = screen.getByRole("link", { name: "Home" });

    expect(link).toHaveClass("active");
  });

  it("becomes active after click", async () => {
    const user = userEvent.setup();

    render(
      <MemoryRouter>
        <NavItem to="Shop" />
      </MemoryRouter>
    );

    const link = screen.getByRole("link", { name: "Shop" });

    expect(link).not.toHaveClass("active");

    await user.click(link);

    expect(link).toHaveClass("active");
  });
});
