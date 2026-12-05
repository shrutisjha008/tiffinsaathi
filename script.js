const messageEl = document.getElementById('message');
const bodyEl = document.getElementById('ordersBody');
const feedbackEl = document.getElementById('feedback');
let orderCount = 3;
let pendingCount = 2;

function titleCase(value){return value.trim().replace(/\b\w/g, c => c.toUpperCase());}
function extractOrder(raw){
  const text = raw.trim();
  if(!text) return null;
  const nameMatch = text.match(/(?:name\s*[:=-]?\s*)([a-z ]{2,30})/i);
  const name = nameMatch ? titleCase(nameMatch[1].split(/,|\.|\bdelivery\b/i)[0]) : 'New customer';
  const qtyMatch = text.match(/\b(\d+)\s*(?:x|×)?\s*(?:regular|veg|jain|tiffin|meal)/i);
  const quantity = qtyMatch ? Math.max(1, Math.min(20, Number(qtyMatch[1]))) : 1;
  const lower = text.toLowerCase();
  let type = lower.includes('jain') ? 'Jain' : (lower.includes('non-veg') || lower.includes('chicken')) ? 'Non-veg' : lower.includes('regular') ? 'Regular' : 'Veg';
  const timeMatch = text.match(/\b(\d{1,2}(?::\d{2})?\s*(?:am|pm))\b/i);
  const time = timeMatch ? timeMatch[1].toUpperCase() : 'Time not set';
  return {name, quantity, type, time};
}

document.getElementById('processBtn').addEventListener('click', () => {
  const raw = messageEl.value;
  const order = extractOrder(raw);
  if(!order){feedbackEl.textContent = 'Please paste a customer message first.'; return;}
  const row = document.createElement('tr');
  const cells = [
    `<strong>${escapeHtml(order.name)}</strong><small>New order · demo</small>`,
    `${order.quantity} × ${escapeHtml(order.type)}`,
    escapeHtml(order.time),
    '<span class="pill pending">Review needed</span>'
  ];
  cells.forEach((content) => { const td=document.createElement('td'); td.innerHTML=content; row.appendChild(td); });
  bodyEl.prepend(row);
  orderCount += 1; pendingCount += 1;
  document.getElementById('totalOrders').textContent = orderCount;
  document.getElementById('pendingOrders').textContent = pendingCount;
  feedbackEl.textContent = `Order extracted for ${order.name}. Please review details before confirming.`;
  messageEl.value = '';
});
function escapeHtml(value){return value.replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));}
