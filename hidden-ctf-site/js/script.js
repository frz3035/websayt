// Mobile menu toggle
const navToggle = document.getElementById('navToggle');
const navMenu = document.getElementById('navMenu');
if (navToggle && navMenu){
  navToggle.addEventListener('click', () => {
    const open = navMenu.classList.toggle('open');
    navToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
  });
}

// Countdown to Sept 5, 2025 19:00 (UTC+6)
const t = new Date('2025-09-05T19:00:00+06:00').getTime();
const dEl = document.getElementById('cd-days');
const hEl = document.getElementById('cd-hours');
const mEl = document.getElementById('cd-mins');
const sEl = document.getElementById('cd-secs');

function pad(n){ return String(n).padStart(2,'0') }
function tick(){
  const now = Date.now();
  let diff = Math.max(0, t - now);
  const days = Math.floor(diff / (1000*60*60*24)); diff -= days*(1000*60*60*24);
  const hours = Math.floor(diff / (1000*60*60)); diff -= hours*(1000*60*60);
  const mins = Math.floor(diff / (1000*60)); diff -= mins*(1000*60);
  const secs = Math.floor(diff / 1000);
  if(dEl){ dEl.textContent = pad(days) }
  if(hEl){ hEl.textContent = pad(hours) }
  if(mEl){ mEl.textContent = pad(mins) }
  if(sEl){ sEl.textContent = pad(secs) }
}
tick();
setInterval(tick, 1000);

// "Add to Calendar" (ICS) generator
// Local event: 2025-09-05 19:00 to 23:00 UTC+6 => 13:00 to 17:00 UTC
function toICSDate(dt){
  // dt as Date in UTC -> YYYYMMDDTHHMMSSZ
  const y = dt.getUTCFullYear();
  const M = String(dt.getUTCMonth()+1).padStart(2,'0');
  const D = String(dt.getUTCDate()).padStart(2,'0');
  const h = String(dt.getUTCHours()).padStart(2,'0');
  const m = String(dt.getUTCMinutes()).padStart(2,'0');
  const s = String(dt.getUTCSeconds()).padStart(2,'0');
  return `${y}${M}${D}T${h}${m}${s}Z`;
}

const addBtn = document.getElementById('addCalBtn');
if (addBtn){
  addBtn.addEventListener('click', () => {
    // Start/end in UTC
    const startUTC = new Date('2025-09-05T13:00:00Z');
    const endUTC   = new Date('2025-09-05T17:00:00Z');
    const stamp = toICSDate(new Date());
    const ics = [
      'BEGIN:VCALENDAR',
      'VERSION:2.0',
      'PRODID:-//Hidden Investigations//Mini CTF//EN',
      'BEGIN:VEVENT',
      `UID:mini-ctf-2025-0905@hiddeninvestigations`,
      `DTSTAMP:${stamp}`,
      `DTSTART:${toICSDate(startUTC)}`,
      `DTEND:${toICSDate(endUTC)}`,
      'SUMMARY:Hidden Investigations — Mini CTF',
      'DESCRIPTION:Beginner-friendly, solo competition. ~5+ challenges. 7–11 PM (UTC+6).',
      'LOCATION:Online',
      'END:VEVENT',
      'END:VCALENDAR'
    ].join('\r\n');

    const blob = new Blob([ics], {type:'text/calendar'});
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'hidden-investigations-mini-ctf.ics';
    document.body.appendChild(a);
    a.click();
    setTimeout(()=>{ URL.revokeObjectURL(url); a.remove(); }, 0);
  });
}
