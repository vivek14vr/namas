// Try one different local photo, even when the usual backup is the failed file.
export function replaceMissingPhoto(event) {
  const img = event.currentTarget;
  if (img.dataset.fallback) {
    img.style.visibility = 'hidden';
    return false;
  }
  img.dataset.fallback = 'true';
  img.src = img.getAttribute('src') === '/media/floor.webp' ? '/media/stage.webp' : '/media/floor.webp';
  return true;
}
