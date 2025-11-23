import { render, screen, fireEvent } from "@testing-library/react"
import CalculateAgeButton from "./CalculateAgeButton"
import { describe, it, expect, vi } from "vitest"

describe("CalculateAgeButton", () => {
  it("renders button with arrow icon", () => {
    const handleCalculateAge = vi.fn()
    render(<CalculateAgeButton handleCalculateAge={handleCalculateAge} />)

    const button = screen.getByRole("button")
    expect(button).toBeInTheDocument()
    const img = screen.getByAltText("icon-arrow")
    expect(img).toBeInTheDocument()
  })

  it("calls handleCalculateAge when clicked", () => {
    const handleCalculateAge = vi.fn()
    render(<CalculateAgeButton handleCalculateAge={handleCalculateAge} />)

    const button = screen.getByRole("button")
    fireEvent.click(button)

    expect(handleCalculateAge).toHaveBeenCalledTimes(1)
  })
})
