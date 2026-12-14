// @vitest-environment jsdom
import {
  cleanup,
  fireEvent,
  render,
  screen,
  waitFor,
} from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { FictionalEmailDialog } from "@/components/site/fictional-email-dialog";

afterEach(cleanup);

function page() {
  render(
    <>
      <a href="mailto:careers@landon.co">careers@landon.co</a>
      <a href="https://example.com">Projects</a>
      <FictionalEmailDialog />
    </>,
  );
}

describe("FictionalEmailDialog", () => {
  it("stops an email link and explains the address is fictional", async () => {
    page();
    const link = screen.getByText("careers@landon.co");
    const event = new MouseEvent("click", { bubbles: true, cancelable: true });
    link.dispatchEvent(event);

    expect(event.defaultPrevented).toBe(true);
    const dialog = await screen.findByRole("dialog");
    expect(dialog.textContent).toContain("This email address isn’t real.");
    expect(dialog.textContent).toContain("careers@landon.co is an imagined");
    expect(dialog.textContent).toContain("is a coincidence");
  });

  it("closes with Got it", async () => {
    page();
    fireEvent.click(screen.getByText("careers@landon.co"));
    fireEvent.click(await screen.findByRole("button", { name: "Got it" }));
    await waitFor(() => expect(screen.queryByRole("dialog")).toBeNull());
  });

  it("leaves other links alone", () => {
    page();
    const event = new MouseEvent("click", { bubbles: true, cancelable: true });
    screen.getByText("Projects").dispatchEvent(event);
    expect(event.defaultPrevented).toBe(false);
    expect(screen.queryByRole("dialog")).toBeNull();
  });
});
