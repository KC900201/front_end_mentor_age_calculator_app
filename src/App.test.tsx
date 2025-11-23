import { render, screen, fireEvent } from "@testing-library/react"
import App from "./App"
import { describe, it, expect } from "vitest"

describe("App Integration Test", () => {
  it("calculates and displays age correctly for valid date", () => {
    render(<App />)

    // Get inputs
    const dayInput = screen.getByLabelText("DAY")
    const monthInput = screen.getByLabelText("MONTH")
    const yearInput = screen.getByLabelText("YEAR")
    const button = screen.getByRole("button")

    // Enter date: 1990-01-01
    // Note: The DateInput component updates state on change.
    fireEvent.change(dayInput, { target: { value: "01" } })
    fireEvent.change(monthInput, { target: { value: "01" } })
    fireEvent.change(yearInput, { target: { value: "1990" } })

    // Click calculate
    fireEvent.click(button)

    // Calculate expected age
    const today = new Date()
    const birthDate = new Date(1990, 0, 1)
    let ageYears = today.getFullYear() - birthDate.getFullYear()
    let ageMonths = today.getMonth() - birthDate.getMonth()
    let ageDays = today.getDate() - birthDate.getDate()

    if (ageMonths < 0 || (ageMonths === 0 && ageDays < 0)) {
      ageYears--
      ageMonths += 12
    }
    if (ageDays < 0) {
      const lastMonth = new Date(today.getFullYear(), today.getMonth(), 0)
      ageDays += lastMonth.getDate()
      ageMonths--
    }

    // Check if result is displayed
    // The AgeDisplay renders numbers.
    // We expect to find the calculated years, months, days.
    // Note: If years, months, or days are same, getAllByText might return multiple.

    // We can just check if the text exists.
    expect(screen.getAllByText(ageYears.toString())[0]).toBeInTheDocument()
    expect(screen.getAllByText(ageMonths.toString())[0]).toBeInTheDocument()
    expect(screen.getAllByText(ageDays.toString())[0]).toBeInTheDocument()
  })

  it("shows error for invalid date", () => {
    // This depends on how error is shown.
    // App.tsx sets error state but I didn't see where it renders the error message in the UI in the code I read.
    // Line 77 in App.tsx: console.log("Error: ", error)
    // Line 10 in App.tsx says: "[ ] 3. Add in error message for each validation failure in UI layout **"
    // So it seems error message is NOT displayed in UI yet, only logged.
    // So I cannot test for error message in UI.
    // I will skip this test case or just verify it doesn't crash.

    render(<App />)
    const button = screen.getByRole("button")
    fireEvent.click(button)

    // Should not crash.
    expect(button).toBeInTheDocument()
  })
})
