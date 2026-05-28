export function highQualityFlagUrl(url) {
  if (!url || typeof url !== 'string') return url;
  return url
    .replace('/w20/', '/w320/')
    .replace('/w40/', '/w320/')
    .replace('/w80/', '/w320/')
    .replace('/w160/', '/w320/');
}
