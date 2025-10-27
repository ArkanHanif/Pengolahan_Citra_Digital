function showImage(type) {
  const img = document.getElementById("filterImage");
  const caption = document.getElementById("caption");

  img.style.opacity = 0;
  setTimeout(() => {
    img.src = `images/${type}.png`;
    img.style.opacity = 1;
  }, 200);

  const captions = {
    original: "Citra asli sebelum dilakukan proses morfologi.",
    erosion: "Erosion: mengikis batas objek foreground.",
    dilation: "Dilation: memperluas area objek dan menutup celah.",
    opening: "Opening: menghapus noise kecil di sekitar objek.",
    closing: "Closing: menutup lubang di dalam objek.",
    erosion_diff: "Perbedaan antara citra asli dan hasil Erosion.",
    dilation_diff: "Perbedaan antara citra asli dan hasil Dilation.",
    opening_diff: "Perbedaan antara citra asli dan hasil Opening.",
    closing_diff: "Perbedaan antara citra asli dan hasil Closing."
  };

  caption.textContent = captions[type];
}
