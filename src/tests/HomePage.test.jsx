import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import HomePage from "../components/HomePage";

describe("HomePage component", () => {
  it("renders correctly", () => {
    render(<HomePage />);

    expect(screen.getByRole("heading")).toBeInTheDocument();
    expect(screen.getByRole("paragraph")).toBeInTheDocument();
  });
});
