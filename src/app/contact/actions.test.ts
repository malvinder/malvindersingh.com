const mockSend = jest.fn();

jest.mock("resend", () => ({
  Resend: jest.fn().mockImplementation(() => ({ emails: { send: mockSend } })),
}));

import { submitContactForm } from "./actions";
import { initialContactFormState } from "@/lib/contact";

function formDataFrom(values: Record<string, string>): FormData {
  const formData = new FormData();
  for (const [key, value] of Object.entries(values)) formData.set(key, value);
  return formData;
}

const validValues = {
  name: "Jane Doe",
  email: "jane@example.com",
  subject: "Let's work together",
  message: "I'd love to talk about a potential collaboration on a project.",
};

describe("submitContactForm", () => {
  const originalEnv = process.env;

  beforeEach(() => {
    jest.clearAllMocks();
    process.env = {
      ...originalEnv,
      RESEND_API_KEY: "test-key",
      CONTACT_TO_EMAIL: "dev.malvinder@gmail.com",
      CONTACT_FROM_EMAIL: "contact@malvindersingh.com",
    };
  });

  afterAll(() => {
    process.env = originalEnv;
  });

  it("returns field errors and does not send when validation fails", async () => {
    const result = await submitContactForm(
      initialContactFormState,
      formDataFrom({ name: "J", email: "not-an-email", subject: "", message: "short" }),
    );

    expect(result.status).toBe("error");
    expect(result.fieldErrors?.name).toBeDefined();
    expect(result.fieldErrors?.email).toBeDefined();
    expect(result.fieldErrors?.message).toBeDefined();
    expect(mockSend).not.toHaveBeenCalled();
  });

  it("sends an email and returns success for valid input", async () => {
    mockSend.mockResolvedValue({ data: { id: "abc" }, error: null });

    const result = await submitContactForm(
      initialContactFormState,
      formDataFrom(validValues),
    );

    expect(result.status).toBe("success");
    expect(mockSend).toHaveBeenCalledWith(
      expect.objectContaining({
        to: "dev.malvinder@gmail.com",
        from: "contact@malvindersingh.com",
        replyTo: "jane@example.com",
        subject: expect.stringContaining("Let's work together"),
      }),
    );
  });

  it("returns a graceful error message when Resend isn't configured", async () => {
    process.env = { ...originalEnv };
    delete process.env.RESEND_API_KEY;

    const result = await submitContactForm(
      initialContactFormState,
      formDataFrom(validValues),
    );

    expect(result.status).toBe("error");
    expect(result.message).toMatch(/wired up|reach me directly/i);
    expect(mockSend).not.toHaveBeenCalled();
  });

  it("returns a graceful error when Resend responds with an error", async () => {
    mockSend.mockResolvedValue({ data: null, error: { message: "invalid domain" } });

    const result = await submitContactForm(
      initialContactFormState,
      formDataFrom(validValues),
    );

    expect(result.status).toBe("error");
    expect(result.message).toMatch(/something went wrong/i);
  });

  it("returns a graceful error when sending throws", async () => {
    mockSend.mockRejectedValue(new Error("network down"));

    const result = await submitContactForm(
      initialContactFormState,
      formDataFrom(validValues),
    );

    expect(result.status).toBe("error");
    expect(result.message).toMatch(/something went wrong/i);
  });
});
