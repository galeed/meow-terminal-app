import { useEffect, useRef, useState } from "react";
import { cwdPath, runCommand, type Cwd, type OutLine } from "@/lib/shell";
import { bootLines, freshVfs, isDistro, practiceWhere, runPractice, type Vfs } from "@/lib/practice";
import { openPage } from "@/lib/navigate";
import { useMeow, type CursorShape } from "@/lib/store";

const INTRO: OutLine[] = [
  { tone: "title", text: "MEOW TERMINAL  ·  manual de Linux" },
  { tone: "text", text: "Lector de estudio. No ejecuta órdenes en tu máquina." },
  { tone: "dim", text: "help · man linux · practica ubuntu" },
  { tone: "text", text: "" },
];

const SHAPES: { id: CursorShape; label: string }[] = [
  { id: "block", label: "Bloque" },
  { id: "beam", label: "Barra" },
  { id: "underline", label: "Subrayado" },
];

export function CliView({ cwd, setCwd }: { cwd: Cwd; setCwd: (cwd: Cwd) => void }) {
  const pageId = useMeow((state) => state.pageId);
  const notes = useMeow((state) => state.notes);
  const setMode = useMeow((state) => state.setMode);
  const addNote = useMeow((state) => state.addNote);
  const setPractice = useMeow((state) => state.setPractice);
  const practice = useMeow((state) => state.practice);
  const shape = useMeow((state) => state.cursorShape);
  const blink = useMeow((state) => state.cursorBlink);
  const setCursorShape = useMeow((state) => state.setCursorShape);
  const setCursorBlink = useMeow((state) => state.setCursorBlink);
  const distro = practice && isDistro(practice) ? practice : null;
  const [lines, setLines] = useState<OutLine[]>(() => (distro ? bootLines(distro) : INTRO));
  const [vfs, setVfs] = useState<Vfs | null>(() => (distro ? freshVfs(distro) : null));
  const [value, setValue] = useState("");
  const [pos, setPos] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const endRef = useRef<HTMLDivElement>(null);
  const history = useRef<string[]>([]);
  const cursor = useRef(-1);
  const seen = useRef(practice);

  useEffect(() => {
    if (seen.current === practice) return;
    seen.current = practice;
    if (practice && isDistro(practice)) {
      setVfs(freshVfs(practice));
      setLines(bootLines(practice));
    } else {
      setVfs(null);
      setLines(INTRO);
    }
    setValue("");
    setPos(0);
  }, [practice]);

  useEffect(() => {
    if (window.matchMedia("(pointer: fine)").matches) inputRef.current?.focus();
  }, [distro]);

  useEffect(() => {
    endRef.current?.scrollIntoView({ block: "end" });
  }, [lines]);

  function place(next: string) {
    setValue(next);
    setPos(next.length);
    requestAnimationFrame(() => inputRef.current?.setSelectionRange(next.length, next.length));
  }

  function submit(raw: string) {
    const trimmed = raw.trim();
    if (!trimmed) return;
    history.current.push(trimmed);
    cursor.current = -1;
    if (distro && vfs) {
      const where = practiceWhere(distro, vfs);
      const result = runPractice(trimmed, distro, vfs);
      if (result.effect === "clear") setLines([]);
      else if (result.effect === "gui") setMode("gui");
      else if (result.effect === "manual") setPractice(null);
      else if (result.effect && typeof result.effect === "object") setPractice(result.effect.practice);
      else {
        setLines((prev) => [...prev, { tone: "cmd", text: `${where.host}:${where.path}$ ${trimmed}` }, ...result.lines, { tone: "text", text: "" }]);
      }
      if (result.effect !== "manual" && !(result.effect && typeof result.effect === "object")) setVfs(result.vfs);
      place("");
      return;
    }

    const result = runCommand(trimmed, cwd, { pageId, notes });
    if (result.effect?.type === "clear") setLines([]);
    else if (result.effect?.type === "practice") setPractice(result.effect.id);
    else {
      setLines((prev) => [...prev, { tone: "cmd", text: `${cwdPath(cwd)}$ ${trimmed}` }, ...result.lines, { tone: "text", text: "" }]);
    }
    setCwd(result.cwd);
    if (result.effect?.type === "page") openPage(result.effect.id);
    if (result.effect?.type === "note") addNote(result.effect.pageId, result.effect.text);
    if (result.effect?.type === "gui") setMode("gui");
    place("");
  }

  const where = distro && vfs ? practiceWhere(distro, vfs) : { host: "meow@manual", path: cwdPath(cwd) };
  const under = value.slice(pos, pos + 1);
  const before = value.slice(0, pos);
  const after = shape === "block" ? value.slice(pos + (under ? 1 : 0)) : value.slice(pos);

  return (
    <section className="cli" aria-label={distro ? `Consola de práctica de ${distro}` : "Terminal del manual"}>
      <div className="cli-log">
        {lines.map((line, index) => (
          <div key={`${index}-${line.text.slice(0, 12)}`} className={`cli-line ${line.tone}`}>
            {line.text || " "}
          </div>
        ))}
        <div ref={endRef} />
      </div>
      <form
        className="cli-form"
        onSubmit={(event) => {
          event.preventDefault();
          submit(value);
        }}
      >
        <div className="cursor-bar" role="group" aria-label="Cursor, como en Konsole">
          {SHAPES.map((item) => (
            <button
              key={item.id}
              type="button"
              className="btn"
              aria-pressed={shape === item.id}
              onClick={() => setCursorShape(item.id)}
            >
              {item.label}
            </button>
          ))}
          <button type="button" className="btn" aria-pressed={blink} onClick={() => setCursorBlink(!blink)}>
            Parpadeo
          </button>
        </div>
        <div className="cli-entry" onClick={() => inputRef.current?.focus()}>
          <div className="cli-visual" aria-hidden="true">
            <span className="text-primary">{where.host}</span>
            <span className="text-muted">:{where.path}</span>
            <span>$ </span>
            <span>{before}</span>
            <span className={`kcursor shape-${shape}${blink ? " is-blink opt-in" : ""}`}>{shape === "block" ? under || " " : ""}</span>
            <span>{after}</span>
          </div>
          <label className="sr" htmlFor="orden">
            Orden
          </label>
          <input
            id="orden"
            ref={inputRef}
            className="cli-ghost"
            value={value}
            autoCapitalize="off"
            autoCorrect="off"
            spellCheck={false}
            enterKeyHint="send"
            placeholder=""
            onChange={(event) => {
              setValue(event.target.value);
              setPos(event.target.selectionStart ?? event.target.value.length);
            }}
            onSelect={(event) => setPos(event.currentTarget.selectionStart ?? 0)}
            onKeyUp={(event) => setPos(event.currentTarget.selectionStart ?? 0)}
            onClick={(event) => setPos(event.currentTarget.selectionStart ?? 0)}
            onKeyDown={(event) => {
              if (event.key === "ArrowUp") {
                event.preventDefault();
                if (history.current.length === 0) return;
                const next = cursor.current < 0 ? history.current.length - 1 : Math.max(0, cursor.current - 1);
                cursor.current = next;
                place(history.current[next] ?? "");
              } else if (event.key === "ArrowDown") {
                event.preventDefault();
                if (cursor.current < 0) return;
                const next = cursor.current + 1;
                if (next >= history.current.length) {
                  cursor.current = -1;
                  place("");
                } else {
                  cursor.current = next;
                  place(history.current[next] ?? "");
                }
              }
            }}
          />
        </div>
      </form>
    </section>
  );
}
