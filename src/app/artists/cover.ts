// A small family of screen-printed sleeves for the gallery. The angle and
// centre of each repeated ellipse change the shape of the grooves.
export function cover(index: number) {
  const inverse = index % 3 === 1;
  const paper = inverse ? '#e3e1da' : '#17191e';
  const ink = inverse ? '#18191c' : '#eeeef0';
  const offset = 26 + (index * 17) % 80;
  const angle = [5, 3, 8, 4, 6, 10, 2][index % 7];
  const group = Array.from({ length: 8 }, (_, k) =>
    `<use xlink:href="#ring" transform="rotate(${k * angle})"/>`
  ).join('');
  const ellipses = Array.from({ length: 6 }, (_, k) =>
    `<use xlink:href="#group" transform="rotate(${k * 8 * angle})"/>`
  ).join('');
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="512" height="512">
    <rect width="512" height="512" fill="${paper}"/>
    <defs>
      <ellipse id="ring" cx="${offset}" rx="${202 - offset}" ry="${80 + index * 7}"/>
      <g id="group">${group}</g>
    </defs>
    <g transform="translate(256 256) rotate(${index * 37})" stroke="${ink}" fill="none" stroke-width="1.6">${ellipses}</g>
    <circle cx="256" cy="256" r="23" fill="${paper}"/>
    <circle cx="256" cy="256" r="7" fill="${ink}"/>
  </svg>`;
  return 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
}
