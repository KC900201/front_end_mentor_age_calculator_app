import { render, screen } from "@testing-library/react"
import AgeDisplay from "./AgeDisplay"
import { describe, it, expect } from "vitest"

describe("AgeDisplay", () => {
  it("renders default state with dashes when age is 0", () => {
    const defaultAge = { years: 0, months: 0, days: 0 }
    render(<AgeDisplay age={defaultAge} />)

    const dashes = screen.getAllByText("--")
    expect(dashes).toHaveLength(3)
    expect(screen.getByText("years")).toBeInTheDocument()
    expect(screen.getByText("months")).toBeInTheDocument()
    expect(screen.getByText("days")).toBeInTheDocument()
  })

  it("renders calculated age correctly", () => {
    const age = { years: 25, months: 5, days: 10 }
    render(<AgeDisplay age={age} />)

    expect(screen.getByText("25")).toBeInTheDocument()
    expect(screen.getByText("5")).toBeInTheDocument()
    expect(screen.getByText("10")).toBeInTheDocument()
  })
})
