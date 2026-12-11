const STORAGE_KEY = "ecotrack_requests_v1";
const $ = (id) => document.getElementById(id);
const today = new Date();
$("today").textContent = today.toLocaleDateString("en-IN", {day:"numeric", month:"short", year:"numeric"});
$("pickupDate").min = today.toISOString().slice(0,10);
$("pickupDate").value = today.toISOString().slice(0,10);

function demoData(){
  const d = today.toISOString().slice(0,10);
  return [
    {id:"WT-1001",resident:"Ananya Rao",area:"BTM Layout, 2nd Stage",wasteType:"Wet waste",pickupDate:d,status:"Pending",notes:"Near community park"},
    {id:"WT-1002",resident:"Rahul Nair",area:"Jayanagar, 4th Block",wasteType:"Dry waste",pickupDate:d,status:"In Progress",notes:""},
    {id:"WT-1003",resident:"Meera S",area:"JP Nagar, 6th Phase",wasteType:"E-waste",pickupDate:d,status:"Collected",notes:"Old cables and small electronics"}
  ];
}
function getRequests(){
  try { const saved = localStorage.getItem(STORAGE_KEY); return saved ? JSON.parse(saved) : demoData(); }
  catch { return demoData(); }
}
let requests = getRequests();
function save(){ localStorage.setItem(STORAGE_KEY, JSON.stringify(requests)); }
function safe(value){return String(value ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
function showToast(message){const t=$("toast");t.textContent=message;t.classList.add("show");setTimeout(()=>t.classList.remove("show"),2400);}
function render(){
  $("totalCount").textContent=requests.length;
  $("pendingCount").textContent=requests.filter(r=>r.status==="Pending").length;
  $("progressCount").textContent=requests.filter(r=>r.status==="In Progress").length;
  $("collectedCount").textContent=requests.filter(r=>r.status==="Collected").length;
  const q=$("searchInput").value.toLowerCase();
  const filter=$("statusFilter").value;
  const visible=requests.filter(r=>(filter==="All"||r.status===filter)&&(`${r.id} ${r.resident} ${r.area} ${r.wasteType}`.toLowerCase().includes(q)));
  $("requestRows").innerHTML=visible.map(r=>`<tr>
    <td><span class="id">${safe(r.id)}</span></td>
    <td><strong>${safe(r.resident)}</strong><small>${safe(r.area)}</small></td>
    <td>${safe(r.wasteType)}</td><td>${safe(r.pickupDate)}</td>
    <td><span class="status ${r.status.replace(" ","-")}">${safe(r.status)}</span></td>
    <td><select class="status-select" data-id="${safe(r.id)}" aria-label="Update status for ${safe(r.id)}">
      ${["Pending","In Progress","Collected"].map(s=>`<option ${r.status===s?"selected":""}>${s}</option>`).join("")}
    </select></td></tr>`).join("");
  $("emptyState").hidden=visible.length!==0;
}
$("requestForm").addEventListener("submit",e=>{
  e.preventDefault();
  const data=new FormData(e.currentTarget);
  const id="WT-"+String(1001+Math.max(0,...requests.map(r=>Number(r.id.split("-")[1])||0)-1000)+1).padStart(4,"0");
  requests.unshift({id,resident:data.get("resident").trim(),area:data.get("area").trim(),wasteType:data.get("wasteType"),pickupDate:data.get("pickupDate"),notes:data.get("notes").trim(),status:"Pending"});
  save();render();e.currentTarget.reset();$("pickupDate").value=today.toISOString().slice(0,10);showToast("Pickup request submitted: "+id);
  $("requests").scrollIntoView({behavior:"smooth"});
});
$("requestRows").addEventListener("change",e=>{
  if(!e.target.matches(".status-select"))return;
  const item=requests.find(r=>r.id===e.target.dataset.id);
  if(item){item.status=e.target.value;save();render();showToast(`${item.id} updated to ${item.status}`);}
});
$("searchInput").addEventListener("input",render);
$("statusFilter").addEventListener("change",render);
render();
