// GANTI DATA CONTOH SEBELUM WEBSITE DIPUBLIKASIKAN
const WEDDING_DATE = new Date("2026-12-28T08:00:00+07:00");
const MAPS_URL = "https://maps.app.goo.gl/5W3LcBQXRc8ooLTr6"; // Ganti dengan link lokasi acara.
const ACCOUNT_NUMBER = "083835725994"; // Ganti nomor rekening.

const params = new URLSearchParams(window.location.search);
const guestName = params.get("to") || "Tamu Undangan";
document.getElementById("guestName").textContent = guestName;
document.getElementById("rsvpName").value = guestName;
document.getElementById("bookName").value = guestName;
document.getElementById("mapsLink").href = MAPS_URL;
document.getElementById("accountNumber").textContent = ACCOUNT_NUMBER;

const music = document.getElementById("weddingMusic");
const musicToggle = document.getElementById("musicToggle");
let isPlaying = false;
document.getElementById("openInvitation").addEventListener("click", async () => {
  document.getElementById("cover").classList.add("is-hidden");
  document.getElementById("invitation").classList.remove("is-hidden");
  try { await music.play(); isPlaying = true; } catch { isPlaying = false; }
});
musicToggle.addEventListener("click", async () => {
  if (isPlaying) { music.pause(); isPlaying = false; }
  else { try { await music.play(); isPlaying = true; } catch {} }
  musicToggle.textContent = isPlaying ? "♫" : "♪";
});
function updateCountdown(){
  let remaining = Math.max(0, WEDDING_DATE.getTime() - Date.now());
  const units = {days:86400000,hours:3600000,minutes:60000,seconds:1000};
  for (const [id,unit] of Object.entries(units)){
    document.getElementById(id).textContent = String(Math.floor(remaining/unit)).padStart(2,"0");
    remaining %= unit;
  }
}
updateCountdown(); setInterval(updateCountdown,1000);
document.getElementById("copyAccount").addEventListener("click", async () => {
  try { await navigator.clipboard.writeText(ACCOUNT_NUMBER); document.getElementById("copyAccount").textContent="Nomor berhasil disalin"; }
  catch { alert("Silakan salin nomor rekening: "+ACCOUNT_NUMBER); }
});
// RSVP dan buku tamu masih demo. Integrasi Supabase dilakukan pada tahap berikutnya.
document.getElementById("rsvpForm").addEventListener("submit",e=>{e.preventDefault();document.getElementById("rsvpStatus").textContent="Form berhasil diuji. Data belum tersimpan; database belum dihubungkan.";});
document.getElementById("guestbookForm").addEventListener("submit",e=>{e.preventDefault();alert("Form demo. Buku tamu akan aktif setelah database dihubungkan.");});
