"use client";

import { useRef, useState } from "react";
import { Download, Palette, Upload } from "lucide-react";
import { Capacitor } from "@capacitor/core";
import { Directory, Filesystem } from "@capacitor/filesystem";
import { Share } from "@capacitor/share";
import { exportBackupBytes, importBackupBytes } from "@/db/client";
import { useTheme } from "@/components/theme/theme-provider";
import { todayIso } from "@/lib/date";

type Feedback = { kind: "success" | "error"; message: string } | null;

function bytesToBase64(bytes: Uint8Array): string {
  let binary = "";
  const chunkSize = 0x8000;
  for (let i = 0; i < bytes.length; i += chunkSize) {
    binary += String.fromCharCode(...bytes.subarray(i, i + chunkSize));
  }
  return btoa(binary);
}

export function SettingsPanel() {
  const { theme, setTheme, mounted } = useTheme();
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [busy, setBusy] = useState<"export" | "import" | null>(null);
  const [feedback, setFeedback] = useState<Feedback>(null);

  async function handleExport() {
    setBusy("export");
    setFeedback(null);
    try {
      const bytes = await exportBackupBytes();
      const fileName = `lumen-backup-${todayIso()}.sqlite`;

      if (Capacitor.isNativePlatform()) {
        const base64Data = bytesToBase64(bytes);
        await Filesystem.writeFile({
          path: fileName,
          data: base64Data,
          directory: Directory.Cache,
        });
        const { uri } = await Filesystem.getUri({
          path: fileName,
          directory: Directory.Cache,
        });
        await Share.share({
          title: "Backup Lúmen",
          files: [uri],
          dialogTitle: "Salvar ou compartilhar backup",
        });
        setFeedback({ kind: "success", message: "Backup pronto para salvar ou compartilhar." });
      } else {
        const copy = new Uint8Array(bytes.byteLength);
        copy.set(bytes);
        const blob = new Blob([copy], { type: "application/x-sqlite3" });
        const url = URL.createObjectURL(blob);
        const link = document.createElement("a");
        link.href = url;
        link.download = fileName;
        document.body.appendChild(link);
        link.click();
        link.remove();
        URL.revokeObjectURL(url);
        setFeedback({ kind: "success", message: "Backup baixado com sucesso." });
      }
    } catch {
      setFeedback({ kind: "error", message: "Não foi possível exportar o backup." });
    } finally {
      setBusy(null);
    }
  }

  async function handleFileChange(event: React.ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    event.target.value = "";
    if (!file) return;
    setFeedback(null);

    const confirmed = window.confirm(
      `Restaurar "${file.name}"? Os dados atuais deste aparelho serão substituídos. Faça um backup antes, se precisar.`,
    );
    if (!confirmed) return;

    setBusy("import");
    try {
      const buffer = await file.arrayBuffer();
      await importBackupBytes(new Uint8Array(buffer));
      setFeedback({ kind: "success", message: "Backup restaurado. Recarregando…" });
      window.setTimeout(() => window.location.reload(), 900);
    } catch {
      setFeedback({
        kind: "error",
        message: "Arquivo inválido ou não foi possível restaurar. Seus dados não foram alterados.",
      });
    } finally {
      setBusy(null);
    }
  }

  return (
    <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">
      <section className="space-y-4 rounded-2xl border border-border bg-surface p-5 shadow-sm">
        <div>
          <h2 className="text-base font-semibold text-text">Backup local (.sqlite)</h2>
          <p className="text-xs leading-5 text-muted">
            Exporte uma cópia completa dos seus registros ou restaure um backup salvo neste aparelho.
          </p>
        </div>

        <div className="space-y-2">
          <button
            type="button"
            onClick={() => void handleExport()}
            disabled={busy !== null}
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90 disabled:opacity-50"
          >
            <Download size={16} aria-hidden="true" />
            {busy === "export" ? "Exportando…" : "Exportar backup (.sqlite)"}
          </button>

          <input
            ref={fileInputRef}
            type="file"
            accept=".sqlite,.db"
            onChange={(e) => void handleFileChange(e)}
            className="sr-only"
            aria-label="Selecionar arquivo de backup"
            id="backup-import-input"
          />
          <label
            htmlFor="backup-import-input"
            className={`flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl border border-border bg-surface-muted px-4 py-2.5 text-sm font-semibold text-text transition-colors hover:bg-surface-muted/80 ${
              busy !== null ? "pointer-events-none opacity-50" : ""
            }`}
          >
            <Upload size={16} aria-hidden="true" />
            {busy === "import" ? "Restaurando…" : "Importar backup (.sqlite)"}
          </label>
        </div>

        {feedback && (
          <p
            role={feedback.kind === "error" ? "alert" : "status"}
            className={`text-xs font-medium ${feedback.kind === "error" ? "text-accent" : "text-primary"}`}
          >
            {feedback.message}
          </p>
        )}
      </section>

      <section className="space-y-4 rounded-2xl border border-border bg-surface-muted p-5 shadow-sm">
        <div className="flex items-start gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl border border-border/60 bg-surface text-primary">
            <Palette size={20} aria-hidden="true" />
          </div>
          <div>
            <h2 className="text-base font-semibold text-text">Aparência</h2>
            <p className="text-xs leading-5 text-muted">Escolha o tema mais confortável para você.</p>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-2" role="group" aria-label="Tema do aplicativo">
          {([
            { value: "light", label: "Claro" },
            { value: "dark", label: "Escuro" },
          ] as const).map(({ value, label }) => {
            const selected = mounted && theme === value;
            return (
              <button
                key={value}
                type="button"
                onClick={() => setTheme(value)}
                aria-pressed={selected}
                className={`rounded-xl border px-3 py-2.5 text-sm font-semibold transition-colors ${
                  selected
                    ? "border-primary bg-primary text-primary-foreground"
                    : "border-border bg-surface text-muted hover:text-text"
                }`}
              >
                {label}
              </button>
            );
          })}
        </div>
      </section>
    </div>
  );
}
