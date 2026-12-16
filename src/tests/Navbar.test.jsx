import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router";
import Navbar from "../components/Navbar";

describe("NavItem component", () => {
  it("renders correctly", () => {
    render(
      <MemoryRouter>
        <Navbar />
      </MemoryRouter>
    );

    expect(screen.getByRole("link", { name: "Home" })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Shop" })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Cart" })).toBeInTheDocument();
  });

  it("switches the active link when navigating between items", async () => {
    const user = userEvent.setup();

    render(
      <MemoryRouter>
        <Navbar />
      </MemoryRouter>
    );

    const homeLink = screen.getByRole('link', { name: 'Home' });
    const shopLink = screen.getByRole('link', { name: 'Shop' });
    const cartLink = screen.getByRole('link', { name: 'Cart' });

    expect(homeLink).toHaveClass('active');
    expect(shopLink).not.toHaveClass('active');
    expect(cartLink).not.toHaveClass('active');

    await user.click(shopLink);

    expect(homeLink).not.toHaveClass('active');
    expect(shopLink).toHaveClass('active');
    expect(cartLink).not.toHaveClass('active');

    await user.click(cartLink);

    expect(homeLink).not.toHaveClass('active');
    expect(shopLink).not.toHaveClass('active');
    expect(cartLink).toHaveClass('active');
  });

  it("renders correctly", () => {
    render(
      <MemoryRouter initialEntries={["/cart"]}>
        <Navbar />
      </MemoryRouter>
    );

    const homeLink = screen.getByRole('link', { name: 'Home' });
    const cartLink = screen.getByRole('link', { name: 'Cart' });

    expect(homeLink).not.toHaveClass('active');
    expect(cartLink).toHaveClass('active');
  });
});
