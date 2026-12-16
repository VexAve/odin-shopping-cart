import { vi, describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import NumberInput from "../components/NumberInput";
import userEvent from "@testing-library/user-event";

describe("NumberInput component", () => {
  it("renders correctly", () => {
    render(<NumberInput value={2} onChange={() => {}} />);

    expect(screen.getByRole('button', { name: /minus/i })).toBeInTheDocument();
    expect(screen.queryByRole('button', { name: /delete/i })).not.toBeInTheDocument();
    expect(screen.getByRole("textbox")).toHaveAttribute("value", "2");
    expect(screen.getByRole('button', { name: /plus/i })).toBeInTheDocument();
  });

  it("renders delete icon when value is 1", () => {
    render(<NumberInput value={1} onChange={() => {}} />);

    expect(screen.getByRole('button', { name: /delete/i })).toBeInTheDocument();
    expect(screen.queryByRole('button', { name: /minus/i })).not.toBeInTheDocument();
  });

  it("increments when plus is clicked", async () => {
    const user = userEvent.setup();

    const onChange = vi.fn();
    render(<NumberInput value={1} onChange={onChange} />);

    const button = screen.getByRole('button', { name: /plus/i });

    await user.click(button);
    expect(onChange).toHaveBeenLastCalledWith(2);

    await user.click(button);
    await user.click(button);
    expect(onChange).toHaveBeenCalledTimes(3);
  });

  it("decrements when minus is clicked", async () => {
    const user = userEvent.setup();

    const onChange = vi.fn();
    render(<NumberInput value={5} onChange={onChange} />);

    const button = screen.getByRole('button', { name: /minus/i });

    await user.click(button);
    expect(onChange).toHaveBeenLastCalledWith(4);

    await user.click(button);
    await user.click(button);
    expect(onChange).toHaveBeenCalledTimes(3);
  });
});
