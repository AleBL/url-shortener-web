import { screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { act } from "react";
import { describe, expect, test, vi } from "vitest";
import { messages } from "../i18n/messages";
import { renderWithI18n } from "../test/render";
import { THEME_STORAGE_KEY } from "./theme";
import { ThemeSwitch } from "./ThemeSwitch";

const pt = messages["pt-BR"];

/** A system colour scheme the test can flip, like the OS setting. */
function mockSystem(dark: boolean) {
  const listeners = new Set<() => void>();
  const media = {
    matches: dark,
    addEventListener: (_: string, listener: () => void) =>
      listeners.add(listener),
    removeEventListener: (_: string, listener: () => void) =>
      listeners.delete(listener),
  };
  vi.stubGlobal(
    "matchMedia",
    vi.fn(() => media),
  );
  return {
    set(next: boolean) {
      media.matches = next;
      act(() => listeners.forEach((listener) => listener()));
    },
  };
}

function themeButton() {
  return screen.getByRole("button", { name: /tema|theme/ });
}

describe("ThemeSwitch", () => {
  test("names the theme it switches to and flips the page", async () => {
    mockSystem(false);
    document.documentElement.dataset.theme = "light";
    const user = userEvent.setup();
    renderWithI18n(<ThemeSwitch />, { locale: "pt-BR" });

    expect(themeButton()).toHaveAccessibleName(pt.themeToDark);

    await user.click(themeButton());

    expect(document.documentElement).toHaveAttribute("data-theme", "dark");
    expect(window.localStorage.getItem(THEME_STORAGE_KEY)).toBe("dark");
    expect(themeButton()).toHaveAccessibleName(pt.themeToLight);

    await user.click(themeButton());

    expect(document.documentElement).toHaveAttribute("data-theme", "light");
    expect(window.localStorage.getItem(THEME_STORAGE_KEY)).toBe("light");
  });

  test("follows the system until the person picks a theme", async () => {
    const system = mockSystem(true);
    const user = userEvent.setup();
    renderWithI18n(<ThemeSwitch />, { locale: "pt-BR" });

    expect(themeButton()).toHaveAccessibleName(pt.themeToLight);

    system.set(false);
    expect(document.documentElement).toHaveAttribute("data-theme", "light");
    expect(themeButton()).toHaveAccessibleName(pt.themeToDark);

    await user.click(themeButton());
    system.set(false);

    // The saved choice wins over later system changes.
    expect(document.documentElement).toHaveAttribute("data-theme", "dark");
  });

  test("a saved choice is restored", () => {
    mockSystem(false);
    window.localStorage.setItem(THEME_STORAGE_KEY, "dark");
    renderWithI18n(<ThemeSwitch />, { locale: "en" });

    expect(themeButton()).toHaveAccessibleName(messages.en.themeToLight);
  });
});
