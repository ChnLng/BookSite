"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import { useAuth } from "@/components/auth-provider";

type Purchase = { id: string; user_name: string; user_email: string; book_title: string | null; resource_title: string | null; amount_paid: number | null; currency: string | null; payment_status: string; paid_at: string | null; refunded_at: string | null; last_downloaded_at: string | null; download_count: number | null };

export function AdminPurchaseSearch() {
  const { session } = useAuth();
  const [q, setQ] = useState("");
  const [rows, setRows] = useState<Purchase[]>([]);
  const [message, setMessage] = useState("");
  const [filter, setFilter] = useState("");
  const [busy, setBusy] = useState("");
  const [pending, setPending] = useState(true);
  const seq = useRef(0);
  const load = useCallback(async () => {
    if (!session?.access_token) return;
    const id = ++seq.current;
    setPending(true);
    try {
      const response = await fetch(`/api/admin/purchases?q=${encodeURIComponent(q)}`, { headers: { Authorization: `Bearer ${session.access_token}` }, cache: "no-store" });
      const data = await response.json();
      if (id !== seq.current) return;
      if (!response.ok) throw new Error();
      setMessage(old => old === "订单读取失败，请重试。" ? "" : old);
      setRows(data.purchases || []);
    } catch {
      if (id === seq.current) { setRows([]); setMessage("订单读取失败，请重试。"); }
    } finally { if (id === seq.current) setPending(false); }
  }, [q, session?.access_token]);
  useEffect(() => {
    const timer = window.setTimeout(() => void load(), 280);
    return () => { seq.current++; window.clearTimeout(timer); };
  }, [load]);
  const refund = async (row: Purchase) => {
    if (busy) return;
    const reason = window.prompt("退款原因（选填，取消则不退款）");
    if (reason === null || !window.confirm(`确认退款 ${row.amount_paid} ${row.currency}？\n${row.book_title || row.resource_title} · ${row.user_email}`)) return;
    setBusy(row.id);
    try {
      const response = await fetch(`/api/admin/purchases/${row.id}/refund`, { method: "POST", headers: { Authorization: `Bearer ${session?.access_token}`, "Content-Type": "application/json" }, body: JSON.stringify({ reason }) });
      const data = await response.json();
      setMessage(data.ok ? "退款已确认。" : data.message || "请核对支付平台的退款状态。");
      await load();
    } catch {setMessage("连接中断，请先核对支付平台的退款状态。");}
    finally {setBusy("");}
  };
  const filtered = rows.filter(row => !filter || (filter === "unused"
    ? row.payment_status === "paid" && !row.download_count && !row.refunded_at : row.payment_status === filter));
  const formatDate = (value: string | null) => value ? new Date(value).toLocaleString("fr-FR") : "—";

  return (
    <div className="section-block admin-purchase-section">
      <p className="muted">按用户名、邮箱、日期或商品名称搜索。历史记录不会随商品删除而消失。</p>
      <div className="manage-filters">
        <input className="input" value={q} onChange={(event) => setQ(event.target.value)} type="search" aria-label="搜索订单" placeholder="姓名、邮箱、日期或商品名" />
        <select className="input" aria-label="付款状态" value={filter} onChange={e=>setFilter(e.target.value)}>
          <option value="">全部状态</option><option value="paid">已付款</option><option value="unused">已付款未下载</option>
          <option value="free">免费</option><option value="refund_pending">退款处理中</option><option value="refunded">已退款</option>
        </select>
        <button className="pill-button" type="button" onClick={() => void load()}>刷新订单</button>
        <span role="status">{pending ? "读取中…" : filtered.length + " 条"}</span>
      </div>
      {message ? <p className="admin-action-status">{message}</p> : null}
      <div className="admin-table-wrap admin-purchase-table-wrap">
        <table className="admin-data-table admin-purchase-table">
          <colgroup>
            <col className="purchase-col-product" />
            <col className="purchase-col-user" />
            <col className="purchase-col-status" />
            <col className="purchase-col-dates" />
            <col className="purchase-col-count" />
            <col className="purchase-col-payment" />
          </colgroup>
          <thead>
            <tr>
              <th>商品 Produit</th>
              <th>用户 Utilisateur</th>
              <th>状态 Statut</th>
              <th>购买 / 最后下载</th>
              <th>下载</th>
              <th>金额 / 操作</th>
            </tr>
          </thead>
          <tbody>
            {pending ? <tr><td colSpan={6}>正在读取…</td></tr> : filtered.length === 0 ? (
              <tr><td className="admin-table-empty" colSpan={6}>暂无购买记录 · Aucun achat enregistré.</td></tr>
            ) : filtered.map((row) => (
              <tr key={row.id}>
                <td><span className="purchase-cell-clamp">{row.book_title || row.resource_title || "Produit"}</span></td>
                <td>
                  <span className="purchase-cell-line">{row.user_name || "—"}</span>
                  <span className="purchase-cell-line purchase-cell-muted">{row.user_email || "—"}</span>
                </td>
                <td>
                  <span className="purchase-cell-line">{row.payment_status || "—"}</span>
                  {row.refunded_at ? <span className="purchase-cell-line purchase-cell-muted">退款 {formatDate(row.refunded_at)}</span> : null}
                </td>
                <td>
                  <span className="purchase-cell-line">购买 {formatDate(row.paid_at)}</span>
                  <span className="purchase-cell-line purchase-cell-muted">下载 {formatDate(row.last_downloaded_at)}</span>
                </td>
                <td>{row.download_count || 0}</td>
                <td>
                  <span className="purchase-cell-line purchase-amount">{Number(row.amount_paid || 0).toFixed(2)} {row.currency || "EUR"}</span>
                  {row.payment_status === "paid" && !row.refunded_at && Number(row.amount_paid) > 0 ? (
                    <button className="purchase-refund-button" disabled={!!busy} type="button" onClick={() => void refund(row)}>退款 Rembourser</button>
                  ) : null}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
