import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import AddToCartButton from "../components/AddToCartButton";

describe("AddToCartButton component", () => {
  it("renders correctly", () => {
    render(<AddToCartButton />);

    expect(screen.getByRole("button", { name: /cart/i })).toBeInTheDocument();
    expect(screen.getByText(/add/i)).toBeInTheDocument();
  });
});
