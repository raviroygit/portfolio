import { render, screen } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import ContactForm from "@/sections/ContactForm";
import Footer from "@/components/Footer";

describe("portfolio sections", () => {
  it("renders the contact section with social links", () => {
    render(<ContactForm />);
    expect(screen.getByText("CONTACT ME")).toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: /linkedin/i }),
    ).toHaveAttribute("href", "https://www.linkedin.com/in/ravikumarroy");
  });

  it("renders the footer with the current year", () => {
    render(<Footer />);
    const year = new Date().getFullYear().toString();
    expect(screen.getByText(new RegExp(year))).toBeInTheDocument();
  });
});
