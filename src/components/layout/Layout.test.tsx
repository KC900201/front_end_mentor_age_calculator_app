import { render, screen } from "@testing-library/react"
import Layout from "./Layout"
import { describe, it, expect } from "vitest"

describe("Layout", () => {
  it("renders children correctly", () => {
    render(
      <Layout>
        <div data-testid="child">Child Content</div>
      </Layout>
    )

    expect(screen.getByTestId("child")).toBeInTheDocument()
    expect(screen.getByText("Child Content")).toBeInTheDocument()
  })
})
