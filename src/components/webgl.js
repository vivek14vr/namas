// Webviews may deny canvas access by throwing instead of returning null.
export function getWebGL(canvas, options) {
  try {
    return canvas?.getContext('webgl2', options);
  } catch {
    return null;
  }
}
