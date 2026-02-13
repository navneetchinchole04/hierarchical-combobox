import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, test, expect } from "vitest";
import { Combobox } from "./Combobox";
import "@testing-library/jest-dom";


describe("Hierarchical Combobox", () => {
  test("renders root nodes", async () => {
    render(<Combobox />);
    expect(await screen.findByText("Parent 0")).toBeInTheDocument();
  });

  test("expands node on click", async () => {
    render(<Combobox />);

    const buttons = await screen.findAllByRole("button");
    await userEvent.click(buttons[0]);

    expect(await screen.findByText(/Child parent-0-0/)).toBeInTheDocument();
  });

  test("shows loading state", async () => {
    render(<Combobox />);

    const buttons = await screen.findAllByRole("button");
    await userEvent.click(buttons[0]);

    expect(screen.getByText("Loading...")).toBeInTheDocument();
  });

  test("tree has correct role", () => {
    render(<Combobox />);
    expect(screen.getByRole("tree")).toBeInTheDocument();
  });
});
