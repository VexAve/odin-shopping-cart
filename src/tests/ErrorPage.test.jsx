import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import ErrorPage from "../components/ErrorPage";

describe("ErrorPage component", () => {
  it("renders correctly", () => {
    render(
      <MemoryRouter>
        <ErrorPage />
      </MemoryRouter>
    );

    expect(screen.getByRole("heading")).toBeInTheDocument();
    expect(screen.getByRole("paragraph")).toBeInTheDocument();
    expect(screen.getByRole("link")).toHaveAttribute("href", "/");
  });
});
