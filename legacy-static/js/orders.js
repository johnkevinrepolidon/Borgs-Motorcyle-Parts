const STATUSES = ["New", "Contacted", "Completed", "Cancelled"];
const app = document.getElementById("app");

app.innerHTML = `<h1>Order requests</h1>
  <p class="lead">Review submitted requests, contact customers, and track each request’s status.</p>
  <div class="tools">
    <input id="q" type="search" placeholder="Search by name, number or order no." aria-label="Search orders">
    <select id="fs" aria-label="Filter by status"><option value="">All statuses</option>${STATUSES.map(s => `<option>${s}</option>`).join("")}</select>
  </div>
  <div class="card tbl" id="list"></div>`;

function draw() {
  const all = getOrders();
  const q = document.getElementById("q").value.toLowerCase();
  const fs = document.getElementById("fs").value;
  const rows = all.filter(o => (!fs || o.status === fs) &&
    (!q || [o.id, o.customer.name, o.customer.contact].join(" ").toLowerCase().includes(q)));
  const list = document.getElementById("list");

  if (!rows.length) {
    list.innerHTML = `<div class="empty"><strong>${all.length ? "No requests match your search." : "No order requests yet."}</strong><br>${all.length ? "Try a different name or status." : "Requests sent from the checkout page will appear here."}</div>`;
    return;
  }

  list.innerHTML = `<table><thead><tr><th>Order no.</th><th>Customer</th><th>Total</th><th>Status</th><th>Details</th></tr></thead><tbody>` +
    rows.map(o => `<tr>
      <td><span class="num">${o.id}</span><small style="display:block;color:var(--muted)">${new Date(o.createdAt).toLocaleString("en-PH", { dateStyle: "medium", timeStyle: "short" })}</small></td>
      <td><strong>${esc(o.customer.name)}</strong><br><a href="tel:${esc(o.customer.contact)}" style="color:var(--red);font-weight:600">${esc(o.customer.contact)}</a></td>
      <td><span class="price">${peso(o.total)}</span></td>
      <td><span class="badge s-${o.status}">${o.status}</span><br>
        <select data-id="${o.id}" aria-label="Change status for ${o.id}" style="margin-top:6px;padding:5px 8px;width:auto">${STATUSES.map(s => `<option${s === o.status ? " selected" : ""}>${s}</option>`).join("")}</select></td>
      <td><details><summary>${o.items.length} item${o.items.length > 1 ? "s" : ""} · ${o.customer.fulfillment}</summary>
        ${o.items.map(i => `<div class="line"><div>${esc(i.name)}<small>${esc(i.brand)} · ${peso(i.unitPrice)} × ${i.qty}</small></div><span class="price">${peso(i.lineTotal)}</span></div>`).join("")}
        ${o.customer.address ? `<p class="note"><strong>Deliver to:</strong> ${esc(o.customer.address)}</p>` : ""}
        ${o.customer.notes ? `<p class="note"><strong>Notes:</strong> ${esc(o.customer.notes)}</p>` : ""}
      </details></td></tr>`).join("") + `</tbody></table>`;

  list.querySelectorAll("select[data-id]").forEach(s => {
    s.onchange = () => {
      saveOrders(getOrders().map(o => o.id === s.dataset.id ? { ...o, status: s.value } : o));
      draw();
    };
  });
}

document.getElementById("q").oninput = draw;
document.getElementById("fs").onchange = draw;
draw();