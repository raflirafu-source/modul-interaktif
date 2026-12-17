const soal = document.querySelectorAll("fieldset");
const skor = document.getElementById("skor");

document.getElementById("cek").onclick = () => {
  if ([...soal].some(f => !f.querySelector(":checked"))) {
    skor.textContent = "Jawab semua soal pilihan ganda terlebih dahulu.";
    return;
  }
  let benar = 0;
  soal.forEach(f => {
    const tepat = f.querySelector(":checked").value === f.dataset.kunci;
    f.className = tepat ? "benar" : "salah";
    if (tepat) benar++;
  });
  skor.textContent = `Benar ${benar} dari ${soal.length}. Nilai: ${Math.round(benar / soal.length * 100)}`;
};

document.getElementById("ulang").onclick = () => {
  soal.forEach(f => {
    f.className = "";
    f.querySelectorAll("input").forEach(i => (i.checked = false));
  });
  skor.textContent = "";
};

// Tandai menu sesuai bagian yang sedang dibaca
const menu = document.querySelectorAll("nav a");
const pantau = new IntersectionObserver(daftar => {
  daftar.filter(d => d.isIntersecting).forEach(d => {
    menu.forEach(a => a.classList.toggle("aktif", a.hash === "#" + d.target.id));
  });
}, { rootMargin: "-20% 0px -70% 0px" });
document.querySelectorAll("section").forEach(s => pantau.observe(s));
