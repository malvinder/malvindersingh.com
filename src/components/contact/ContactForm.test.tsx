import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { ContactForm } from "./ContactForm";
import { submitContactForm } from "@/app/contact/actions";

jest.mock("@/app/contact/actions", () => ({
  submitContactForm: jest.fn(),
}));

const mockSubmit = submitContactForm as jest.Mock;

describe("ContactForm", () => {
  beforeEach(() => {
    mockSubmit.mockReset();
  });

  it("renders all fields and a submit button", () => {
    render(<ContactForm />);
    expect(screen.getByLabelText("Name")).toBeInTheDocument();
    expect(screen.getByLabelText("Email")).toBeInTheDocument();
    expect(screen.getByLabelText("Subject")).toBeInTheDocument();
    expect(screen.getByLabelText("Message")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Send message" })).toBeInTheDocument();
  });

  it("shows field-level errors returned by the action", async () => {
    mockSubmit.mockResolvedValue({
      status: "error",
      message: "Please fix the errors below and try again.",
      fieldErrors: { email: ["Please enter a valid email address."] },
    });

    render(<ContactForm />);
    await userEvent.click(screen.getByRole("button", { name: "Send message" }));

    expect(
      await screen.findByText("Please enter a valid email address."),
    ).toBeInTheDocument();
    expect(screen.getByLabelText("Email")).toHaveAttribute("aria-invalid", "true");
  });

  it("shows a success message when the action succeeds", async () => {
    mockSubmit.mockResolvedValue({
      status: "success",
      message: "Thanks — your message is on its way.",
    });

    render(<ContactForm />);
    await userEvent.click(screen.getByRole("button", { name: "Send message" }));

    const status = await screen.findByRole("status");
    expect(status).toHaveTextContent("Thanks — your message is on its way.");
  });
});
