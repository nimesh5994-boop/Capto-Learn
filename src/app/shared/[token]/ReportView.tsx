import type { Block, Run } from "@/lib/research/report";

function Runs({ runs }: { runs: Run[] }) {
  return (
    <>
      {runs.map((r, i) => (r.bold ? <strong key={i}>{r.text}</strong> : r.italic ? <em key={i}>{r.text}</em> : <span key={i}>{r.text}</span>))}
    </>
  );
}

/** The report's blocks as a readable page, for the reviewer who has opened the shared link. */
export function ReportView({ blocks }: { blocks: Block[] }) {
  const meta = blocks.filter((b): b is Extract<Block, { kind: "meta" }> => b.kind === "meta");
  const rest = blocks.filter((b) => b.kind !== "meta");
  const titleAt = rest.findIndex((b) => b.kind === "title");
  return (
    <div className="stack" style={{ gap: 12 }}>
      {rest.map((b, i) => {
        switch (b.kind) {
          case "title":
            return (
              <div key={i}>
                <h1 style={{ marginBottom: 8 }}>{b.text}</h1>
                {i === titleAt && (
                  <table className="table">
                    <tbody>
                      {meta.map((m, j) => (
                        <tr key={j}>
                          <th style={{ width: "26%", textAlign: "left" }}>{m.label}</th>
                          <td>{m.value}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                )}
              </div>
            );
          case "h2":
            return (
              <h2 key={i} style={{ margin: "14px 0 0" }}>
                {b.text}
              </h2>
            );
          case "h3":
            return (
              <h3 key={i} style={{ margin: "10px 0 0" }}>
                {b.text} {b.tag && <span className={`pill ${b.tag === "Correct" ? "pill-accepted" : b.tag === "Incorrect" ? "pill-declined" : ""}`}>{b.tag}</span>}
              </h3>
            );
          case "p":
            return (
              <p key={i} className={b.tone === "muted" ? "small muted" : b.tone === "warning" ? "small" : undefined} style={{ margin: 0, color: b.tone === "warning" ? "var(--warning)" : undefined }}>
                <Runs runs={b.runs} />
              </p>
            );
          case "list":
            return (
              <ul key={i} style={{ margin: 0, paddingLeft: 20 }}>
                {b.items.map((it, j) => (
                  <li key={j} className="small">
                    <Runs runs={it} />
                  </li>
                ))}
              </ul>
            );
          case "table":
            return (
              <div key={i} style={{ overflowX: "auto" }}>
                <table className="table">
                  <thead>
                    <tr>
                      {b.header.map((h, j) => (
                        <th key={j}>
                          <Runs runs={h} />
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {b.rows.map((row, j) => (
                      <tr key={j}>
                        {row.map((c, k) => (
                          <td key={k} className="small">
                            <Runs runs={c} />
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            );
          default:
            return null;
        }
      })}
    </div>
  );
}
