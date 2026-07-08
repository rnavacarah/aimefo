import { render, screen } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import Home from "./page";

describe("Home page", () => {
  it("renders product name and V1 features", () => {
    render(<Home />);
    expect(
      screen.getByRole("heading", { level: 1, name: /aimefo/i }),
    ).toBeInTheDocument();
    expect(screen.getByText(/upload meeting transcript/i)).toBeInTheDocument();
    expect(screen.getByText(/privacy first/i)).toBeInTheDocument();
  });
});
