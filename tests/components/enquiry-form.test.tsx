// @vitest-environment jsdom
import {
  cleanup,
  fireEvent,
  render,
  screen,
  waitFor,
} from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { EnquiryForm } from "@/components/site/enquiry-form";

const push = vi.fn();
vi.mock("next/navigation", () => ({ useRouter: () => ({ push }) }));

const sendEnquiry = vi.fn();
vi.mock("@/app/(site)/contact/actions", () => ({
  sendEnquiry: (data: FormData) => sendEnquiry(data),
}));

beforeEach(() => {
  push.mockReset();
  sendEnquiry.mockReset();
});
afterEach(cleanup);

const submit = () =>
  fireEvent.click(screen.getByRole("button", { name: "Send enquiry" }));

const fill = (label: string, value: string) =>
  fireEvent.change(screen.getByLabelText(label), { target: { value } });

describe("EnquiryForm", () => {
  it("shows Figma's error state on an empty submit and sends nothing", () => {
    render(<EnquiryForm />);
    submit();
    const email = screen.getByLabelText("Email");
    expect(email.getAttribute("aria-invalid")).toBe("true");
    expect(email.className).toContain("border-laterite");
    expect(screen.getByText("Add your email so we can reply.")).toBeTruthy();
    expect(document.activeElement).toBe(screen.getByLabelText("Name"));
    expect(sendEnquiry).not.toHaveBeenCalled();
  });

  it("flags only the email when that is the one thing wrong", () => {
    render(<EnquiryForm />);
    fill("Name", "Asha");
    fill("Email", "asha@");
    fill("Message", "A flat in Baner.");
    submit();
    expect(screen.getByLabelText("Name").getAttribute("aria-invalid")).toBe(
      "false",
    );
    expect(screen.getByLabelText("Email").getAttribute("aria-invalid")).toBe(
      "true",
    );
    expect(sendEnquiry).not.toHaveBeenCalled();
  });

  it("sends a valid note through the server action, then shows Contact · Sent", async () => {
    sendEnquiry.mockResolvedValue({ ok: true, errors: {} });
    render(<EnquiryForm />);
    fill("Name", "Asha");
    fill("Email", "asha@example.com");
    fill("Message", "A flat in Baner.");
    submit();
    await waitFor(() => expect(push).toHaveBeenCalledWith("/contact/sent"));
    expect(sendEnquiry).toHaveBeenCalledTimes(1);
    const sent = sendEnquiry.mock.calls[0][0] as FormData;
    expect(sent.get("email")).toBe("asha@example.com");
  });

  it("shows the server's errors when it rejects the note", async () => {
    sendEnquiry.mockResolvedValue({
      ok: false,
      errors: { email: "Add your email so we can reply." },
    });
    render(<EnquiryForm />);
    fill("Name", "Asha");
    fill("Email", "asha@example.com");
    fill("Message", "A flat in Baner.");
    submit();
    await waitFor(() =>
      expect(screen.getByLabelText("Email").getAttribute("aria-invalid")).toBe(
        "true",
      ),
    );
    expect(push).not.toHaveBeenCalled();
  });
});
