"use client";

import { useEffect, useState } from "react";
import { API_URL } from "@/lib/api";

const SENHA_DEMO = "NaveDemo@2026";
const CONTAS = [
  { perfil: "Gestora", email: "gestora.demo@example.com" },
  { perfil: "Psicóloga", email: "profissional.psi.demo@example.com" },
  { perfil: "Triadora", email: "triadora.demo@example.com" },
];
const INTERVALO_MS = 5_000;

/**
 * Aviso da demo pública (NEXT_PUBLIC_DEMO=true): acorda a API, que hiberna no
 * plano grátis, e preenche o login com as contas fictícias.
 */
export default function DemoNotice({ onEscolher }: { onEscolher: (email: string, senha: string) => void }) {
  const [pronta, setPronta] = useState(false);

  useEffect(() => {
    let ativo = true;
    let timer: ReturnType<typeof setTimeout> | undefined;

    async function verificar() {
      try {
        const res = await fetch(`${API_URL}/health`);
        if (res.ok) {
          if (ativo) setPronta(true);
          return;
        }
      } catch {
        // A API ainda está acordando; tenta de novo.
      }
      if (ativo) timer = setTimeout(verificar, INTERVALO_MS);
    }

    void verificar();
    return () => {
      ativo = false;
      clearTimeout(timer);
    };
  }, []);

  return (
    <div
      style={{
        marginBottom: "24px",
        padding: "14px 16px",
        borderRadius: "12px",
        background: "rgba(248, 244, 238, 0.8)",
        fontSize: "13px",
        color: "#4a4a42",
      }}
    >
      <p style={{ margin: 0 }}>
        <strong>Demonstração com dados fictícios.</strong> Escolha um perfil para preencher o login:
      </p>
      <div style={{ display: "flex", flexWrap: "wrap", gap: "8px", margin: "10px 0" }}>
        {CONTAS.map((conta) => (
          <button
            key={conta.email}
            type="button"
            onClick={() => onEscolher(conta.email, SENHA_DEMO)}
            style={{
              padding: "6px 12px",
              borderRadius: "999px",
              border: "1px solid #c05a48",
              background: "#fff",
              color: "#9a4c41",
              fontWeight: 700,
              cursor: "pointer",
            }}
          >
            {conta.perfil}
          </button>
        ))}
      </div>
      <p role="status" style={{ margin: 0 }}>
        {pronta
          ? "Servidor pronto."
          : "Acordando o servidor gratuito. Pode levar 1 ou 2 minutos no primeiro acesso."}
      </p>
    </div>
  );
}
