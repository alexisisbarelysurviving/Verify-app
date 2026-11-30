"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import { fmtDate, getJSON, postJSON } from "@/lib/api";
import type { Comment, Report } from "@/lib/types";

const LIKED_KEY = "verify:liked";
const NAME_KEY = "verify:name";

function readLiked(): number[] {
  try { return JSON.parse(localStorage.getItem(LIKED_KEY) ?? "[]"); } catch { return []; }
}

export default function ReportsPanel({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [sort, setSort] = useState<"new" | "old">("new");
  const [reports, setReports] = useState<Report[] | null>(null);
  const [thread, setThread] = useState<Report | null>(null);
  const [replies, setReplies] = useState<Comment[]>([]);
  const [liked, setLiked] = useState<number[]>([]);
  const [text, setText] = useState("");
  const [name, setName] = useState("");
  const [err, setErr] = useState("");
  const dragY = useRef(0);

  useEffect(() => {
    setLiked(readLiked());
    setName(localStorage.getItem(NAME_KEY) ?? "");
  }, []);

  const load = useCallback(async () => {
    try {
      setReports(await getJSON<Report[]>(`/api/reports?sort=${sort}`));
      setErr("");
    } catch {
      setReports([]);
      setErr("Couldn’t load reports. Try again.");
    }
  }, [sort]);

  useEffect(() => {
    if (open) load();
  }, [open, load]);

  useEffect(() => {
    if (!open && thread) setThread(null);
  }, [open, thread]);

  async function toggleLike(id: number, apply: (likes: number) => void) {
    const has = liked.includes(id);
    const next = has ? liked.filter((x) => x !== id) : [...liked, id];
    setLiked(next);
    try { localStorage.setItem(LIKED_KEY, JSON.stringify(next)); } catch {}
    try {
      const r = await postJSON<{ likes: number }>(`/api/comments/${id}/like`, { delta: has ? -1 : 1 });
      apply(r.likes);
    } catch {
      setLiked(liked); // roll back
    }
  }

  async function openThread(r: Report) {
    setThread(r);
    setText(""); setErr("");
    try {
      setReplies(await getJSON<Comment[]>(`/api/reports/${r.id}/comments`));
    } catch {
      setReplies([]);
      setErr("Couldn’t load replies.");
    }
  }

  async function sendReply() {
    if (!thread || !text.trim()) return;
    setErr("");
    try { localStorage.setItem(NAME_KEY, name); } catch {}
    try {
      const c = await postJSON<Comment>(`/api/reports/${thread.id}/comments`, { author: name, body: text });
      setReplies((rs) => [...rs, c]);
      setText("");
    } catch (e) {
      setErr((e as Error).message);
    }
  }

  const like = (id: number, likes: number, apply: (l: number) => void) => (
    <button className={`lk${liked.includes(id) ? " on" : ""}`} aria-pressed={liked.includes(id)} aria-label="Like" onClick={() => toggleLike(id, apply)}>
      ♥ {likes}
    </button>
  );

  return (
    <div className={`rs${open ? " open" : ""}`} aria-label="Reports and reviews" inert={!open}>
      <div className="rh">
        <div
          className="rg"
          onPointerDown={(e) => { e.currentTarget.setPointerCapture(e.pointerId); dragY.current = e.clientY; }}
          onPointerUp={(e) => { const d = e.clientY - dragY.current; if (Math.abs(d) < 6 || d > 60) onClose(); }}
        >
          <span className="hdl" style={{ margin: "0 auto" }} />
        </div>
        <div className="row">
          <b style={{ fontSize: 18 }}>{thread ? "Replies" : "Reports and reviews"}</b>
          <button className="chip" style={{ borderStyle: "solid" }} onClick={onClose}>Close</button>
        </div>
        {!thread && (
          <div className="row" style={{ marginTop: 10 }}>
            <label htmlFor="so">Sort by</label>
            <select id="so" value={sort} onChange={(e) => setSort(e.target.value as "new" | "old")} style={{ width: "auto", padding: 8, border: "1.5px solid var(--line)", borderRadius: 10, background: "var(--bg)", color: "var(--ink)" }}>
              <option value="new">Most recent</option>
              <option value="old">Oldest first</option>
            </select>
          </div>
        )}
      </div>

      {!thread && (
        <div className="rb">
          {err && <p className="err">{err}</p>}
          {reports === null && <p className="mute">Loading…</p>}
          {reports?.map((r) => (
            <div className="card" key={r.id}>
              <div className="row"><strong>{r.product}</strong><span className="mute">{fmtDate(r.created_at)}</span></div>
              <div className="mute">Business: {r.seller || "Unknown seller"}</div>
              <div className="mute">Address: {r.address}</div>
              {r.notes && <p style={{ margin: "8px 0 0" }}>{r.notes}</p>}
              <div className="cm">
                {r.top_comment
                  ? <p><b>{r.top_comment.author}:</b> {r.top_comment.body}</p>
                  : <p className="mute">No replies yet.</p>}
                <div className="ac">
                  {r.top_comment && like(r.top_comment.id, r.top_comment.likes, (l) =>
                    setReports((rs) => rs && rs.map((x) => x.id === r.id && x.top_comment ? { ...x, top_comment: { ...x.top_comment, likes: l } } : x)))}
                  <button className="rp" onClick={() => openThread(r)}>Reply{r.comment_count ? ` · ${r.comment_count}` : ""}</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {thread && (
        <div className="rb">
          <button className="chip" style={{ borderStyle: "solid", margin: "12px 0 4px" }} onClick={() => { setThread(null); load(); }}>← Back</button>
          <div className="card">
            <strong>{thread.product}</strong>
            <div className="mute">Business: {thread.seller || "Unknown seller"}</div>
            <div className="mute">Address: {thread.address}</div>
            {thread.notes && <p style={{ margin: "8px 0 0" }}>{thread.notes}</p>}
          </div>
          <input value={name} maxLength={40} onChange={(e) => setName(e.target.value)} placeholder="Your name (optional)" aria-label="Your name" />
          <div className="cf">
            <input value={text} maxLength={1000} onChange={(e) => setText(e.target.value)} onKeyDown={(e) => e.key === "Enter" && sendReply()} placeholder="Write a reply" aria-label="Write a reply" />
            <button className="bt" onClick={sendReply}>Reply</button>
          </div>
          {err && <p className="err" role="alert">{err}</p>}
          <h2 className="s" style={{ marginTop: 16 }}>Replies ({replies.length})</h2>
          {replies.length === 0 && <p className="mute">No replies yet. Be the first to reply.</p>}
          {replies.map((c) => (
            <div className="card" key={c.id}>
              <b>{c.author}</b>
              <p style={{ margin: "4px 0" }}>{c.body}</p>
              {like(c.id, c.likes, (l) => setReplies((rs) => rs.map((x) => (x.id === c.id ? { ...x, likes: l } : x))))}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
