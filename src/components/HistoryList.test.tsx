import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, test, vi } from "vitest";
import App from "../App";
import { I18nProvider } from "../i18n/I18nProvider";
import { messages } from "../i18n/messages";
import { shortenUrl } from "../lib/api";
import { HISTORY_STORAGE_KEY, type HistoryItem } from "../lib/history";
import { renderWithI18n } from "../test/render";

vi.mock("../lib/api", async (importOriginal) => ({
  ...(await importOriginal<typeof import("../lib/api")>()),
  warmUp: vi.fn(),
  shortenUrl: vi.fn(),
}));

const shortenMock = vi.mocked(shortenUrl);
const t = messages["pt-BR"];

const saved: HistoryItem = {
  shortUrl: "https://api.example.test/aZ3kP9",
  originalUrl: "https://go.dev",
  createdAt: "2026-11-17T12:00:00.000Z",
};

beforeEach(() => {
  shortenMock.mockReset();
});

function seed(items: HistoryItem[]) {
  window.localStorage.setItem(HISTORY_STORAGE_KEY, JSON.stringify(items));
}

function history() {
  return screen.queryByRole("region", { name: t.historyTitle });
}

function input() {
  return screen.getByRole("textbox", { name: t.inputLabel });
}

describe("HistoryList", () => {
  test("stays hidden while there is no history", () => {
    renderWithI18n(<App />);

    expect(history()).toBeNull();
  });

  test("leaves a new link to the ticket, then lists it after a reload", async () => {
    shortenMock.mockResolvedValue({ ok: true, shortUrl: saved.shortUrl });
    const user = userEvent.setup();
    const first = renderWithI18n(<App />);

    await user.type(input(), "go.dev{Enter}");

    // The ticket already shows it; the list would only repeat it.
    expect(await screen.findByRole("button", { name: t.copy })).toHaveFocus();
    expect(history()).toBeNull();
    expect(
      JSON.parse(window.localStorage.getItem(HISTORY_STORAGE_KEY)!),
    ).toMatchObject([
      { shortUrl: saved.shortUrl, originalUrl: "https://go.dev" },
    ]);

    first.unmount();
    render(
      <I18nProvider initialLocale="pt-BR">
        <App />
      </I18nProvider>,
    );

    const link = within(history()!).getByRole("link", {
      name: /api\.example\.test\/aZ3kP9/,
    });
    expect(link).toHaveAttribute("href", saved.shortUrl);
    expect(link).toHaveAttribute("target", "_blank");
    expect(link).toHaveAccessibleDescription(t.newTabHint);
  });

  test("the next link sends the previous one to the list", async () => {
    shortenMock
      .mockResolvedValueOnce({ ok: true, shortUrl: saved.shortUrl })
      .mockResolvedValueOnce({
        ok: true,
        shortUrl: "https://api.example.test/b7Qx",
      });
    const user = userEvent.setup();
    renderWithI18n(<App />);

    await user.type(input(), "go.dev{Enter}");
    await screen.findByText("aZ3kP9", { selector: "p span" });
    await user.type(input(), "react.dev{Enter}");
    await screen.findByText("b7Qx", { selector: "p span" });

    const list = within(history()!);
    expect(list.getAllByRole("listitem")).toHaveLength(1);
    expect(list.getByRole("link", { name: /aZ3kP9/ })).toHaveAttribute(
      "href",
      saved.shortUrl,
    );
  });

  test("a repeated URL shows the saved link without calling the API", async () => {
    const other: HistoryItem = {
      shortUrl: "https://api.example.test/b7Qx",
      originalUrl: "https://react.dev",
      createdAt: "2026-11-18T12:00:00.000Z",
    };
    seed([other, saved]);
    const user = userEvent.setup();
    renderWithI18n(<App />);

    await user.type(input(), "GO.DEV/{Enter}");

    expect(shortenMock).not.toHaveBeenCalled();
    expect(input()).toHaveValue("");
    expect(screen.getByText(t.reused)).toBeVisible();
    // It moves back to the top, and the list leaves it to the ticket.
    expect(
      JSON.parse(window.localStorage.getItem(HISTORY_STORAGE_KEY)!).map(
        (item: HistoryItem) => item.shortUrl,
      ),
    ).toEqual([saved.shortUrl, other.shortUrl]);
    expect(within(history()!).getAllByRole("listitem")).toHaveLength(1);
    const copy = screen.getByRole("button", { name: t.copy });
    expect(copy).toHaveFocus();

    // Enter again copies, like a fresh result.
    await user.keyboard("{Enter}");
    await expect(navigator.clipboard.readText()).resolves.toBe(saved.shortUrl);
  });

  test("copies an item from the list and announces it", async () => {
    seed([saved]);
    const user = userEvent.setup();
    renderWithI18n(<App />);

    const copy = within(history()!).getByRole("button", {
      name: `${t.copy} aZ3kP9`,
    });
    await user.click(copy);

    expect(copy).toHaveAccessibleName(`${t.copied} aZ3kP9`);
    await expect(navigator.clipboard.readText()).resolves.toBe(saved.shortUrl);
    expect(
      screen.getByText(t.copiedAnnouncement("api.example.test/aZ3kP9")),
    ).toBeInTheDocument();
  });

  test("Clear empties the list and the storage", async () => {
    seed([saved, { ...saved, shortUrl: "https://api.example.test/b" }]);
    const user = userEvent.setup();
    renderWithI18n(<App />);
    expect(within(history()!).getAllByRole("listitem")).toHaveLength(2);

    await user.click(screen.getByRole("button", { name: t.historyClear }));

    expect(history()).toBeNull();
    expect(window.localStorage.getItem(HISTORY_STORAGE_KEY)).toBeNull();
  });

  test("Clear moves focus to the URL field, since the button goes away", async () => {
    seed([saved]);
    const user = userEvent.setup();
    renderWithI18n(<App />);

    await user.click(screen.getByRole("button", { name: t.historyClear }));

    expect(input()).toHaveFocus();
  });
});
