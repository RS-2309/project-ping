import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

describe("Frontend testing setup", () => {
  it("renders a React component", () => {
    render(<h1>Project Ping</h1>);

    expect(
      screen.getByRole("heading", { name: "Project Ping" }),
    ).toBeInTheDocument();
  });
});