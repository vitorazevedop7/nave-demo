import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, describe, expect, it, vi } from "vitest";
import DemoNotice from "./DemoNotice";

afterEach(() => vi.unstubAllGlobals());

describe("DemoNotice", () => {
  it("avisa quando a API acorda e preenche a conta escolhida", async () => {
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue({ ok: true }));
    const onEscolher = vi.fn();
    render(<DemoNotice onEscolher={onEscolher} />);

    expect(await screen.findByText("Servidor pronto.")).toBeTruthy();
    await userEvent.click(screen.getByRole("button", { name: "Triadora" }));
    expect(onEscolher).toHaveBeenCalledWith("triadora.demo@example.com", "NaveDemo@2026");
  });

  it("mostra que o servidor está acordando enquanto a API não responde", () => {
    vi.stubGlobal("fetch", vi.fn().mockRejectedValue(new TypeError("offline")));
    render(<DemoNotice onEscolher={vi.fn()} />);

    expect(screen.getByRole("status").textContent).toContain("Acordando");
  });
});
