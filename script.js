
/* ========================================
   MIN PLANERING 2.0
   JAVASCRIPT
   ======================================== */

'use strict';


/* 1. GRUNDLÄGGANDE HJÄLPFUNKTIONER */

const $ = id => document.getElementById(id);

const el = (tag, cls, txt) => {
    const e = document.createElement(tag);

    if (cls) e.className = cls;

    if (txt !== undefined) {
        e.textContent = txt;
    }

    return e;
};

const btn = (txt, fn, cls = '') => {
    const e = el('button', cls, txt);

    e.type = 'button';
    e.onclick = fn;

    return e;
};

/* Local icons — no external scripts or network connection required.
ISC License

Copyright (c) 2026 Lucide Icons and Contributors

Permission to use, copy, modify, and/or distribute this software for any
purpose with or without fee is hereby granted, provided that the above
copyright notice and this permission notice appear in all copies.

THE SOFTWARE IS PROVIDED "AS IS" AND THE AUTHOR DISCLAIMS ALL WARRANTIES
WITH REGARD TO THIS SOFTWARE INCLUDING ALL IMPLIED WARRANTIES OF
MERCHANTABILITY AND FITNESS. IN NO EVENT SHALL THE AUTHOR BE LIABLE FOR
ANY SPECIAL, DIRECT, INDIRECT, OR CONSEQUENTIAL DAMAGES OR ANY DAMAGES
WHATSOEVER RESULTING FROM LOSS OF USE, DATA OR PROFITS, WHETHER IN AN
ACTION OF CONTRACT, NEGLIGENCE OR OTHER TORTIOUS ACTION, ARISING OUT OF
OR IN CONNECTION WITH THE USE OR PERFORMANCE OF THIS SOFTWARE.

---

The following Lucide icons are derived from the Feather project:

airplay, alert-circle, alert-octagon, alert-triangle, aperture, arrow-down-circle, arrow-down-left, arrow-down-right, arrow-down, arrow-left-circle, arrow-left, arrow-right-circle, arrow-right, arrow-up-circle, arrow-up-left, arrow-up-right, arrow-up, at-sign, calendar, cast, check, chevron-down, chevron-left, chevron-right, chevron-up, chevrons-down, chevrons-left, chevrons-right, chevrons-up, circle, clipboard, clock, code, columns, command, compass, corner-down-left, corner-down-right, corner-left-down, corner-left-up, corner-right-down, corner-right-up, corner-up-left, corner-up-right, crosshair, database, divide-circle, divide-square, dollar-sign, download, external-link, feather, frown, hash, headphones, help-circle, info, italic, key, layout, life-buoy, link-2, link, loader, lock, log-in, log-out, maximize, meh, minimize, minimize-2, minus-circle, minus-square, minus, monitor, moon, more-horizontal, more-vertical, move, music, navigation-2, navigation, octagon, pause-circle, percent, plus-circle, plus-square, plus, power, radio, rss, search, server, share, shopping-bag, sidebar, smartphone, smile, square, table-2, tablet, target, terminal, trash-2, trash, triangle, tv, type, upload, x-circle, x-octagon, x-square, x, zoom-in, zoom-out

The MIT License (MIT) (for the icons listed above)

Copyright (c) 2013-present Cole Bemis

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.

*/
const iconPaths401 = {"archive":[["rect",{"width":"20","height":"5","x":"2","y":"3","rx":"1"}],["path",{"d":"M4 8v11a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8"}],["path",{"d":"M10 12h4"}]],"arrow-left":[["path",{"d":"m12 19-7-7 7-7"}],["path",{"d":"M19 12H5"}]],"bell":[["path",{"d":"M10.268 21a2 2 0 0 0 3.464 0"}],["path",{"d":"M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326"}]],"book-open":[["path",{"d":"M12 7v14"}],["path",{"d":"M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z"}]],"briefcase-business":[["path",{"d":"M12 12h.01"}],["path",{"d":"M16 6V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2"}],["path",{"d":"M22 13a18.15 18.15 0 0 1-20 0"}],["rect",{"width":"20","height":"14","x":"2","y":"6","rx":"2"}]],"cake":[["path",{"d":"M20 21v-8a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8"}],["path",{"d":"M4 16s.5-1 2-1 2.5 2 4 2 2.5-2 4-2 2.5 2 4 2 2-1 2-1"}],["path",{"d":"M2 21h20"}],["path",{"d":"M7 8v3"}],["path",{"d":"M12 8v3"}],["path",{"d":"M17 8v3"}],["path",{"d":"M7 4h.01"}],["path",{"d":"M12 4h.01"}],["path",{"d":"M17 4h.01"}]],"calendar":[["path",{"d":"M8 2v4"}],["path",{"d":"M16 2v4"}],["rect",{"width":"18","height":"18","x":"3","y":"4","rx":"2"}],["path",{"d":"M3 10h18"}]],"calendar-days":[["path",{"d":"M8 2v4"}],["path",{"d":"M16 2v4"}],["rect",{"width":"18","height":"18","x":"3","y":"4","rx":"2"}],["path",{"d":"M3 10h18"}],["path",{"d":"M8 14h.01"}],["path",{"d":"M12 14h.01"}],["path",{"d":"M16 14h.01"}],["path",{"d":"M8 18h.01"}],["path",{"d":"M12 18h.01"}],["path",{"d":"M16 18h.01"}]],"calendar-range":[["rect",{"width":"18","height":"18","x":"3","y":"4","rx":"2"}],["path",{"d":"M16 2v4"}],["path",{"d":"M3 10h18"}],["path",{"d":"M8 2v4"}],["path",{"d":"M17 14h-6"}],["path",{"d":"M13 18H7"}],["path",{"d":"M7 14h.01"}],["path",{"d":"M17 18h.01"}]],"camera":[["path",{"d":"M13.997 4a2 2 0 0 1 1.76 1.05l.486.9A2 2 0 0 0 18.003 7H20a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2h1.997a2 2 0 0 0 1.759-1.048l.489-.904A2 2 0 0 1 10.004 4z"}],["circle",{"cx":"12","cy":"13","r":"3"}]],"car":[["path",{"d":"M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2"}],["circle",{"cx":"7","cy":"17","r":"2"}],["path",{"d":"M9 17h6"}],["circle",{"cx":"17","cy":"17","r":"2"}]],"chart-no-axes-column":[["path",{"d":"M5 21v-6"}],["path",{"d":"M12 21V3"}],["path",{"d":"M19 21V9"}]],"check":[["path",{"d":"M20 6 9 17l-5-5"}]],"chevron-down":[["path",{"d":"m6 9 6 6 6-6"}]],"chevron-left":[["path",{"d":"m15 18-6-6 6-6"}]],"chevron-right":[["path",{"d":"m9 18 6-6-6-6"}]],"chevron-up":[["path",{"d":"m18 15-6-6-6 6"}]],"clock":[["circle",{"cx":"12","cy":"12","r":"10"}],["path",{"d":"M12 6v6l4 2"}]],"coffee":[["path",{"d":"M10 2v2"}],["path",{"d":"M14 2v2"}],["path",{"d":"M16 8a1 1 0 0 1 1 1v8a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V9a1 1 0 0 1 1-1h14a4 4 0 1 1 0 8h-1"}],["path",{"d":"M6 2v2"}]],"download":[["path",{"d":"M12 15V3"}],["path",{"d":"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"}],["path",{"d":"m7 10 5 5 5-5"}]],"dumbbell":[["path",{"d":"M17.596 12.768a2 2 0 1 0 2.829-2.829l-1.768-1.767a2 2 0 0 0 2.828-2.829l-2.828-2.828a2 2 0 0 0-2.829 2.828l-1.767-1.768a2 2 0 1 0-2.829 2.829z"}],["path",{"d":"m2.5 21.5 1.4-1.4"}],["path",{"d":"m20.1 3.9 1.4-1.4"}],["path",{"d":"M5.343 21.485a2 2 0 1 0 2.829-2.828l1.767 1.768a2 2 0 1 0 2.829-2.829l-6.364-6.364a2 2 0 1 0-2.829 2.829l1.768 1.767a2 2 0 0 0-2.828 2.829z"}],["path",{"d":"m9.6 14.4 4.8-4.8"}]],"edit":[["path",{"d":"M12 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"}],["path",{"d":"M18.375 2.625a1 1 0 0 1 3 3l-9.013 9.014a2 2 0 0 1-.853.505l-2.873.84a.5.5 0 0 1-.62-.62l.84-2.873a2 2 0 0 1 .506-.852z"}]],"ellipsis":[["circle",{"cx":"12","cy":"12","r":"1"}],["circle",{"cx":"19","cy":"12","r":"1"}],["circle",{"cx":"5","cy":"12","r":"1"}]],"file-text":[["path",{"d":"M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z"}],["path",{"d":"M14 2v5a1 1 0 0 0 1 1h5"}],["path",{"d":"M10 9H8"}],["path",{"d":"M16 13H8"}],["path",{"d":"M16 17H8"}]],"flower":[["circle",{"cx":"12","cy":"12","r":"3"}],["path",{"d":"M12 16.5A4.5 4.5 0 1 1 7.5 12 4.5 4.5 0 1 1 12 7.5a4.5 4.5 0 1 1 4.5 4.5 4.5 4.5 0 1 1-4.5 4.5"}],["path",{"d":"M12 7.5V9"}],["path",{"d":"M7.5 12H9"}],["path",{"d":"M16.5 12H15"}],["path",{"d":"M12 16.5V15"}],["path",{"d":"m8 8 1.88 1.88"}],["path",{"d":"M14.12 9.88 16 8"}],["path",{"d":"m8 16 1.88-1.88"}],["path",{"d":"M14.12 14.12 16 16"}]],"focus":[["circle",{"cx":"12","cy":"12","r":"3"}],["path",{"d":"M3 7V5a2 2 0 0 1 2-2h2"}],["path",{"d":"M17 3h2a2 2 0 0 1 2 2v2"}],["path",{"d":"M21 17v2a2 2 0 0 1-2 2h-2"}],["path",{"d":"M7 21H5a2 2 0 0 1-2-2v-2"}]],"folder":[["path",{"d":"M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z"}]],"gift":[["path",{"d":"M12 7v14"}],["path",{"d":"M20 11v8a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-8"}],["path",{"d":"M7.5 7a1 1 0 0 1 0-5A4.8 8 0 0 1 12 7a4.8 8 0 0 1 4.5-5 1 1 0 0 1 0 5"}],["rect",{"x":"3","y":"7","width":"18","height":"4","rx":"1"}]],"graduation-cap":[["path",{"d":"M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z"}],["path",{"d":"M22 10v6"}],["path",{"d":"M6 12.5V16a6 3 0 0 0 12 0v-3.5"}]],"grid":[["rect",{"width":"18","height":"18","x":"3","y":"3","rx":"2"}],["path",{"d":"M3 9h18"}],["path",{"d":"M3 15h18"}],["path",{"d":"M9 3v18"}],["path",{"d":"M15 3v18"}]],"group":[["path",{"d":"M3 7V5c0-1.1.9-2 2-2h2"}],["path",{"d":"M17 3h2c1.1 0 2 .9 2 2v2"}],["path",{"d":"M21 17v2c0 1.1-.9 2-2 2h-2"}],["path",{"d":"M7 21H5c-1.1 0-2-.9-2-2v-2"}],["rect",{"width":"7","height":"5","x":"7","y":"7","rx":"1"}],["rect",{"width":"7","height":"5","x":"10","y":"12","rx":"1"}]],"heart":[["path",{"d":"M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5"}]],"house":[["path",{"d":"M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8"}],["path",{"d":"M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"}]],"inbox":[["polyline",{"points":"22 12 16 12 14 15 10 15 8 12 2 12"}],["path",{"d":"M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z"}]],"info":[["circle",{"cx":"12","cy":"12","r":"10"}],["path",{"d":"M12 16v-4"}],["path",{"d":"M12 8h.01"}]],"layers":[["path",{"d":"M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z"}],["path",{"d":"M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12"}],["path",{"d":"M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17"}]],"layout-grid":[["rect",{"width":"7","height":"7","x":"3","y":"3","rx":"1"}],["rect",{"width":"7","height":"7","x":"14","y":"3","rx":"1"}],["rect",{"width":"7","height":"7","x":"14","y":"14","rx":"1"}],["rect",{"width":"7","height":"7","x":"3","y":"14","rx":"1"}]],"list":[["path",{"d":"M3 5h.01"}],["path",{"d":"M3 12h.01"}],["path",{"d":"M3 19h.01"}],["path",{"d":"M8 5h13"}],["path",{"d":"M8 12h13"}],["path",{"d":"M8 19h13"}]],"list-checks":[["path",{"d":"M13 5h8"}],["path",{"d":"M13 12h8"}],["path",{"d":"M13 19h8"}],["path",{"d":"m3 17 2 2 4-4"}],["path",{"d":"m3 7 2 2 4-4"}]],"message-square":[["path",{"d":"M22 17a2 2 0 0 1-2 2H6.828a2 2 0 0 0-1.414.586l-2.202 2.202A.71.71 0 0 1 2 21.286V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2z"}]],"minus":[["path",{"d":"M5 12h14"}]],"monitor":[["rect",{"width":"20","height":"14","x":"2","y":"3","rx":"2"}],["line",{"x1":"8","x2":"16","y1":"21","y2":"21"}],["line",{"x1":"12","x2":"12","y1":"17","y2":"21"}]],"music":[["path",{"d":"M9 18V5l12-2v13"}],["circle",{"cx":"6","cy":"18","r":"3"}],["circle",{"cx":"18","cy":"16","r":"3"}]],"option":[["path",{"d":"M3 3h6l6 18h6"}],["path",{"d":"M14 3h7"}]],"palette":[["path",{"d":"M12 22a1 1 0 0 1 0-20 10 9 0 0 1 10 9 5 5 0 0 1-5 5h-2.25a1.75 1.75 0 0 0-1.4 2.8l.3.4a1.75 1.75 0 0 1-1.4 2.8z"}],["circle",{"cx":"13.5","cy":"6.5","r":".5","fill":"currentColor"}],["circle",{"cx":"17.5","cy":"10.5","r":".5","fill":"currentColor"}],["circle",{"cx":"6.5","cy":"12.5","r":".5","fill":"currentColor"}],["circle",{"cx":"8.5","cy":"7.5","r":".5","fill":"currentColor"}]],"paw-print":[["circle",{"cx":"11","cy":"4","r":"2"}],["circle",{"cx":"18","cy":"8","r":"2"}],["circle",{"cx":"20","cy":"16","r":"2"}],["path",{"d":"M9 10a5 5 0 0 1 5 5v3.5a3.5 3.5 0 0 1-6.84 1.045Q6.52 17.48 4.46 16.84A3.5 3.5 0 0 1 5.5 10Z"}]],"pencil":[["path",{"d":"M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z"}],["path",{"d":"m15 5 4 4"}]],"plane":[["path",{"d":"M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2z"}]],"plus":[["path",{"d":"M5 12h14"}],["path",{"d":"M12 5v14"}]],"repeat":[["path",{"d":"m17 2 4 4-4 4"}],["path",{"d":"M3 11v-1a4 4 0 0 1 4-4h14"}],["path",{"d":"m7 22-4-4 4-4"}],["path",{"d":"M21 13v1a4 4 0 0 1-4 4H3"}]],"rotate-ccw":[["path",{"d":"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"}],["path",{"d":"M3 3v5h5"}]],"scroll":[["path",{"d":"M19 17V5a2 2 0 0 0-2-2H4"}],["path",{"d":"M8 21h12a2 2 0 0 0 2-2v-1a1 1 0 0 0-1-1H11a1 1 0 0 0-1 1v1a2 2 0 1 1-4 0V5a2 2 0 1 0-4 0v2a1 1 0 0 0 1 1h3"}]],"search":[["path",{"d":"m21 21-4.34-4.34"}],["circle",{"cx":"11","cy":"11","r":"8"}]],"section":[["path",{"d":"M16 5a4 3 0 0 0-8 0c0 4 8 3 8 7a4 3 0 0 1-8 0"}],["path",{"d":"M8 19a4 3 0 0 0 8 0c0-4-8-3-8-7a4 3 0 0 1 8 0"}]],"settings":[["path",{"d":"M9.671 4.136a2.34 2.34 0 0 1 4.659 0 2.34 2.34 0 0 0 3.319 1.915 2.34 2.34 0 0 1 2.33 4.033 2.34 2.34 0 0 0 0 3.831 2.34 2.34 0 0 1-2.33 4.033 2.34 2.34 0 0 0-3.319 1.915 2.34 2.34 0 0 1-4.659 0 2.34 2.34 0 0 0-3.32-1.915 2.34 2.34 0 0 1-2.33-4.033 2.34 2.34 0 0 0 0-3.831A2.34 2.34 0 0 1 6.35 6.051a2.34 2.34 0 0 0 3.319-1.915"}],["circle",{"cx":"12","cy":"12","r":"3"}]],"shopping-basket":[["path",{"d":"m15 11-1 9"}],["path",{"d":"m19 11-4-7"}],["path",{"d":"M2 11h20"}],["path",{"d":"m3.5 11 1.6 7.4a2 2 0 0 0 2 1.6h9.8a2 2 0 0 0 2-1.6l1.7-7.4"}],["path",{"d":"M4.5 15.5h15"}],["path",{"d":"m5 11 4-7"}],["path",{"d":"m9 11 1 9"}]],"sliders-horizontal":[["path",{"d":"M10 5H3"}],["path",{"d":"M12 19H3"}],["path",{"d":"M14 3v4"}],["path",{"d":"M16 17v4"}],["path",{"d":"M21 12h-9"}],["path",{"d":"M21 19h-5"}],["path",{"d":"M21 5h-7"}],["path",{"d":"M8 10v4"}],["path",{"d":"M8 12H3"}]],"sparkles":[["path",{"d":"M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z"}],["path",{"d":"M20 2v4"}],["path",{"d":"M22 4h-4"}],["circle",{"cx":"4","cy":"20","r":"2"}]],"square":[["rect",{"width":"18","height":"18","x":"3","y":"3","rx":"2"}]],"square-check":[["rect",{"width":"18","height":"18","x":"3","y":"3","rx":"2"}],["path",{"d":"m9 12 2 2 4-4"}]],"star":[["path",{"d":"M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z"}]],"sun":[["circle",{"cx":"12","cy":"12","r":"4"}],["path",{"d":"M12 2v2"}],["path",{"d":"M12 20v2"}],["path",{"d":"m4.93 4.93 1.41 1.41"}],["path",{"d":"m17.66 17.66 1.41 1.41"}],["path",{"d":"M2 12h2"}],["path",{"d":"M20 12h2"}],["path",{"d":"m6.34 17.66-1.41 1.41"}],["path",{"d":"m19.07 4.93-1.41 1.41"}]],"sunrise":[["path",{"d":"M12 2v8"}],["path",{"d":"m4.93 10.93 1.41 1.41"}],["path",{"d":"M2 18h2"}],["path",{"d":"M20 18h2"}],["path",{"d":"m19.07 10.93-1.41 1.41"}],["path",{"d":"M22 22H2"}],["path",{"d":"m8 6 4-4 4 4"}],["path",{"d":"M16 18a4 4 0 0 0-8 0"}]],"table":[["path",{"d":"M12 3v18"}],["rect",{"width":"18","height":"18","x":"3","y":"3","rx":"2"}],["path",{"d":"M3 9h18"}],["path",{"d":"M3 15h18"}]],"target":[["circle",{"cx":"12","cy":"12","r":"10"}],["circle",{"cx":"12","cy":"12","r":"6"}],["circle",{"cx":"12","cy":"12","r":"2"}]],"text":[["path",{"d":"M21 5H3"}],["path",{"d":"M15 12H3"}],["path",{"d":"M17 19H3"}]],"trash":[["path",{"d":"M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6"}],["path",{"d":"M3 6h18"}],["path",{"d":"M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"}]],"wallet":[["path",{"d":"M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1"}],["path",{"d":"M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4"}]],"x":[["path",{"d":"M18 6 6 18"}],["path",{"d":"m6 6 12 12"}]]};
// Local outline symbols in the same visual weight as the existing icon set.
Object.assign(iconPaths401,{
 'lipstick':[['rect',{x:'8',y:'13',width:'8',height:'9',rx:'1'}],['path',{d:'M9 13V6l6-4v11M8 16h8'}]],
 'utensils':[['path',{d:'M4 3v6a3 3 0 0 0 6 0V3M7 3v19M17 3c-2 2-3 5-3 9h5M19 3v19'}]],
 'map-pin':[['path',{d:'M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z'}],['circle',{cx:'12',cy:'10',r:'2.5'}]]
});
const svgNS401 = 'http://www.w3.org/2000/svg';
const icon = name => {
    const svg = document.createElementNS(svgNS401, 'svg');
    const key = Object.hasOwn(iconPaths401, name) ? name : 'list';
    const attributes = {
        viewBox: '0 0 24 24', width: '24', height: '24',
        fill: 'none', stroke: 'currentColor', 'stroke-width': '1.6',
        'stroke-linecap': 'round', 'stroke-linejoin': 'round',
        'aria-hidden': 'true', focusable: 'false',
        class: 'lucide lucide-' + key + ' app-icon401',
        'data-lucide': key
    };
    for (const [k,v] of Object.entries(attributes)) svg.setAttribute(k,v);
    for (const [tag,attrs] of iconPaths401[key]) {
        const node = document.createElementNS(svgNS401,tag);
        for (const [k,v] of Object.entries(attrs)) node.setAttribute(k,v);
        svg.append(node);
    }
    return svg;
};
const icons = () => {
    // Older markup / future templates can still use the original icon placeholder.
    for(const node of document.querySelectorAll('i[data-lucide]')) {
        const svg=icon(node.dataset.lucide);
        if(node.id)svg.id=node.id;
        node.replaceWith(svg);
    }
};


const uid = () =>
    globalThis.crypto?.randomUUID?.() ||
    Date.now().toString(36) +
    Math.random().toString(36).slice(2);


/* 2. DATUMFUNKTIONER */

const date = d => {
    const year = d.getFullYear();

    const month = String(
        d.getMonth() + 1
    ).padStart(2, '0');

    const day = String(
        d.getDate()
    ).padStart(2, '0');

    return `${year}-${month}-${day}`;
};

const parse = s => new Date(s + 'T12:00:00');

const today = () => date(new Date());

const add = (s, n) => {
    const d = parse(s);

    d.setDate(d.getDate() + n);

    return date(d);
};

const diff = (a, b) => {
    return Math.round(
        (Date.parse(b) - Date.parse(a)) /
        86400000
    );
};


/* 3. VECKOR OCH MÅNADER */

const week = s => {
    const d = parse(s);

    const a = add(
        s,
        -((d.getDay() + 6) % 7)
    );

    return [a, add(a, 6)];
};

const month = s => {
    const d = parse(s);

    const first = new Date(
        d.getFullYear(),
        d.getMonth(),
        1
    );

    const last = new Date(
        d.getFullYear(),
        d.getMonth() + 1,
        0
    );

    return [date(first), date(last)];
};


/* 4. SVENSKA DATUM OCH RUBRIKER */

const cap = s => {
    return s.charAt(0).toUpperCase() +
        s.slice(1);
};

const fmt = (s, options) => {
    return cap(
        parse(s).toLocaleDateString(
            'sv-SE',
            options
        )
    );
};

const short = s => {
    return fmt(s, {
        day: 'numeric',
        month: 'short'
    });
};

const full = s => {
    const formatted = fmt(s, {
        weekday: 'long',
        day: 'numeric',
        month: 'long'
    });

    return formatted.replace(
        / (januari|februari|mars|april|maj|juni|juli|augusti|september|oktober|november|december)/,
        match => ' ' + cap(match.trim())
    );
};


/* 5. STANDARDKATEGORIER */

const defaults = [

    [
        'Hem',
        'house',
        '#a18d80',
        [
            'Organisering',
            'Inredning',
            'Underhåll',
            'Övrigt'
        ]
    ],

    [
        'Städning',
        'sparkles',
        '#a0aa9b',
        [
            'Kök',
            'Badrum',
            'Sovrum',
            'Vardagsrum',
            'Hall',
            'Hela hemmet'
        ]
    ],

    [
        'Inköp',
        'shopping-basket',
        '#a0aa9b',
        [
            'Matvaror',
            'Hem',
            'Skönhet',
            'Inredning',
            'Kläder'
        ]
    ],

    [
        'Jobb',
        'briefcase-business',
        '#9ba2ab',
        [
            'Arbetsuppgifter',
            'Administration',
            'Karriär',
            'Kompetensutveckling'
        ]
    ],

    [
        'Hälsa',
        'heart',
        '#c3a6ac',
        []
    ],

    [
        'Ekonomi',
        'wallet',
        '#c7b38f',
        [
            'Räkningar',
            'Sparande',
            'Abonnemang & försäkringar',
            'Administration'
        ]
    ],

    [
        'Födelsedagar',
        'gift',
        '#90796d',
        []
    ],

    [
        'Aktiviteter',
        'calendar-days',
        '#a6a09a',
        [
            'Socialt',
            'Vård',
            'Skönhet',
            'Resor'
        ]
    ]

].map(([name, icon, color, groups]) => ({
    id: name,
    name,
    icon,
    color,
    groups
}));


/* 6. LAGRING OCH ÖVERFÖRING */

const KEY = 'myTodoV2';
let initialized401 = false;

let data;

try {

    const raw = localStorage.getItem(KEY);
    if(raw && !localStorage.getItem('myTodoV2-before-v420')){try{localStorage.setItem('myTodoV2-before-v420',raw);}catch(e){console.warn('Kunde inte skapa lokal uppdateringskopia.');}}
    if(raw && !localStorage.getItem('myTodoV2-before-v401')){
        try { localStorage.setItem('myTodoV2-before-v401', raw); } catch(e) { console.warn('Kunde inte skapa lokal uppdateringskopia.'); }
    }
    if(raw && !localStorage.getItem('myTodoV2-before-v40')){
        try { localStorage.setItem('myTodoV2-before-v40', raw); } catch(e) { console.warn('Kunde inte skapa lokal uppdateringskopia.'); }
    }

    if (raw) {

        data = JSON.parse(raw);

        if (
            !Array.isArray(data.tasks) ||
            !Array.isArray(data.lists)
        ) {
            throw Error('Ogiltiga data');
        }

    } else {

        const old = JSON.parse(
            localStorage.getItem('myTodoTasks') || '[]'
        );

        if (!Array.isArray(old)) {
            throw Error('Ogiltig backup');
        }

        data = {

            tasks: old.map(t => ({

                ...t,

                id: t.id || uid(),

                category:
                    t.category === 'Övrigt'
                        ? ''
                        : t.category === 'Bokade aktiviteter'
                            ? 'Aktiviteter'
                            : t.category || '',

                group: '',

                comment: '',

                logs: {}

            })),

            lists: defaults

        };

    }

} catch (e) {

    alert(
        'Kunde inte läsa sparade uppgifter. ' +
        'Ingen data skrivs över.'
    );

    throw e;

}


/* 7. APPENS AKTUELLA INSTÄLLNINGAR */

let page = 'planning';

let view = 'day';

let anchor = today();

let selected = today();

let listId = null;

let showDone = false;

let habitPeriod = 'week';

let routinePeriod = 'year';

let trackerAnchor = today();

let filter = '';

let draft = null;

let back = null;

let undoTimer;


/* 8. HÄMTA OCH FILTRERA UPPGIFTER */

const tasks = () => data.tasks;

const list = id => {
    return data.lists.find(l => l.id === id);
};

const birthday = t => {
    return t.category === 'Födelsedagar';
};

function planningCompletionKey387(){
    return view==='week'?'showCompletedWeek387':view==='month'?'showCompletedMonth387':'showCompletedDay387';
}
function completedPreference387(scope=page) {
    const settings=data?.preferences || {};
    if(scope==='dashboard')return settings.showCompletedDashboard387!==false;
    if(scope==='planning')return settings[planningCompletionKey387()]!==false;
    if(scope==='lists')return settings.showCompletedLists387===true;
    if(scope==='drafts')return settings.showCompletedDrafts387===true;
    return showDone;
}
const visible = t => {
    return !t.archived34 && !t.paused34 && (completedPreference387() ||
        !t.completed ||
        birthday(t));
};

const ordinary = t => {
    return !birthday(t) &&
        !t.habit &&
        !t.repeat;
};


/* 9. SPARA ÄNDRINGAR */

function save() {

    if (!initialized401) return;
    try {

        localStorage.setItem(
            KEY,
            JSON.stringify(data)
        );

    } catch (e) {

        alert(
            'Kunde inte spara. ' +
            'Kontrollera webbläsarens lagring.'
        );

    }

}


/* 10. UPPDATERA OCH ÅNGRA */

function change(fn, msg) {

    const old = JSON.stringify(data);

    fn();

    save();

    render();

    clearTimeout(undoTimer);

    $('toastContainer').replaceChildren();

    if (msg) {

        const toast = el(
            'div',
            'toast',
            msg
        );

        toast.append(

            btn('Ångra', () => {

                data = JSON.parse(old);

                save();

                render();

                $('toastContainer')
                    .replaceChildren();

            })

        );

        $('toastContainer')
            .replaceChildren(toast);

        undoTimer = setTimeout(() => {

            $('toastContainer')
                .replaceChildren();

        }, 6000);

    }

}


/* 11. AUTOMATISKA ÖVERFLYTTNINGAR */

function rollover() {
    if(data.preferences?.rollover===false)return false;

    const currentDate = today();

    let changed = false;

    for (const t of tasks()) {

        if (
            !ordinary(t) || t.noRollover ||
            t.completed ||
            !t.endDate ||
            t.endDate >= currentDate
        ) {
            continue;
        }

        let n = 0;


        /* Dagsuppgifter */

        if (t.dateType === 'day') {

            n = diff(
                t.endDate,
                currentDate
            );

            t.startDate = currentDate;

            t.endDate = currentDate;

        }


        /* Veckouppgifter */

        if (t.dateType === 'week') {

            n = Math.ceil(
                diff(
                    t.endDate,
                    currentDate
                ) / 7
            );

            [
                t.startDate,
                t.endDate
            ] = week(currentDate);

        }


        /* Månadsuppgifter */

        if (t.dateType === 'month') {

            const a = parse(t.startDate);

            const b = parse(currentDate);

            n =
                (b.getFullYear() -
                 a.getFullYear()) * 12 +

                b.getMonth() -
                a.getMonth();

            [
                t.startDate,
                t.endDate
            ] = month(currentDate);

        }


        /* Registrera överflyttningen */

        if (n > 0) {

            t.rolloverCount =
                (Number(t.rolloverCount) || 0) + n;

            if (data.preferences?.clearTime !== false) t.time = '';

            changed = true;

        }

    }


    /* Placera överflyttade uppgifter först */

    if (changed) {

        data.tasks.sort((a, b) => {

            const aMoved =
                !a.completed &&
                a.rolloverCount > 0;

            const bMoved =
                !b.completed &&
                b.rolloverCount > 0;

            return Number(bMoved) -
                Number(aMoved);

        });

        save();

    }

    return changed;

}


/* 12. MARKERING MED UTROPSTECKEN */

function rolloverMarker(t) {

    const count = Math.floor(
        Number(t.rolloverCount) || 0
    );

    if (
        t.completed ||
        !ordinary(t) ||
        count <= 0
    ) {
        return null;
    }

    const marker = el(
        'span',
        'rollover-marker',
        '(' + '!'.repeat(count) + ')'
    );

    marker.title =
        'Automatiskt flyttad ' +
        count +
        ' gånger';

    return marker;

}


/* 13. KONTROLLERA NY DAG */

let last = today();

function checkDay() {

    const currentDate = today();

    if (currentDate === last) {
        return;
    }

    if (!$('popupOverlay').hidden) {
        return;
    }

    const previousDate = last;

    last = currentDate;

    rollover();


    /* Uppdatera aktuell planeringsperiod */

    if (anchor === previousDate) {

        anchor = currentDate;

    }

    if (selected === previousDate) {

        selected = currentDate;

    }

    if (trackerAnchor === previousDate) {

        trackerAnchor = currentDate;

    }

    render();

}



/* 14. DATUMETIKETTER */

function label(t) {

    if (!t.startDate) {
        return 'Utan datum';
    }

    if (t.dateType === 'day') {

        if (t.startDate === today()) {
            return 'Idag';
        }

        if (t.startDate === add(today(), 1)) {
            return 'Imorgon';
        }

        return short(t.startDate);

    }

    if (
        t.dateType === 'week' &&
        t.startDate === week(today())[0]
    ) {
        return 'Denna veckan';
    }

    if (
        t.dateType === 'month' &&
        t.startDate === month(today())[0]
    ) {
        return 'Denna månaden';
    }

    return short(t.startDate) +
        ' – ' +
        short(t.endDate);

}


/* 15. FILTRERA EFTER DATUM */

function matches(t, s) {

    if (birthday(t)) {

        return t.startDate?.slice(5) ===
            s.slice(5);

    }

    return t.dateType === 'day' &&
        t.startDate === s;

}

function overlap(t, a, b) {

    return !birthday(t) &&
        t.startDate &&
        t.startDate <= b &&
        t.endDate >= a;

}


/* 16. SKAPA UPPGIFTSKORT */

function row(t, compact = false) {
    if (!t.occurrence && (t.habit || t.repeat)) {
        const r = el(compact ? "div" : "li", compact ? "week-task" : "task-card");
        r.append(icon(t.habit ? "chart-no-axes-column" : "repeat"));
        const c = el("div", "task-content");
        c.append(btn(t.text, () => edit(t), "task-name-button task-text"), el("span", "task-category", t.habit ? habitGoalLabel(t) : frequencyLabel(t)));
        r.append(c); return r;
    }

    const r = el(
        compact ? 'div' : 'li',
        compact ? 'week-task' : 'task-card'
    );

    r.dataset.id = t.id;

    if (!birthday(t) && (!t.occurrence || t.occurrence === 'habit')) {
        r.dataset.dragTaskId = t.id;
    }

    if (t.completed) {
        r.classList.add('completed');
    }


    /* Avbockning eller födelsedagsikon */

    if (birthday(t)) {

        r.append(icon('gift'));

    } else {

        const check = btn(

            t.completed ? '✓' : '',

            () => completeRow(t),

            compact
                ? 'week-check'
                : 'task-check'

        );

        check.setAttribute(
            'aria-label',
            'Bocka av ' + t.text
        );

        check.setAttribute(
            'aria-pressed',
            String(!!t.completed)
        );

        r.append(check);

    }


    /* Uppgiftsnamn och klockslag */

    const c = el('div', 'task-content');

    const name = btn(

        t.text + (t.time ? ', ' + t.time : ''),

        () => edit(t.occurrence ? tasks().find(x => x.id === t.sourceId) : t),

        'task-name-button'

    );

    name.classList.add(
        compact
            ? 'week-task-text'
            : 'task-text'
    );


    /* Utropstecken */

    const marker = rolloverMarker(t);

    if (marker) {
        name.append(marker);
    }

    c.append(name);


    /* Kategori och underkategori. Inköpets underkategori syns även i kompakta vyer. */
    const purchaseGroup413=(page==='dashboard'||page==='planning')&&t.category==='Inköp'&&t.group&&t.group!=='Matvaror'&&!t.shoppingParent?t.group:'';
    if(purchaseGroup413){
        const narrow=page==='dashboard'||(compact&&(view==='week'||!t.startDate));
        const text=(page==='planning'&&t.startDate&&!narrow?'Inköp · ':'')+purchaseGroup413;
        c.classList.add('purchase-meta-inline414');
        if(narrow)c.classList.add('purchase-meta-compact414');
        const meta=el('span','task-category purchase-meta413',text);
        meta.title=text;
        c.append(meta);
    }

    if (!compact&&!purchaseGroup413) {

        const meta = (
    page === 'lists' && listId !== ALL_LIST
        ? (t.startDate ? [label(t)] : [])
        : page === 'planning' && view === 'day'
            ? [list(t.category)?.name]
            : [
                list(t.category)?.name,
                t.group,
                page === 'lists' && t.startDate ? label(t) : ''
            ]
).filter(Boolean).join(' · ');
      

        if (meta) {

            c.append(
                el(
                    'span',
                    page === 'lists' && listId !== ALL_LIST ? 'task-category list-date403' : 'task-category',
                    meta
                )
            );

        }

    }

    r.append(c);


    /* Kommentar */

    if (t.comment) {

        const commentButton = btn(

            '',

            () => modal('Kommentar', () => {

                const p = el(
                    'div',
                    'task-note'
                );

                const parts = t.comment.split(
                    /(https?:\/\/[^\s]+)/g
                );

                for (const part of parts) {

                    if (/^https?:\/\//.test(part)) {

                        const a = el(
                            'a',
                            '',
                            part
                        );

                        a.href = part;
                        a.target = '_blank';

                        a.rel =
                            'noopener noreferrer';

                        p.append(a);

                    } else {

                        p.append(
                            document.createTextNode(
                                part
                            )
                        );

                    }

                }

                $('popupContent').append(p);

            }),

            'comment-button'

        );

        commentButton.append(
            icon('message-square')
        );

        commentButton.setAttribute(
            'aria-label',
            'Visa kommentar'
        );

        r.append(commentButton);

    }

    return r;

}


/* 17. FRAMSTEG OCH PROCENT */

function progress(items) {

    const a = items.filter(
        t => !birthday(t)
    );

    const p = a.length

        ? Math.round(
            a.filter(t => t.completed).length /
            a.length * 100
        )

        : 0;

    const box = el('div');

    const info = el(
        'div',
        'progress-info'
    );

    info.append(

        el('span', '', 'Framsteg'),

        el('span', '', p + ' %')

    );

    const track = el(
        'div',
        'progress-track'
    );

    const fill = el(
        'div',
        'progress-fill'
    );

    fill.style.width = p + '%';

    track.append(fill);

    box.append(info, track);

    return box;

}


/* 18. GRUPPERADE UPPGIFTSKORT */

function card(
    title,
    items,
    preset,
    compact = false
) {

    const c = el(

        'div',

        compact
            ? 'week-card'
            : 'month-detail-card'

    );

    const h = el(

        'div',

        compact
            ? 'week-card-header'
            : 'month-detail-header'

    );

    h.append(

        el(

            'span',

            compact
                ? 'week-card-title'
                : 'month-detail-title',

            title

        )

    );


    /* Plusknapp */

    if (preset) {

        const plus=localPlus4(()=>create(preset),'Lägg till uppgift · '+title);
        plus.classList.add('week-add','header-plus415');
        h.append(plus);

    }

    c.append(h);


    /* Uppgifter */

    const body = el(

        'div',

        compact
            ? 'week-task-list'
            : 'month-detail-list'

    );

    items.filter(visible).forEach(t => {

        body.append(row(t, true));

    });

    c.append(body);


    /* Förberedelse för drag and drop */

    if (preset?.dateType) {

        c.dataset.dropType =
            preset.dateType;

        c.dataset.start =
            preset.startDate || '';

        c.dataset.end =
            preset.endDate || '';

    }

    return c;

}


/* 19. NAVIGERING MELLAN PERIODER */

function nav(title, step) {

    const n = el(
        'div',
        'period-navigation'
    );

    const previous = btn(
        '',
        () => step(-1)
    );

    previous.append(
        icon('chevron-left')
    );

    previous.setAttribute(
        'aria-label',
        'Föregående period'
    );

    const next = btn(
        '',
        () => step(1)
    );

    next.append(
        icon('chevron-right')
    );

    next.setAttribute(
        'aria-label',
        'Nästa period'
    );

    n.append(

        previous,

        el('span', 'period-title', title),

        next

    );

    return n;

}


/* 20. FÖRVALDA DATUM */

const preset = (
    type,
    a = '',
    b = a
) => ({

    dateType: type,

    startDate: a,

    endDate: b

});


/* 21. DAGSVYN */

function renderDay() {

    const d = anchor;

    const a = planningItems(d, d).filter(
        t => matches(t, d)
    );

    $('currentWeekday').textContent =
    fmt(d, { day: 'numeric', month: 'long' });

$('currentDate').textContent =
    fmt(d, { weekday: 'long' });


    /* Födelsedagar */

    const peopleToday409=a.filter(birthday);
    const birthdayList409=$('birthdayList');
    birthdayList409.replaceChildren();
    if(peopleToday409.length){
        const c=el('div','birthday-card birthday-today409');
        const title=peopleToday409.length===1?'Födelsedag':'Födelsedagar';
        c.append(el('h3','editorial-label birthday-today-title409',title+(d===today()?' idag':'')));
        for(const t of peopleToday409){
            const r=el('div','birthday-today-row409');
            const cake=el('span','birthday-icon');
            cake.append(icon('cake'));
            r.append(cake,btn(t.text,()=>edit(t),'task-name-button'));
            const age=birthdayAge403(t,d);
            if(Number.isInteger(age)&&age>=0)r.append(el('span','birthday-today-age410','· '+age+' år'));
            c.append(r);
        }
        birthdayList409.append(c);
    }


    /* Vanliga uppgifter */

    const normal = a.filter(
        t => !birthday(t)
    );

    $('taskList').replaceChildren(

        ...normal.filter(visible).map(
            t => row(t)
        )

    );

    $('taskList').dataset.dropType =
        'sort';


    /* Dagens framsteg */

    const p = normal.length

        ? Math.round(
            normal.filter(
                t => t.completed
            ).length /
            normal.length * 100
        )

        : 0;

    $('progressPercent').textContent =
        p + ' %';

    $('progressFill').style.width =
    p + '%';

$('progressPercent').textContent =
    p + '%';

$('dayProgressRing').style.setProperty(
    '--progress',
    p + '%'
);

const empty = $('dayEmptyState');

empty.replaceChildren();

empty.hidden = normal.some(visible);

if (!empty.hidden) {

    if (
        normal.length > 0 &&
        normal.every(t => t.completed)
    ) {
        empty.append(
            icon('check'),
            el('p', '', 'Allt klart för idag.')
        );
    } else {
        empty.append(
            el('p', '', 'Inget planerat idag.')
        );
    }
}

}


/* 22. VECKOVYN */

function renderWeek() {

    const [a, b] = week(anchor);

    const root = $('weekView');

    const d = today();


    /* Veckans rubrik och framsteg */

    root.replaceChildren(

        nav(

            short(a) + ' – ' + short(b),

            n => {

                anchor = add(anchor, n * 7);

                render();

            }

        ),

        progress(

            planningItems(a, b).filter(t =>

                ['day', 'week', 'range']
                    .includes(t.dateType) &&

                overlap(t, a, b)

            )

        )

    );


    /* Veckans sju dagar */

    const g = el('div', 'week-grid');

    for (let i = 0; i < 7; i++) {

        const s = add(a, i);

        const c = card(

            fmt(s, { weekday: 'long' }) +
                ', ' + short(s),

            planningItems(a, b).filter(
                t => matches(t, s)
            ),

            preset('day', s),

            true

        );

        if (s === d) {

            c.classList.add('current-day');

        }

        g.append(c);

    }


    /* Flexibla veckouppgifter */

    g.append(

        card(

            'Denna veckan',

            planningItems(a, b).filter(t =>

                ['week', 'range']
                    .includes(t.dateType) &&

                overlap(t, a, b)

            ),

            preset('week', a, b),

            true

        )

    );


    /* Uppgifter utan datum */

    const undated = card(

        'Utan datum',

        planningItems(a, b).filter(t =>

            !t.startDate &&
            !birthday(t)

        ),

        preset('none')

    );

    undated.classList.add(
        'undated-card'
    );

    root.append(g, undated);

}


/* 23. MÅNADSKALENDERN */

function renderMonth() {

    const [a, b] = month(anchor);

    const root = $('monthView');

    const d = today();


    /* Månadens rubrik och framsteg */

    root.replaceChildren(

        nav(

            fmt(a, {
                month: 'long',
                year: 'numeric'
            }),

            n => {

                const x = parse(anchor);

                anchor = date(

                    new Date(

                        x.getFullYear(),

                        x.getMonth() + n,

                        1

                    )

                );

                selected = anchor;

                render();

            }

        ),

        progress(

            planningItems(a, b).filter(
                t => overlap(t, a, b)
            )

        )

    );


    /* Veckodagar */

    const head = el(
        'div',
        'month-weekdays'
    );

    [
        'Mån',
        'Tis',
        'Ons',
        'Tor',
        'Fre',
        'Lör',
        'Sön'
    ].forEach(x => {

        head.append(el('span', '', x));

    });


    // Include the adjacent dates shown in the first and last calendar weeks.
    const monthItemsEditorial=planningItems(week(a)[0],week(b)[1]);
    /* Kalenderns datumrutor */

    const grid = el(
        'div',
        'month-grid'
    );

    for (

        let s = week(a)[0];

        s <= week(b)[1];

        s = add(s, 1)

    ) {

        const c = btn(

            '',

            () => {

                selected = s;
                if (s<a || s>b) anchor=s;
                render();

            },

            'month-cell'

        );

        if (s < a || s > b) {

            c.classList.add(
                'outside-month'
            );

        } else {

            c.dataset.dropType = 'day';

            c.dataset.start = s;

            c.dataset.end = s;

        }

        c.dataset.dropType='day';c.dataset.start=s;c.dataset.end=s;
        if (s === d) {

            c.classList.add(
                'current-day'
            );

        }

        if (s === selected) {

            c.classList.add(
                'selected-day'
            );

        }

        const monthNumber409=el('span','month-day-number');
        monthNumber409.append(el('span','calendar-digit409',String(parse(s).getDate())));
        c.append(monthNumber409);


        appendDayProgress385(c,monthItemsEditorial,s);

        grid.append(c);

    }


    /* Visa kalendern */

    root.append(head, grid);


    /* Uppgifter för valt datum */

    root.append(

        card(

            full(selected),

            planningItems(a, b).filter(
                t => matches(t, selected)
            ),

            preset('day', selected)

        )

    );


    /* Flexibla månadsuppgifter */

    root.append(

        card(

            'Denna månaden',

            planningItems(a, b).filter(t =>

                t.dateType === 'month' &&

                overlap(t, a, b)

            ),

            preset('month', a, b)

        )

    );


    root.append(monthWeeks37(a,b));

    /* Uppgifter utan datum */

    root.append(

        card(

            'Utan datum',

            planningItems(a, b).filter(t =>

                !t.startDate &&
                !birthday(t)

            ),

            preset('none')

        )

    );

}


/* 24. VÄXLA MELLAN PLANERINGSVYER */

function renderPlanning() {

    for (const v of [
        'day',
        'week',
        'month'
    ]) {

        $(v + 'View').hidden =
            v !== view;

        $(v + 'Tab').classList.toggle(

            'active',

            v === view

        );

    }

    if (view === 'day') {

        renderDay();

    } else if (view === 'week') {

        renderWeek();

    } else if (view === 'month') {

        renderMonth();

    }

}


/* 25. LISTORNAS INSTÄLLNINGAR */

const listColors = [

    '#a18d80',
    '#a0aa9b',
    '#9ba2ab',
    '#c3a6ac',
    '#b1a5b4',
    '#c7b38f',
    '#90796d',
    '#8fa8ad'

];

const listIcons = [

    'house',
    'heart',
    'wallet',
    'book-open',
    'graduation-cap',
    'briefcase-business',
    'shopping-basket',
    'plane',
    'sparkles',
    'dumbbell',
    'coffee',
    'calendar-days',
    'paw-print',
    'music',
    'gift',
    'flower',
    'car',
    'camera',
    'monitor',
    'star',
    'list'

];

const OTHER_LIST = '__other__';

const ALL_LIST = '__all__';


/* 26. ÖPPNA EN LISTA */

function openList(id) {

    page = 'lists';

    listId = id;

    filter = '';

    render();

    window.scrollTo(0, 0);

}


/* 27. HÄMTA LISTANS UPPGIFTER */

function listTasks(id = listId) {

    if (id === ALL_LIST || id === null) {

        return tasks();

    }

    if (id === OTHER_LIST) {

        return tasks().filter(
            t => !t.category
        );

    }

    return tasks().filter(
        t => t.category === id
    );

}


/* 28. SKAPA KATEGORIKORT */

function categoryCard(l) {

    const c = btn(

        '',

        () => openList(l.id),

        'category-card'

    );

    const symbol = el(
        'span',
        'category-icon'
    );

    symbol.style.color = l.color;

    symbol.style.background =
        l.color + '20';

    symbol.append(icon(l.icon));

    c.append(

        symbol,

        el(
            'span',
            'category-name',
            l.name
        )

    );

    if (l.id !== OTHER_LIST) {

        c.dataset.dragListId = l.id;

        let timer;

        let startX;

        let startY;

        let held = false;

        c.addEventListener(
            'pointerdown',
            e => {

                held = false;

                startX = e.clientX;

                startY = e.clientY;

                timer = setTimeout(() => {

                    held = true;

                    editList(l);

                }, 550);

            }
        );

        c.addEventListener(
            'pointermove',
            e => {

                if (
                    Math.hypot(
                        e.clientX - startX,
                        e.clientY - startY
                    ) > 8
                ) {

                    clearTimeout(timer);

                }

            }
        );

        [
            'pointerup',
            'pointercancel',
            'pointerleave'

        ].forEach(event => {

            c.addEventListener(
                event,
                () => clearTimeout(timer)
            );

        });

        c.addEventListener(
            'click',
            e => {

                if (held) {

                    e.preventDefault();

                    e.stopImmediatePropagation();

                    held = false;

                }

            },
            true
        );

        c.addEventListener(
            'contextmenu',
            e => e.preventDefault()
        );

    }

    return c;

}


/* 29. LISTORNAS STARTSIDA */

function renderListsHome() {

    const grid = $('categoryGrid');

    grid.replaceChildren();

    for (const l of data.lists) {

        if (
            l.id === 'Födelsedagar' ||
            l.id === 'Aktiviteter' ||
            l.hidden
        ) {

            continue;

        }

        grid.append(categoryCard(l));

    }


    /* Övrigt = ingen kategori */

    grid.append(

        categoryCard({

            id: OTHER_LIST,

            name: 'Övrigt',

            icon: 'layers',

            color: '#968b85'

        })

    );


    /* Skapa ny lista */

    const newList = btn(

        '',

        () => editList(),

        'new-list-card'

    );

    newList.append(

        icon('plus'),

        el('span', '', 'Ny lista')

    );

    grid.append(newList);


    /* Kalenderlistor */

    const calendar = $('calendarLists');

    calendar.replaceChildren();

    for (const id of [

        'Födelsedagar',

        'Aktiviteter'

    ]) {

        const l = list(id);

        if (!l) continue;

        const c = btn(

            '',

            () => openList(id),

            'calendar-list-card'

        );

        c.append(

            icon(l.icon),

            el('span', '', l.name),

            icon('chevron-right')

        );

        calendar.append(c);

    }

}


/* 30. FILTERKNAPPAR */

function makeFilters(
    options,
    active,
    callback
) {

    const root = el(
        'div',
        'filter-row'
    );

    for (const option of options) {

        const value =

            typeof option === 'string'

                ? option

                : option.value;

        const text =

            typeof option === 'string'

                ? option

                : option.label;

        const b = btn(

            text,

            () => callback(value),

            'filter-chip'

        );

        b.classList.toggle(
            'active',
            value === active
        );

        root.append(b);

    }

    return root;

}


/* 31. UNDERKATEGORIER OCH GRUPPER */

function groupCard(
    title,
    items,
    category,
    group = ''
) {

    const root = el(
        'div',
        'group-card'
    );

    const head = el(
        'div',
        'group-header'
    );

    head.append(

        el(
            'span',
            'group-title',
            title
        ),

        btn(

            '+',

            () => {

                const options = {

                    category,

                    group

                };

                if (
                    category !== 'Födelsedagar' &&
                    category !== 'Aktiviteter'
                ) {

                    Object.assign(
                        options,
                        preset('none')
                    );

                }

                create(options);

            },

            'group-add'

        )

    );

    root.append(head);

    const body = el(
        'ul',
        'group-task-list'
    );

    const shown = items.filter(visible);

    for (const t of shown) {

        body.append(row(t));

    }

    if (!shown.length) {

        body.append(

            el(

                'li',

                'month-empty',

                'Inga uppgifter'

            )

        );

    }

    body.dataset.dropType = 'sort';

    root.append(body);

    return root;

}


/* 32. FÖDELSEDAGARNAS DATUM */

function nextBirthday(t) {

    const now = today();

    const original = parse(t.startDate);

    let year = parse(now).getFullYear();

    function birthdayDate(y) {

        const m = original.getMonth();

        const maxDay = new Date(
            y,
            m + 1,
            0
        ).getDate();

        return date(

            new Date(

                y,

                m,

                Math.min(
                    original.getDate(),
                    maxDay
                )

            )

        );

    }

    let result = birthdayDate(year);

    if (result < now) {

        result = birthdayDate(year + 1);

    }

    return result;

}


/* 33. FÖDELSEDAGSLISTAN */

function renderBirthdays(items, root) {

    const sorted = items

        .filter(t => t.startDate)

        .slice()

        .sort((a, b) =>

            nextBirthday(a).localeCompare(
                nextBirthday(b)
            )

        );

    if (!sorted.length) {

        root.append(

            el(

                'div',

                'empty-state',

                'Inga födelsedagar ännu'

            )

        );

        return;

    }


    /* Nästa födelsedag */

    const next = sorted[0];

    const days = diff(

        today(),

        nextBirthday(next)

    );

    const highlight = el(

        'div',

        'next-birthday-card'

    );

    const symbol = el(
        'span',
        'birthday-icon'
    );

    symbol.append(icon('cake'));

    const content = el(
        'div',
        'task-content'
    );

    content.append(

        el(
            'span',
            'birthday-details',
            'Nästa födelsedag'
        ),

        btn(
            next.text,
            () => edit(next),
            'task-name-button'
        ),

        el(

            'span',

            'birthday-countdown',

            days === 0

                ? 'Idag'

                : days === 1

                    ? 'Imorgon'

                    : 'Om ' + days + ' dagar'

        )

    );

    highlight.append(symbol, content);

    root.append(highlight);


    /* Gruppera efter månad */

    const groups = new Map();

    for (const t of sorted) {

        const s = nextBirthday(t);

        const key = s.slice(0, 7);

        if (!groups.has(key)) {

            groups.set(key, []);

        }

        groups.get(key).push(t);

    }

    for (const [key, people] of groups) {

        const card = el(
            'div',
            'group-card'
        );

        card.append(

            el(

                'h3',

                'group-title',

                fmt(key + '-01', {
                    month: 'long'
                })

            )

        );

        for (const t of people) {

            const s = nextBirthday(t);

            const r = row(t);

            const details = r.querySelector(
                '.task-category'
            );

            let text = short(s);

            if (t.birthYear) {

                const age =

                    parse(s).getFullYear() -

                    Number(t.birthYear);

                text += ' · ' + age + ' år';

            }

            if (details) {

                details.textContent = text;

            } else {

                r.querySelector(
                    '.task-content'
                ).append(

                    el(
                        'span',
                        'task-category',
                        text
                    )

                );

            }

            card.append(r);

        }

        root.append(card);

    }

}


/* 34. AKTIVITETSLISTAN */

function renderActivities(items, root) {

    const d = today();

    const endOfWeek = week(d)[1];

    const endOfNextWeek = add(
        endOfWeek,
        7
    );

    const sorted = items.slice().sort(

        (a, b) => {

            const first =

                (a.startDate || '9999') +

                (a.time || '99:99');

            const second =

                (b.startDate || '9999') +

                (b.time || '99:99');

            return first.localeCompare(
                second
            );

        }

    );

    const groups = [

        [

            'Idag',

            sorted.filter(
                t => t.startDate === d
            )

        ],

        [

            'Denna veckan',

            sorted.filter(t =>

                t.startDate > d &&

                t.startDate <= endOfWeek

            )

        ],

        [

            'Nästa vecka',

            sorted.filter(t =>

                t.startDate > endOfWeek &&

                t.startDate <= endOfNextWeek

            )

        ],

        [

            'Senare',

            sorted.filter(t =>

                t.startDate > endOfNextWeek

            )

        ],

        [

            'Tidigare',

            sorted.filter(t =>

                t.startDate &&

                t.startDate < d

            )

        ],

        [

            'Utan datum',

            sorted.filter(
                t => !t.startDate
            )

        ]

    ];

    for (const [title, group] of groups) {

        if (group.some(visible)) {

            root.append(

                groupCard(

                    title,

                    group,

                    'Aktiviteter'

                )

            );

        }

    }

    if (!items.some(visible)) {

        root.append(

            el(

                'div',

                'empty-state',

                'Inga aktiviteter att visa'

            )

        );

    }

}


/* 35. VISA EN ENSKILD LISTA */

function renderListDetail() {

    const l = list(listId);

    const header = $('listDetailHeader');

    const filters = $('listFilters');

    const content = $('listDetailContent');

    header.replaceChildren();

    filters.replaceChildren();

    content.replaceChildren();


    /* Alla uppgifter */

    if (listId === ALL_LIST) {

        const all = el(
            'ul',
            'all-task-list'
        );

        for (const t of tasks().filter(visible)) {

            all.append(row(t));

        }

        content.append(all);

        return;

    }


    /* Övrigt */

    if (listId === OTHER_LIST) {

        content.append(

            groupCard(

                'Utan kategori',

                listTasks(),

                ''

            )

        );

        return;

    }

    if (!l) return;


    /* Listans inställningar */

    const settings = btn(

        '',

        () => editList(l),

        'icon-button'

    );

    settings.append(icon('settings'));

    settings.setAttribute(
        'aria-label',
        'Listinställningar'
    );

    const head = el(
        'div',
        'section-heading'
    );

    head.append(

        el(

            'span',

            'muted-text small-text',

            'Min lista'

        ),

        settings

    );

    header.append(head);


    /* Födelsedagar */

    if (l.id === 'Födelsedagar') {

        renderBirthdays(
            listTasks(),
            content
        );

        return;

    }


    /* Underkategorier som filter */

    if (l.groups.length) {

        filters.append(

            makeFilters(

                [

                    {
                        value: '',
                        label: 'Alla'
                    },

                    ...l.groups

                ],

                filter,

                value => {

                    filter = value;

                    render();

                }

            )

        );

    }

    let items = listTasks();

    if (filter) {

        items = items.filter(
            t => t.group === filter
        );

    }


    /* Aktiviteter */

    if (l.id === 'Aktiviteter') {

        renderActivities(items, content);

        return;

    }


    /* Vanor och rutiner visas separat */

    const habits = items.filter(
        t => t.habit
    );

    const routines = items.filter(
        t => t.repeat && !t.habit
    );

    const normal = items.filter(
        t => !t.habit && !t.repeat
    );

    if (habits.length) {

        content.append(

            groupCard(

                'Vanor',

                habits,

                l.id

            )

        );

    }

    if (routines.length) {

        content.append(

            groupCard(

                'Rutiner',

                routines,

                l.id

            )

        );

    }


    /* Vanliga uppgifter per underkategori */

    if (l.groups.length) {

        const groups = filter

            ? [filter]

            : l.groups;

        for (const group of groups) {

            content.append(

                groupCard(

                    group,

                    normal.filter(
                        t => t.group === group
                    ),

                    l.id,

                    group

                )

            );

        }

        const ungrouped = normal.filter(

            t => !l.groups.includes(t.group)

        );

        if (!filter && ungrouped.length) {

            content.append(

                groupCard(

                    'Utan underkategori',

                    ungrouped,

                    l.id

                )

            );

        }

    } else {

        content.append(

            groupCard(

                'Uppgifter',

                normal,

                l.id

            )

        );

    }

}


/* 36. RENDERA LISTOR */

function renderLists() {

    const home = listId === null;

    $('listsHome').hidden = !home;

    $('listDetailView').hidden = home;

    if (home) {

        renderListsHome();

    } else {

        renderListDetail();

    }

}


/* 37. INSTÄLLNINGSKNAPPAR */

function listSettingToggle(
    title,
    description,
    initial,
    callback
) {

    const r = el(
        'div',
        'settings-row'
    );

    const content = el('div');

    content.append(

        el(
            'div',
            'settings-label',
            title
        ),

        el(
            'div',
            'settings-description',
            description
        )

    );

    let active = !!initial;

    const toggle = btn(

        '',

        () => {

            active = !active;

            toggle.classList.toggle(
                'active',
                active
            );

            toggle.setAttribute(
                'aria-checked',
                String(active)
            );

            callback(active);

        },

        'toggle-switch'

    );

    toggle.classList.toggle(
        'active',
        active
    );

    toggle.setAttribute('role', 'switch');

    toggle.setAttribute(
        'aria-label',
        title
    );

    toggle.setAttribute(
        'aria-checked',
        String(active)
    );

    r.append(content, toggle);

    return r;

}


/* 38. SKAPA OCH REDIGERA LISTA */

function editList(existing = null) {

    const d = existing

        ? JSON.parse(
            JSON.stringify(existing)
        )

        : {

            id: uid(),

            name: '',

            icon: 'list',

            color: listColors[0],

            groups: [],

            enableGroups: false,

            enableHabits: false,

            enableRoutines: false,

            hidden: false

        };

    d.groups = d.groups || [];

    d.enableGroups =

        d.enableGroups ??

        (d.groups.length > 0);

    d.enableHabits =

        d.enableHabits ??

        (d.id === 'Hälsa');

    d.enableRoutines =

        d.enableRoutines ??

        (d.id === 'Städning');


    /* Öppna popup */

    modal(

        existing

            ? 'Redigera lista'

            : 'Ny lista',

        () => {

            const root = $('popupContent');


            /* Listans namn */

            const name = el('input');

            name.placeholder = 'Listans namn';

            name.value = d.name;

            name.maxLength = 60;

            name.oninput = () => {

                d.name = name.value;

            };

            root.append(name);


            /* Färg */

            root.append(

                el(

                    'p',

                    'section-label',

                    'Välj färg'

                )

            );

            const palette = el(

                'div',

                'color-options'

            );

            for (const color of listColors) {

                const b = btn(

                    '',

                    () => {

                        d.color = color;

                        for (const child of
                            palette.children) {

                            child.classList.remove(
                                'selected'
                            );

                        }

                        b.classList.add(
                            'selected'
                        );

                    },

                    'color-option'

                );

                b.style.background = color;

                b.setAttribute(
                    'aria-label',
                    'Välj färg ' + color
                );

                b.classList.toggle(

                    'selected',

                    color === d.color

                );

                palette.append(b);

            }

            root.append(palette);


            /* Ikon */

            root.append(

                el(

                    'p',

                    'section-label',

                    'Välj ikon'

                )

            );

            const iconGrid = el(

                'div',

                'icon-options'

            );

            for (const symbol of listIcons) {

                const b = btn(

                    '',

                    () => {

                        d.icon = symbol;

                        for (const child of
                            iconGrid.children) {

                            child.classList.remove(
                                'selected'
                            );

                        }

                        b.classList.add(
                            'selected'
                        );

                    },

                    'icon-option'

                );

                b.append(icon(symbol));

                b.setAttribute(
                    'aria-label',
                    symbol
                );

                b.classList.toggle(

                    'selected',

                    symbol === d.icon

                );

                iconGrid.append(b);

            }

            root.append(iconGrid);


            /* Funktioner */

            root.append(

                el(

                    'p',

                    'section-label',

                    'Funktioner'

                )

            );

            const groupSettings = el('div');

            groupSettings.hidden =
                !d.enableGroups;

            root.append(

                listSettingToggle(

                    'Underkategorier',

                    'Dela upp listans uppgifter',

                    d.enableGroups,

                    value => {

                        d.enableGroups = value;

                        groupSettings.hidden =
                            !value;

                    }

                ),

                listSettingToggle(

                    'Habit tracker',

                    'Följ dina vanor',

                    d.enableHabits,

                    value => {

                        d.enableHabits = value;

                    }

                ),

                listSettingToggle(

                    'Återkommande rutiner',

                    'Skapa upprepade uppgifter',

                    d.enableRoutines,

                    value => {

                        d.enableRoutines = value;

                    }

                )

            );


            /* Redigera underkategorier */

            const groupsInput = el('textarea');

            groupsInput.placeholder =

                'En underkategori per rad';

            groupsInput.value =

                d.groups.join('\n');

            groupsInput.oninput = () => {

                d.groups = [

                    ...new Set(

                        groupsInput.value

                            .split('\n')

                            .map(x => x.trim())

                            .filter(Boolean)

                    )

                ];

            };

            groupSettings.append(

                el(

                    'p',

                    'section-label',

                    'Underkategorier'

                ),

                groupsInput

            );

            root.append(groupSettings);


            /* Dölj lista */

            if (

                existing &&

                ![
                    'Födelsedagar',
                    'Aktiviteter'
                ].includes(d.id)

            ) {

                root.append(

                    listSettingToggle(

                        'Dölj från startsidan',

                        'Uppgifterna finns kvar',

                        d.hidden,

                        value => {

                            d.hidden = value;

                        }

                    )

                );

            }


            /* Spara listan */

            $('popupFooter').append(

                btn(

                    'Spara lista',

                    () => {

                        d.name = d.name.trim();

                        if (!d.name) {

                            name.focus();

                            return;

                        }

                        const reserved = [

                            'övrigt',

                            'alla uppgifter'

                        ];

                        const duplicate =

                            data.lists.some(l =>

                                l.id !== d.id &&

                                l.name.toLowerCase() ===

                                d.name.toLowerCase()

                            );

                        if (

                            duplicate ||

                            reserved.includes(
                                d.name.toLowerCase()
                            )

                        ) {

                            alert(

                                'Det finns redan ' +

                                'en lista med det namnet.'

                            );

                            return;

                        }

                        closeModal();

                        change(() => {

                            const index =

                                data.lists.findIndex(

                                    l => l.id === d.id

                                );

                            if (index >= 0) {

                                data.lists[index] = d;

                            } else {

                                data.lists.push(d);

                            }

                            for (const t of tasks()) {

                                if (

                                    t.category === d.id &&

                                    !d.groups.includes(
                                        t.group
                                    )

                                ) {

                                    t.group = '';

                                }

                            }

                        }, 'Lista sparad');

                    },

                    'primary-button'

                )

            );


            /* Ta bort lista */

            if (

                existing &&

                ![
                    'Födelsedagar',
                    'Aktiviteter'
                ].includes(d.id)

            ) {

                $('popupFooter').append(

                    btn(

                        'Ta bort lista',

                        () => deleteList(d),

                        'secondary-button'

                    )

                );

            }

        }

    );

}


/* 39. TA BORT EN LISTA */

function deleteList(l) {

    modal(

        'Ta bort ' + l.name + '?',

        () => {

            $('popupContent').append(

                el(

                    'p',

                    'popup-subtitle',

                    'Vill du behålla uppgifterna ' +

                    'under Övrigt eller ta bort ' +

                    'dem tillsammans med listan?'

                ),

                btn(

                    'Behåll uppgifterna',

                    () => removeList(l, true),

                    'primary-button'

                ),

                btn(

                    'Ta bort lista och uppgifter',

                    () => {

                        if (confirm(

                            'Vill du verkligen ta ' +

                            'bort listan och alla ' +

                            'dess uppgifter?'

                        )) {

                            removeList(l, false);

                        }

                    },

                    'primary-button danger-button'

                ),

                btn(

                    'Avbryt',

                    () => editList(l),

                    'secondary-button'

                )

            );

        }

    );

}

function removeList(l, keepTasks) {

    closeModal();

    listId = null;

    filter = '';

    change(() => {

        if (keepTasks) {

            for (const t of tasks()) {

                if (t.category === l.id) {

                    t.category = '';

                    t.group = '';

                }

            }

        } else {

            data.tasks = tasks().filter(

                t => t.category !== l.id

            );

        }

        data.lists = data.lists.filter(

            item => item.id !== l.id

        );

    }, 'Lista borttagen');

}


/* 40. HÄMTA VANOR OCH RUTINER */

const habitTasks = () => tasks().filter(
    t => t.habit && !birthday(t) && !t.archived34 && !t.paused34
);

const routineTasks = () => tasks().filter(
    t => t.repeat &&
    !t.habit &&
    !birthday(t) && !t.archived34 && !t.paused34
);

let habitFilter = '';

let routineFilter = '';

let selectedHabitId = null;


/* 41. REGISTRERINGSHISTORIK */

function isLogged(t, key) {

    return !!t.logs?.[key];

}

function toggleLog(t, key) {
    if (t.habit) { editHabitCount(t, key); return; }

    change(() => {

        t.logs = t.logs || {};

        if (t.logs[key]) {

            delete t.logs[key];

        } else {

            t.logs[key] = true;

        }

    });

}


/* 42. DATUM INOM EN PERIOD */

function year(s) {

    const y = parse(s).getFullYear();

    return [

        y + '-01-01',

        y + '-12-31'

    ];

}

function periodDates(period, s) {

    if (period === 'week') {
        return week(s);
    }

    if (period === 'month') {
        return month(s);
    }

    return year(s);

}

function dateArray(a, b) {

    const dates = [];

    for (

        let s = a;

        s <= b;

        s = add(s, 1)

    ) {

        dates.push(s);

    }

    return dates;

}


/* 43. BYTA TRACKERPERIOD */

function shiftTracker(period, n) {

    if (period === 'week') {

        trackerAnchor = add(
            trackerAnchor,
            n * 7
        );

    } else {

        const d = parse(trackerAnchor);

        trackerAnchor = date(

            new Date(

                d.getFullYear() +

                    (period === 'year' ? n : 0),

                d.getMonth() +

                    (period === 'month' ? n : 0),

                1

            )

        );

    }

    render();

}

function trackerTitle(period) {

    const [a, b] = periodDates(
        period,
        trackerAnchor
    );

    if (period === 'week') {

        return short(a) + ' – ' + short(b);

    }

    if (period === 'month') {

        return fmt(a, {

            month: 'long',

            year: 'numeric'

        });

    }

    return a.slice(0, 4);

}


/* 44. VANEMÅL */

function habitGoalLabel(t) {

    const goal = t.goal || {};

    const count = Number(goal.count) || 1;

    switch (goal.type) {

        case 'daily':
            return 'Varje dag';

        case 'weekly':
            return count + ' gånger/vecka';

        case 'monthly':
            return count + ' gånger/månad';

        case 'weekdays':
            return 'Valda veckodagar';

        default:
            return 'Inget mål';

    }

}

function habitTarget(t, a, b) {

    const goal = t.goal || {};

    const dates = dateArray(a, b);

    const count = Number(goal.count) || 1;

    if (goal.type === 'daily') {

        return dates.length;

    }

    if (goal.type === 'weekly') {

        return Math.max(

            1,

            Math.round(
                count * dates.length / 7
            )

        );

    }

    if (goal.type === 'monthly') {

        if (a === month(a)[0] &&
            b === month(a)[1]) {

            return count;

        }

        return Math.max(

            1,

            Math.round(
                count * dates.length / 30
            )

        );

    }

    if (goal.type === 'weekdays') {

        return dates.filter(s =>

            (goal.days || []).includes(

                parse(s).getDay()

            )

        ).length;

    }

    return 0;

}


/* 45. SKAPA EN VANERUTA */

function habitSquare(t, s, compact = false) {

    const done = isLogged(t, s);

    const b = btn(

        habitCount(t, s) > 1 ? String(habitCount(t, s)) : done && !compact ? '✓' : '',

        () => toggleLog(t, s),

        'habit-square'

    );

    b.classList.toggle(
        'done',
        done
    );

    b.classList.toggle(
        'today',
        s === today()
    );

    b.classList.toggle(
        'future',
        s > today()
    );

    b.disabled = s > today();

    b.title = t.text + ', ' + full(s);

    b.setAttribute(
        'aria-label',
        b.title
    );

    b.setAttribute(
        'aria-pressed',
        String(done)
    );

    return b;

}


/* 46. VANOR – VECKA OCH MÅNAD */

function renderHabitTable(items, period) {

    const [a, b] = periodDates(
        period,
        trackerAnchor
    );

    const dates = dateArray(a, b);

    const compact = period === 'month';

    const card = el(
        'div',
        'habit-tracker-card'
    );

    const scroll = el(
        'div',
        'habit-scroll'
    );

    const table = el(

        'table',

        'habit-table' +

        (compact ? ' habit-month-table' : '')

    );


    /* Datumrubriker */

    const head = el('thead');

    const header = el('tr');

    header.append(

        el('th', 'habit-name-cell')

    );

    for (const s of dates) {

        const text = compact

            ? String(parse(s).getDate())

            : fmt(s, {
                weekday: 'short'
            }).charAt(0);

        header.append(

            el('th', '', text)

        );

    }

    head.append(header);

    table.append(head);


    /* En rad per vana */

    const body = el('tbody');

    for (const t of items) {

        const r = el('tr');

        const name = el(
            'td',
            'habit-name-cell'
        );

        name.append(

            btn(

                t.text,

                () => edit(t),

                'task-name-button habit-name'

            )

        );

        r.append(name);

        for (const s of dates) {

            const cell = el('td');

            cell.append(

                habitSquare(t, s, compact)

            );

            r.append(cell);

        }

        body.append(r);

    }

    table.append(body);

    scroll.append(table);

    card.append(scroll);

    return card;

}


/* 47. VANOR – ÅRSÖVERSIKT */

function renderHabitYear(items) {

    const card = el(
        'div',
        'habit-tracker-card'
    );

    if (!items.some(
        t => t.id === selectedHabitId
    )) {

        selectedHabitId = items[0]?.id;

    }

    const select = el('select');

    for (const t of items) {

        const option = el(
            'option',
            '',
            t.text
        );

        option.value = t.id;

        option.selected =
            t.id === selectedHabitId;

        select.append(option);

    }

    select.onchange = () => {

        selectedHabitId = select.value;

        render();

    };

    card.append(select);

    const t = items.find(
        item => item.id === selectedHabitId
    );

    if (!t) return card;

    const [a, b] = year(trackerAnchor);

    const scroll = el(
        'div',
        'habit-scroll'
    );

    scroll.style.marginTop = '16px';

    const grid = el(
        'div',
        'year-heatmap'
    );


    /* Anpassa första veckan */

    const first = week(a)[0];

    const end = week(b)[1];

    for (const s of dateArray(first, end)) {

        if (s < a || s > b) {

            grid.append(

                el(
                    'span',
                    'heatmap-cell outside'
                )

            );

            continue;

        }

        const square = btn(

            '',

            () => toggleLog(t, s),

            'heatmap-cell'

        );

        square.classList.toggle(

            'done',

            isLogged(t, s)

        );

        square.classList.toggle(

            'today',

            s === today()

        );

        square.disabled = s > today();

        square.title = full(s);

        square.setAttribute(
            'aria-label',
            full(s)
        );

        grid.append(square);

    }

    scroll.append(grid);

    card.append(scroll);

    const total = dateArray(a, b).reduce((n, s) => n + habitCount(t, s), 0);

    const summary = el(

        'p',

        'small-text muted-text',

        total + ' registreringar'

    );

    summary.style.marginTop = '14px';

    card.append(summary);

    return card;

}


/* 48. VANORNAS FRAMSTEG */

function renderHabitProgress(items) {

    const root = $('habitProgress');

    root.replaceChildren();

    if (habitPeriod === 'year') return;

    const [a, b] = periodDates(

        habitPeriod,

        trackerAnchor

    );

    const card = el(

        'div',

        'habit-progress-card'

    );

    for (const t of items) {

        const target = habitTarget(t, a, b);

        const done = dateArray(a, b).reduce((n, s) => n + habitCount(t, s), 0);

        const r = el(

            'div',

            'habit-progress-row'

        );

        const info = el(

            'div',

            'habit-progress-label'

        );

        info.append(

            el('span', '', t.text),

            el(

                'span',

                'habit-progress-value',

                target

                    ? done + '/' + target

                    : done + ' registreringar'

            )

        );

        r.append(info);

        if (target) {

            const track = el(

                'div',

                'progress-track'

            );

            const fill = el(

                'div',

                'progress-fill'

            );

            fill.style.width =

                Math.min(

                    100,

                    done / target * 100

                ) + '%';

            track.append(fill);

            r.append(track);

        }

        card.append(r);

    }

    if (items.length) {

        root.append(card);

    }

}


/* 49. VISA VANOR */

function renderHabits() {

    const all = habitTasks();

    const items = all.filter(t =>

        !habitFilter ||

        t.category === habitFilter

    );

    document.querySelectorAll(

        '[data-habit-period]'

    ).forEach(b => {

        b.classList.toggle(

            'active',

            b.dataset.habitPeriod ===

                habitPeriod

        );

    });

    $('habitNavigation').replaceChildren(

        nav(

            trackerTitle(habitPeriod),

            n => shiftTracker(
                habitPeriod,
                n
            )

        )

    );


    /* Filtrera vanor efter kategori */

    const categories = [

        ...new Set(

            all.map(t => t.category)

                .filter(Boolean)

        )

    ];

    $('habitFilters').replaceChildren(

        makeFilters(

            [

                {
                    value: '',
                    label: 'Alla'
                },

                ...categories.map(id => ({

                    value: id,

                    label: list(id)?.name || id

                }))

            ],

            habitFilter,

            value => {

                habitFilter = value;

                render();

            }

        )

    );


    /* Visa habit tracker */

    const root = $('habitTracker');

    root.replaceChildren();

    if (!items.length) {

        root.append(

            el(

                'div',

                'empty-state',

                'Inga vanor ännu'

            )

        );

    } else if (habitPeriod === 'year') {

        root.append(

            renderHabitYear(items)

        );

    } else {

        root.append(

            renderHabitTable(

                items,

                habitPeriod

            )

        );

    }

    renderHabitProgress(items);


    /* Statistik- och hanteringskort fylls på av senare rendersteg. */
    $('habitExtraContent').replaceChildren();

}


/* 50. RUTINERNAS FREKVENSER */

const frequencies = [

    ['daily', 'Varje dag'],

    ['weekly', 'Varje vecka'],

    ['biweekly', 'Varannan vecka'],

    ['monthly', 'Varje månad'],

    ['quarterly', 'Var tredje månad'],

    ['half-yearly', 'Var sjätte månad'],

    ['yearly', 'Varje år']

];

function repeatType(t) {

    return typeof t.repeat === 'string'

        ? t.repeat

        : t.repeat?.type || 'monthly';

}

function frequencyLabel(t) {

    return frequencies.find(

        f => f[0] === repeatType(t)

    )?.[1] || 'Återkommande';

}


/* 51. SKAPA RUTINPERIODER */

function routinePeriods(t, a, b) {

    const type = repeatType(t);

    const result = [];

    const start = parse(a);

    const y = start.getFullYear();


    /* Dagliga rutiner */

    if (type === 'daily') {

        return dateArray(a, b).map(s => ({

            start: s,

            end: s,

            key: s,

            label: String(
                parse(s).getDate()
            )

        }));

    }


    /* Veckor och varannan vecka */

    if (

        type === 'weekly' ||

        type === 'biweekly'

    ) {

        const step =

            type === 'biweekly' ? 14 : 7;

        const base = week(

            t.repeatStart ||

            t.startDate ||

            '2020-01-06'

        )[0];

        const offset = Math.floor(

            diff(base, a) / step

        ) * step;

        let s = add(base, offset);

        while (s <= b) {

            const end = add(s, step - 1);

            if (end >= a) {

                result.push({

                    start: s,

                    end,

                    key: s,

                    label: short(s)

                });

            }

            s = add(s, step);

        }

        return result;

    }


    /* Månad, kvartal, halvår och år */

    const sizes = {

        monthly: 1,

        quarterly: 3,

        'half-yearly': 6,

        yearly: 12

    };

    const size = sizes[type] || 1;

    for (

        let m = 0;

        m < 12;

        m += size

    ) {

        const first = date(

            new Date(y, m, 1)

        );

        const last = date(

            new Date(y, m + size, 0)

        );

        if (first > b || last < a) {

            continue;

        }

        let labelText = '';

        if (size === 3) {

            labelText =

                'Kv ' + (m / 3 + 1);

        } else if (size === 6) {

            labelText =

                m === 0

                    ? 'Jan–Jun'

                    : 'Jul–Dec';

        } else if (size === 12) {

            labelText = String(y);

        }

        result.push({

            start: first,

            end: last,

            key: first,

            label: labelText

        });

    }

    return result;

}


/* 52. SKAPA RUTINRUTOR */

function routineSquare(t, p) {

    const done = isLogged(t, p.key);

    const overdue =

        !done && p.end < today();

    const current =

        p.start <= today() &&

        p.end >= today();

    const b = btn(

        done ? '✓' : p.label,

        () => toggleLog(t, p.key),

        'routine-square'

    );

    b.classList.toggle(
        'done',
        done
    );

    b.classList.toggle(
        'overdue',
        overdue
    );

    b.classList.toggle(
        'current',
        current
    );

    b.disabled = p.start > today();

    b.title =

        t.text + ': ' +

        short(p.start) + ' – ' +

        short(p.end);

    b.setAttribute(
        'aria-label',
        b.title
    );

    b.setAttribute(
        'aria-pressed',
        String(done)
    );

    return b;

}


/* 53. EN RAD PER RUTIN */

function routineRow(t, a, b) {

    const r = el(

        'div',

        'routine-row'

    );


    /* Namn och frekvens */

    const name = el('div');

    name.append(

        btn(

            t.text,

            () => edit(t),

            'task-name-button routine-name'

        ),

        el(

            'div',

            'routine-frequency',

            frequencyLabel(t)

        )

    );


    /* Periodrutor */

    const periods = routinePeriods(

        t,

        a,

        b

    );

    const squares = el(

        'div',

        'routine-periods'

    );

    if (periods.length > 12) {

        squares.style.display = 'flex';

        squares.style.overflowX = 'auto';

        squares.style.minWidth = '0';

        squares.style.paddingBottom = '4px';

    } else {

        squares.style.gridTemplateColumns =

            'repeat(' +

            Math.max(1, periods.length) +

            ', minmax(0, 1fr))';

    }

    for (const p of periods) {

        const square = routineSquare(t, p);

        if (periods.length > 12) {

            square.style.minWidth = '24px';

            square.style.flexShrink = '0';

            square.textContent =

                isLogged(t, p.key)

                    ? '✓'

                    : String(

                        parse(p.start).getDate()

                    );

        }

        squares.append(square);

    }

    r.append(name, squares);

    return r;

}


/* 54. RUTINERNAS MÅNADSRUBRIKER */

function routineMonthHeader() {

    const root = el(

        'div',

        'routine-month-header'

    );

    const labels = el(

        'div',

        'routine-month-labels'

    );

    [

        'J', 'F', 'M', 'A',

        'M', 'J', 'J', 'A',

        'S', 'O', 'N', 'D'

    ].forEach(m => {

        labels.append(

            el('span', '', m)

        );

    });

    root.append(el('div'), labels);

    return root;

}


/* 55. GRUPPERADE RUTINER */

let routineGrouping = 'category';

let routineStatus = '';

function routineGroup(
    title,
    items,
    a,
    b
) {

    const card = el(

        'div',

        'routine-card'

    );

    card.append(

        el(

            'div',

            'group-title',

            title

        )

    );

    if (routinePeriod === 'year') {

        card.append(

            routineMonthHeader()

        );

    }

    for (const t of items) {

        card.append(

            routineRow(t, a, b)

        );

    }

    return card;

}


/* 56. RUTINERNAS FÖRKLARING */

function renderRoutineLegend() {

    const root = el(

        'div',

        'routine-legend'

    );

    for (const [label, cls] of [

        ['Avklarad', 'done'],

        ['Försenad', 'overdue'],

        ['Kommande', '']

    ]) {

        const item = el(

            'div',

            'legend-item'

        );

        item.append(

            el(

                'span',

                'legend-square ' + cls

            ),

            el('span', '', label)

        );

        root.append(item);

    }

    $('routineLegend').replaceChildren(

        root,

        btn(

            '＋ Ny rutin',

            () => create({

                repeat: 'monthly',

                ...preset('none')

            }),

            'quick-add-button full-width'

        )

    );

}


/* 57. VISA RUTINER */

function renderRoutines() {

    const all = routineTasks();

    const [a, b] = periodDates(

        routinePeriod,

        trackerAnchor

    );


    /* Aktiv period */

    document.querySelectorAll(

        '[data-routine-period]'

    ).forEach(button => {

        button.classList.toggle(

            'active',

            button.dataset.routinePeriod ===

                routinePeriod

        );

    });

    $('routineNavigation').replaceChildren(

        nav(

            trackerTitle(routinePeriod),

            n => shiftTracker(

                routinePeriod,

                n

            )

        )

    );


    /* Kategorifilter */

    const categories = [

        ...new Set(

            all.map(t => t.category)

                .filter(Boolean)

        )

    ];

    $('routineFilters').replaceChildren(

        makeFilters(

            [

                {
                    value: '',
                    label: 'Alla'
                },

                ...categories.map(id => ({

                    value: id,

                    label: list(id)?.name || id

                }))

            ],

            routineFilter,

            value => {

                routineFilter = value;

                render();

            }

        )

    );


    /* Gruppera efter kategori eller frekvens */

    const grouping = el(

        'div',

        'grouping-control'

    );

    for (const [value, label] of [

        ['category', 'Kategori'],

        ['frequency', 'Frekvens']

    ]) {

        const button = btn(

            label,

            () => {

                routineGrouping = value;

                render();

            }

        );

        button.classList.toggle(

            'active',

            routineGrouping === value

        );

        grouping.append(button);

    }

    $('routineGrouping').replaceChildren(

        grouping,

        makeFilters(

            [

                {
                    value: '',
                    label: 'Alla'
                },

                {
                    value: 'due',
                    label: 'Att göra'
                },

                {
                    value: 'ok',
                    label: 'I fas'
                }

            ],

            routineStatus,

            value => {

                routineStatus = value;

                render();

            }

        )

    );


    /* Filtrera rutiner */

    const items = all.filter(t => {

        if (

            routineFilter &&

            t.category !== routineFilter

        ) {

            return false;

        }

        const periods = routinePeriods(

            t,

            a,

            b

        );

        const due = periods.some(p => {

    const status = routinePeriodStatus(t, p);

    return status === 'current' ||
           status === 'overdue';

});

        if (routineStatus === 'due') {

            return due;

        }

        if (routineStatus === 'ok') {

            return !due;

        }

        return true;

    });


    /* Gruppera uppgifterna */

    const groups = new Map();

    for (const t of items) {

        const title =

            routineGrouping === 'frequency'

                ? frequencyLabel(t)

                : [

                    list(t.category)?.name ||

                        'Övrigt',

                    t.group

                ].filter(Boolean).join(' · ');

        if (!groups.has(title)) {

            groups.set(title, []);

        }

        groups.get(title).push(t);

    }


    /* Visa rutinkort */

    const root = $('routineTracker');

    root.replaceChildren();

    for (const [title, group] of groups) {

        root.append(

            routineGroup(

                title,

                group,

                a,

                b

            )

        );

    }

    if (!items.length) {

        root.append(

            el(

                'div',

                'empty-state',

                'Inga rutiner att visa'

            )

        );

    }

    renderRoutineLegend();

}


/* 58. STÄNG POPUP */

function closeModal() {

    $('popupOverlay').hidden = true;

    $('popupContent').replaceChildren();

    $('popupFooter').replaceChildren();

    $('popupProgress').hidden = true;

    document.body.style.overflow = '';

    back = null;

    draft = null;

}


/* 59. ÖPPNA POPUP */

function modal(
    title,
    build,
    previous = null
) {

    const overlay = $('popupOverlay');

    const content = $('popupContent');

    const footer = $('popupFooter');

    content.replaceChildren();

    footer.replaceChildren();

    $('popupProgress').hidden = true;

    $('popupContext').textContent =

        draft ? 'Uppgift' : 'Min planering';

    back = previous;

    $('popupBack').hidden = !previous;

    overlay.hidden = false;

    document.body.style.overflow = 'hidden';

    const heading = el(

        'h2',

        'popup-title',

        title

    );

    heading.id = 'popupTitle';

    content.append(heading);

    build();

    icons();

    content.scrollTop = 0;

}


/* 60. VAL I POPUP */

function options(entries) {

    const root = el(

        'div',

        'popup-options'

    );

    for (const entry of entries) {

        const [

            text,

            action,

            symbol,

            color

        ] = entry;

        const b = btn(

            '',

            action,

            'popup-option'

        );

        if (symbol) {

            const i = icon(symbol);

            b.append(i);

        }

        if (color) {

            const dot = el(

                'span',

                'category-dot'

            );

            dot.style.background = color;

            b.append(dot);

        }

        b.append(

            el('span', '', text),

            icon('chevron-right')

        );

        root.append(b);

    }

    $('popupContent').append(root);

}


/* 61. TEXTFRÅGOR */

function field(

    title,

    value,

    next,

    previous = null,

    multiline = false,

    allowEmpty = false

) {

    modal(

        title,

        () => {

            const input = el(

                multiline

                    ? 'textarea'

                    : 'input'

            );

            if (!multiline) {

                input.type = 'text';

            }

            input.className = 'popup-input';

            input.value = value || '';

            input.placeholder =

                multiline

                    ? 'Skriv en kommentar...'

                    : 'Skriv här...';

            const proceed = () => {

                const text = input.value.trim();

                if (!text && !allowEmpty) {

                    input.focus();

                    return;

                }

                next(text);

            };

            $('popupContent').append(input);

            $('popupFooter').append(

                btn(

                    'Fortsätt',

                    proceed,

                    'primary-button'

                )

            );

            input.addEventListener(

                'keydown',

                e => {

                    if (

                        e.key === 'Enter' &&

                        !multiline &&

                        !e.isComposing

                    ) {

                        e.preventDefault();

                        proceed();

                    }

                }

            );

            input.focus();

        },

        previous

    );

}


/* 62. FÖRVAL FRÅN AKTUELL SIDA */

function context() {

    if (page === 'planning') {

        if (view === 'day') {

            return preset(

                'day',

                today()

            );

        }

        if (view === 'week') {

            const [a, b] = week(anchor);

            return preset('week', a, b);

        }

        if (view === 'month') {

            const [a, b] = month(anchor);

            return preset('month', a, b);

        }

    }

    if (page === 'lists') {

        if (listId === OTHER_LIST) {

            return {

                category: '',

                ...preset('none')

            };

        }

        if (list(listId)) {

            const p = {

                category: listId,

                group: filter || ''

            };

            if (

                listId !== 'Födelsedagar' &&

                listId !== 'Aktiviteter'

            ) {

                Object.assign(

                    p,

                    preset('none')

                );

            }

            return p;

        }

    }

    if (page === 'habits') {

        return {

            habit: true,

            ...preset('none'),

            ...(habitFilter

                ? { category: habitFilter }

                : {})

        };

    }

    if (page === 'routines') {

        return {

            repeat: 'monthly',

            ...preset('none'),

            ...(routineFilter

                ? { category: routineFilter }

                : {})

        };

    }

    return {};

}


/* 63. SKAPA NY UPPGIFT */

let registrationContext = {};

let editingId = null;

function create(p = {}) {

    registrationContext = { ...p };

    editingId = null;

    draft = {

        id: uid(),

        text: '',

        category: '',

        group: '',

        dateType: 'none',

        startDate: '',

        endDate: '',

        time: '',

        completed: false,

        rolloverCount: 0,

        comment: '',

        habit: false,

        repeat: false,

        logs: {},

        createdAt: today(),

        ...p

    };

    nameStep();

}


/* 64. UPPGIFTENS NAMN */

function nameStep() {

    field(

        'Vad vill du göra?',

        draft.text,

        value => {

            draft.text = value;

            if (

                Object.prototype.hasOwnProperty.call(

                    registrationContext,

                    'category'

                )

            ) {

                afterCategory();

            } else {

                categoryStep();

            }

        }

    );

}


/* 65. VÄLJ KATEGORI */

function categoryStep(

    returnTo = null

) {

    modal(

        'Vilken kategori?',

        () => {

            const grid = el(

                'div',

                'category-options'

            );

            for (const l of data.lists) {

                const b = btn(

                    '',

                    () => {

                        if (

                            draft.category !== l.id

                        ) {

                            draft.group = '';

                        }

                        draft.category = l.id;

                        if (returnTo) {

                            groupStep(returnTo);

                        } else {

                            afterCategory();

                        }

                    },

                    'category-option'

                );

                const dot = el(

                    'span',

                    'category-dot'

                );

                dot.style.background = l.color;

                b.append(

                    dot,

                    el('span', '', l.name)

                );

                grid.append(b);

            }

            $('popupContent').append(grid);

            $('popupFooter').append(

                btn(

                    'Ingen kategori',

                    () => {

                        draft.category = '';

                        draft.group = '';

                        if (returnTo) {

                            returnTo();

                        } else {

                            afterCategory();

                        }

                    },

                    'secondary-button'

                )

            );

        },

        returnTo || nameStep

    );

}


/* 66. EFTER KATEGORIVALET */

function afterCategory() {

    if (birthday(draft)) {

        draft.habit = false;

        draft.repeat = false;

        draft.time = '';

        draft.completed = false;

        birthdayStep();

        return;

    }

    if (

        Object.prototype.hasOwnProperty.call(

            registrationContext,

            'group'

        )

    ) {

        afterGroup();

    } else {

        groupStep();

    }

}


/* 67. VÄLJ UNDERKATEGORI */

function groupStep(

    returnTo = null

) {

    const l = list(draft.category);

    const groups =

        l?.enableGroups === false

            ? []

            : (l?.groups || []).filter(g=>l?.id!=='Inköp'||g!=='Matvaror'||draft.group==='Matvaror');

    if (!groups.length) {

        draft.group = '';

        if (returnTo) {

            returnTo();

        } else {

            afterGroup();

        }

        return;

    }

    modal(

        'Vilken underkategori?',

        () => {

            options(

                groups.map(group => [

                    group,

                    () => {

                        draft.group = group;

                        if (returnTo) {

                            returnTo();

                        } else {

                            afterGroup();

                        }

                    }

                ])

            );

            $('popupFooter').append(

                btn(

                    'Hoppa över',

                    () => {

                        draft.group = '';

                        if (returnTo) {

                            returnTo();

                        } else {

                            afterGroup();

                        }

                    },

                    'secondary-button'

                )

            );

        },

        returnTo || categoryStep

    );

}


/* 68. EFTER UNDERKATEGORIN */

function afterGroup() {

    if (draft.habit) {

        habitSettings();

        return;

    }

    if (draft.repeat) {

        repeatStep();

        return;

    }

    if (

        draft.category === 'Aktiviteter' &&

        draft.dateType !== 'day'

    ) {

        dateStep();

        return;

    }

    if (

        Object.prototype.hasOwnProperty.call(

            registrationContext,

            'dateType'

        )

    ) {

        if (draft.dateType === 'day') {

            timeStep();

        } else {

            readyStep();

        }

    } else {

        askDate();

    }

}


/* 69. FRÅGA OM DATUM */

function askDate() {

    modal(

        'Vill du lägga till ett datum?',

        () => {

            options([

                [

                    'Ja',

                    () => dateStep(),

                    'calendar-days'

                ],

                [

                    'Nej',

                    () => {

                        Object.assign(

                            draft,

                            preset('none')

                        );

                        draft.time = '';

                        readyStep();

                    },

                    'minus'

                ]

            ]);

        },

        afterCategory

    );

}


/* 70. REDO ATT SPARA */

function readyStep() {
    finish();
}


/* 71. VÄLJ DATUMTYP */

function dateStep(returnTo = null) {

    const previous = returnTo || askDate;

    function choose(type, a = '', b = a) {

        Object.assign(

            draft,

            preset(type, a, b)

        );

        if (type !== 'day') {

            draft.time = '';

        }

        if (returnTo) {

            returnTo();

        } else if (type === 'day') {

            timeStep();

        } else {

            readyStep();

        }

    }

    modal(

        'När ska det göras?',

        () => {

            const entries = [

                [

                    'Idag',

                    () => choose(
                        'day',
                        today()
                    ),

                    'sun'

                ],

                [

                    'Imorgon',

                    () => choose(
                        'day',
                        add(today(), 1)
                    ),

                    'sunrise'

                ],

                [

                    'Specifikt datum',

                    () => calendarStep(

                        'Välj datum',

                        s => choose('day', s),

                        () => dateStep(returnTo),

                        draft.startDate || today()

                    ),

                    'calendar-days'

                ]

            ];

            if (

                draft.category !== 'Aktiviteter' &&

                !birthday(draft)

            ) {

                entries.push(

                    [

                        'Denna veckan',

                        () => choose(
                            'week',
                            ...week(today())
                        ),

                        'calendar-range'

                    ],

                    [

                        'Denna månaden',

                        () => choose(
                            'month',
                            ...month(today())
                        ),

                        'calendar'

                    ],

                    [

                        'Eget datumintervall',

                        () => rangeStep(returnTo),

                        'calendar-range'

                    ],

                    [

                        'Utan datum',

                        () => choose('none'),

                        'minus'

                    ]

                );

            }

            options(entries);

        },

        previous

    );

}


/* 72. KALENDERVÄLJARE */

function calendarStep(

    title,

    onSelect,

    previous = null,

    initial = today(),

    minDate = ''

) {

    let calendarAnchor = initial;

    function draw() {

        modal(

            title,

            () => {

                const root = $('popupContent');

                const [a, b] = month(

                    calendarAnchor

                );


                /* Byta månad */

                root.append(

                    nav(

                        fmt(a, {

                            month: 'long',

                            year: 'numeric'

                        }),

                        n => {

                            const d = parse(

                                calendarAnchor

                            );

                            calendarAnchor = date(

                                new Date(

                                    d.getFullYear(),

                                    d.getMonth() + n,

                                    1

                                )

                            );

                            draw();

                        }

                    )

                );


                /* Veckodagar */

                const header = el(

                    'div',

                    'calendar-weekdays'

                );

                header.style.display = 'grid';

                header.style.gridTemplateColumns =

                    'repeat(7, 1fr)';

                header.style.textAlign = 'center';

                [

                    'Mån', 'Tis', 'Ons',

                    'Tor', 'Fre', 'Lör', 'Sön'

                ].forEach(day => {

                    header.append(

                        el('span', '', day)

                    );

                });

                root.append(header);


                /* Datumrutor */

                const grid = el(

                    'div',

                    'calendar-grid'

                );

                grid.style.display = 'grid';

                grid.style.gridTemplateColumns =

                    'repeat(7, 1fr)';

                grid.style.gap = '4px';

                for (

                    let s = week(a)[0];

                    s <= week(b)[1];

                    s = add(s, 1)

                ) {

                    const outside =

                        s < a || s > b;

                    const disabled =

                        outside ||

                        (minDate && s < minDate);

                    const cell = btn(

                        String(parse(s).getDate()),

                        () => onSelect(s),

                        'calendar-day'

                    );

                    cell.disabled = !!disabled;

                    cell.style.aspectRatio = '1';

                    cell.style.borderRadius = '8px';

                    cell.classList.toggle(

                        'outside-month',

                        outside

                    );

                    cell.classList.toggle(

                        'today',

                        s === today()

                    );

                    cell.classList.toggle(

                        'selected',

                        s === initial

                    );

                    if (s === initial) {

                        cell.style.background =

                            'var(--brown)';

                        cell.style.color =

                            'var(--white)';

                    } else {

                        cell.style.background =

                            'var(--light)';

                    }

                    if (disabled) {

                        cell.style.opacity = '0.35';

                    }

                    cell.setAttribute(

                        'aria-label',

                        full(s)

                    );

                    grid.append(cell);

                }

                root.append(grid);


                /* Gå direkt till idag */

                $('popupFooter').append(

                    btn(

                        'Gå till idag',

                        () => {

                            calendarAnchor = today();

                            draw();

                        },

                        'secondary-button'

                    )

                );

            },

            previous

        );

    }

    draw();

}


/* 73. EGET DATUMINTERVALL */

function rangeStep(returnTo = null) {

    calendarStep(

        'Välj startdatum',

        start => {

            calendarStep(

                'Välj slutdatum',

                end => {

                    Object.assign(

                        draft,

                        preset(

                            'range',

                            start,

                            end

                        )

                    );

                    draft.time = '';

                    if (returnTo) {

                        returnTo();

                    } else {

                        readyStep();

                    }

                },

                () => rangeStep(returnTo),

                start,

                start

            );

        },

        () => dateStep(returnTo),

        draft.startDate || today()

    );

}


/* 77. REGISTRERA FÖDELSEDAG */

function birthdayStep(returnTo = null) {

    const months = [

        'Januari',

        'Februari',

        'Mars',

        'April',

        'Maj',

        'Juni',

        'Juli',

        'Augusti',

        'September',

        'Oktober',

        'November',

        'December'

    ];

    const initial = parse(

        draft.startDate || today()

    );

    modal(

        'När fyller personen år?',

        () => {

            const root = $('popupContent');

            const fields = el('div');

            fields.style.display = 'grid';

            fields.style.gridTemplateColumns =

                '1fr 1fr';

            fields.style.gap = '10px';


            /* Välj dag */

            const dayBox = el('div');

            const daySelect = el('select');

            dayBox.append(

                el(

                    'div',

                    'section-label',

                    'Dag'

                ),

                daySelect

            );


            /* Välj månad */

            const monthBox = el('div');

            const monthSelect = el('select');

            months.forEach((name, i) => {

                const option = el(

                    'option',

                    '',

                    name

                );

                option.value = i;

                monthSelect.append(option);

            });

            monthSelect.value =

                initial.getMonth();

            monthBox.append(

                el(

                    'div',

                    'section-label',

                    'Månad'

                ),

                monthSelect

            );


            /* Anpassa antalet dagar */

            function updateDays(selectedDay) {

                const max = new Date(

                    2000,

                    Number(monthSelect.value) + 1,

                    0

                ).getDate();

                daySelect.replaceChildren();

                for (let i = 1; i <= max; i++) {

                    const option = el(

                        'option',

                        '',

                        String(i)

                    );

                    option.value = i;

                    daySelect.append(option);

                }

                daySelect.value = Math.min(

                    selectedDay || 1,

                    max

                );

            }

            updateDays(initial.getDate());

            monthSelect.onchange = () => {

                updateDays(

                    Number(daySelect.value)

                );

            };

            fields.append(dayBox, monthBox);

            root.append(fields);


            /* Frivilligt födelseår */

            const yearInput = el('input');

            yearInput.type = 'number';

            yearInput.inputMode = 'numeric';

            yearInput.placeholder = 'Ex. 2001';

            yearInput.min = '1900';

            yearInput.max =

                new Date().getFullYear();

            yearInput.value =

                draft.birthYear || '';

            root.append(

                el(

                    'div',

                    'section-label',

                    'Födelseår (valfritt)'

                ),

                yearInput,

                el(

                    'p',

                    'popup-subtitle',

                    'Födelsedagen upprepas ' +

                    'automatiskt varje år.'

                )

            );


            /* Spara födelsedatum */

            $('popupFooter').append(

                btn(

                    'Fortsätt',

                    () => {

                        const birthYear =

                            Number(yearInput.value);

                        const currentYear =

                            new Date().getFullYear();

                        if (

                            yearInput.value &&

                            (

                                !Number.isInteger(

                                    birthYear

                                ) ||

                                birthYear < 1900 ||

                                birthYear > currentYear

                            )

                        ) {

                            alert(

                                'Ange ett giltigt ' +

                                'födelseår.'

                            );

                            return;

                        }

                        const monthNumber =

                            Number(monthSelect.value);

                        const dayNumber =

                            Number(daySelect.value);

                        const referenceYear =

                            birthYear || 2000;

                        const d = new Date(

                            referenceYear,

                            monthNumber,

                            dayNumber

                        );

                        if (

                            d.getMonth() !==

                            monthNumber

                        ) {

                            alert(

                                'Datumet finns inte ' +

                                'under det valda året.'

                            );

                            return;

                        }

                        Object.assign(

                            draft,

                            preset('day', date(d))

                        );

                        draft.birthYear =

                            birthYear || '';

                        draft.time = '';

                        draft.habit = false;

                        draft.repeat = false;

                        draft.completed = false;

                        if (returnTo) {

                            returnTo();

                        } else {

                            readyStep();

                        }

                    },

                    'primary-button'

                )

            );

        },

        returnTo || categoryStep

    );

}


/* 78. INSTÄLLNINGAR FÖR VANOR */

function habitSettings(returnTo = null) {

    draft.habit = true;

    draft.repeat = false;

    const next = returnTo || readyStep;

    modal(

        'Hur ofta vill du göra detta?',

        () => {

            options([

                [

                    'Varje dag',

                    () => {

                        draft.goal = {
                            type: 'daily',
                            count: 1
                        };

                        habitPlanning(next);

                    }

                ],

                [

                    'Ett antal gånger per vecka',

                    () => habitAmount(
                        'weekly',
                        next
                    )

                ],

                [

                    'Ett antal gånger per månad',

                    () => habitAmount(
                        'monthly',
                        next
                    )

                ],

                [

                    'Specifika veckodagar',

                    () => habitWeekdays(next)

                ],

                [

                    'Inget specifikt mål',

                    () => {

                        draft.goal = {
                            type: 'none'
                        };

                        draft.showInPlanning = false;

                        next();

                    }

                ]

            ]);

        },

        returnTo || afterCategory

    );

}


/* 79. ANTAL GÅNGER */

function habitAmount(type, next) {

    const weekly = type === 'weekly';

    const max = weekly ? 7 : 31;

    let count = Math.min(

        max,

        Math.max(

            1,

            Number(draft.goal?.count) || 3

        )

    );

    modal(

        weekly

            ? 'Hur många gånger per vecka?'

            : 'Hur många gånger per månad?',

        () => {

            const root = $('popupContent');

            const controls = el('div');

            controls.style.display = 'flex';

            controls.style.alignItems = 'center';

            controls.style.justifyContent =
                'space-between';

            controls.style.padding = '20px';

            const value = el(

                'span',

                '',

                String(count)

            );

            value.style.fontSize = '36px';

            value.style.fontWeight = '600';

            const minus = btn(

                '−',

                () => {

                    count = Math.max(
                        1,
                        count - 1
                    );

                    value.textContent = count;

                },

                'secondary-button'

            );

            const plus = btn(

                '+',

                () => {

                    count = Math.min(
                        max,
                        count + 1
                    );

                    value.textContent = count;

                },

                'secondary-button'

            );

            controls.append(

                minus,

                value,

                plus

            );

            root.append(controls);

            $('popupFooter').append(

                btn(

                    'Fortsätt',

                    () => {

                        draft.goal = {

                            type,

                            count

                        };

                        habitPlanning(next);

                    },

                    'primary-button'

                )

            );

        },

        () => habitSettings(next)

    );

}


/* 80. VÄLJ VECKODAGAR */

function habitWeekdays(next) {

    const days = new Set(

        draft.goal?.days || []

    );

    modal(

        'Vilka dagar?',

        () => {

            const grid = el('div');

            grid.style.display = 'grid';

            grid.style.gridTemplateColumns =
                'repeat(7, 1fr)';

            grid.style.gap = '4px';

            const labels = [

                'M', 'T', 'O', 'T',

                'F', 'L', 'S'

            ];

            const values = [

                1, 2, 3, 4, 5, 6, 0

            ];

            labels.forEach((label, i) => {

                const day = values[i];

                const b = btn(

                    label,

                    () => {

                        if (days.has(day)) {

                            days.delete(day);

                        } else {

                            days.add(day);

                        }

                        update();

                    }

                );

                b.style.aspectRatio = '1';

                b.style.borderRadius = '8px';

                function update() {

                    const active = days.has(day);

                    b.style.background = active

                        ? 'var(--brown)'

                        : 'var(--light)';

                    b.style.color = active

                        ? 'var(--white)'

                        : 'var(--dark)';

                    b.setAttribute(

                        'aria-pressed',

                        String(active)

                    );

                }

                update();

                grid.append(b);

            });

            $('popupContent').append(grid);

            $('popupFooter').append(

                btn(

                    'Fortsätt',

                    () => {

                        if (!days.size) {

                            alert(
                                'Välj minst en dag.'
                            );

                            return;

                        }

                        draft.goal = {

                            type: 'weekdays',

                            days: [...days]

                        };

                        habitPlanning(next);

                    },

                    'primary-button'

                )

            );

        },

        () => habitSettings(next)

    );

}


/* 81. VISA VANAN I PLANERINGEN */

function habitPlanning(next) {

    modal(

        'Visa även i planeringen?',

        () => {

            options([

                [

                    'Ja',

                    () => {

                        draft.showInPlanning = true;

                        next();

                    },

                    'calendar-days'

                ],

                [

                    'Nej, endast habit tracker',

                    () => {

                        draft.showInPlanning = false;

                        next();

                    },

                    'chart-no-axes-column'

                ]

            ]);

        },

        () => habitSettings(next)

    );

}


/* 90. SPARA UPPGIFT */

function finish() {

    if (!draft) return;

    if (!draft.text?.trim()) {

        alert('Ange ett namn.');

        return;

    }

    draft.text = draft.text.trim();


    /* Kontrollera födelsedagar */

    if (birthday(draft)) {

        if (!draft.startDate) {

            birthdayStep();

            return;

        }

        draft.dateType = 'day';

        draft.endDate = draft.startDate;

        draft.completed = false;

        draft.habit = false;

        draft.repeat = false;

        draft.time = '';

        draft.rolloverCount = 0;

    }


    /* Aktiviteter måste ha datum */

    if (

        draft.category === 'Aktiviteter' &&

        (

            draft.dateType !== 'day' ||

            !draft.startDate

        )

    ) {

        dateStep(details);

        return;

    }


    /* Klockslag endast på specifika dagar */

    if (draft.dateType !== 'day') {

        draft.time = '';

    }


    /* Kontrollera kategori */

    if (

        draft.category &&

        !list(draft.category)

    ) {

        draft.category = '';

        draft.group = '';

    }

    if (

        !list(draft.category)?.groups.includes(

            draft.group

        )

    ) {

        draft.group = '';

    }


    /* Förbered historik */

    draft.logs = draft.logs || {};

    draft.createdAt =

        draft.createdAt || today();

    if (draft.repeat) {

        draft.repeatStart =

            draft.repeatStart ||

            draft.startDate ||

            today();

    }


    /* Vanor och rutiner är separata */

    if (draft.habit) {

        draft.repeat = false;

    }


    /* Kopiera uppgiften före stängning */

    const item = JSON.parse(

        JSON.stringify(draft)

    );
    const originatingDraft386 = item.fromDraft386 === true;
    delete item.fromDraft386;
    if(originatingDraft386 && !drafts386().some(t=>t.id===item.id&&!t.completed)) {
        closeModal();render();return;
    }

    const wasEditing = !!editingId;

    const id = editingId;

    closeModal();

    editingId = null;


    /* Spara ny eller befintlig uppgift */

    change(() => {

        const index = tasks().findIndex(

            t => t.id === id

        );

        if (wasEditing && index >= 0) {

            data.tasks[index] = item;

        } else {

            data.tasks.push(item);

        }
        if(originatingDraft386) {
            data.drafts386=drafts386().filter(t=>t.id!==item.id);
        }

    },

    wasEditing

        ? 'Ändringar sparade'

        : 'Uppgift tillagd'

    );

}


/* 91. BEKRÄFTA RADERING */

function deleteTaskStep() {

    if (!editingId || !draft) return;

    const id = editingId;

    modal(

        'Ta bort uppgiften?',

        () => {

            $('popupContent').append(

                el(

                    'p',

                    'popup-subtitle',

                    'Vill du ta bort "' +

                    draft.text +

                    '"?'

                )

            );

            if (draft.habit || draft.repeat) {

                $('popupContent').append(

                    el(

                        'p',

                        'popup-subtitle',

                        'Även uppgiftens sparade ' +

                        'historik tas bort.'

                    )

                );

            }

            $('popupFooter').append(

                btn(

                    'Ta bort',

                    () => {

                        closeModal();

                        editingId = null;

                        change(() => {

                            data.tasks = tasks().filter(

                                t => t.id !== id

                            );

                        }, 'Uppgift borttagen');

                    },

                    'primary-button danger-button'

                ),

                btn(

                    'Avbryt',

                    details,

                    'secondary-button'

                )

            );

        },

        details

    );

}


/* 92. MARKERADE UPPGIFTER */

let bulkSelected = new Set();

let bulkItems = [];

let bulkMode = 'edit';

let bulkPeriod = null;


/* 93. UPPGIFTER PÅ AKTUELL SIDA */

function scoped() {

    if (page === 'planning') {

        if (view === 'day') {

            return planningItems(today(), today()).filter(

                t => matches(t, today())

            );

        }

        if (view === 'week') {

            const [a, b] = week(anchor);

            return planningItems(a, b).filter(t =>

                !t.startDate ||

                (

                    t.dateType !== 'month' &&

                    overlap(t, a, b)

                ) ||

                (

                    birthday(t) &&

                    dateArray(a, b).some(

                        s => matches(t, s)

                    )

                )

            );

        }

        if (view === 'month') {

            const [a, b] = month(anchor);

            return planningItems(a, b).filter(t =>

                !t.startDate ||

                overlap(t, a, b) ||

                (

                    birthday(t) &&

                    dateArray(a, b).some(

                        s => matches(t, s)

                    )

                )

            );

        }

    }

    if (page === 'lists') {

        return listTasks().filter(t =>

            !filter || t.group === filter

        );

    }

    if (page === 'habits') {

        return habitTasks().filter(t =>

            !habitFilter ||

            t.category === habitFilter

        );

    }

    if (page === 'routines') {

        return routineTasks().filter(t =>

            !routineFilter ||

            t.category === routineFilter

        );

    }

    return [];

}


/* 94. ÖPPNA MASSREDIGERING */

function bulk(complete = false) {

    bulkMode = complete

        ? 'complete'

        : 'edit';

    bulkSelected = new Set();

    bulkPeriod = null;

    let items = scoped();


    /* Vanor och rutiner har egen historik */

    if (complete && page === 'habits') {

        bulkHabitDate(items);

        return;

    }

    if (complete && page === 'routines') {

        bulkRoutineSelection(items);

        return;

    }


    /* Vanliga uppgifter */

    if (complete) {

        items = items.filter(t =>

            !t.completed &&

            !birthday(t) &&

            !t.habit &&

            !t.repeat && (!t.occurrence || t.startDate <= today())

        );

    } else {

        items = items.filter(visible).map(t => t.occurrence ? tasks().find(x => x.id === t.sourceId) : t);
        items = [...new Map(items.map(t => [t.id, t])).values()];

    }

    bulkItems = items.map(t => ({

        id: t.id,

        taskId: t.sourceId || t.id,
        occurrence: t.occurrence ? t : null,

        text: t.text,

        meta: [

            list(t.category)?.name,

            t.group,

            label(t)

        ].filter(Boolean).join(' · ')

    }));

    renderBulk();

}


/* 95. VISA MARKERBARA UPPGIFTER */

function renderBulk() {

    modal(

        bulkMode === 'complete'

            ? 'Bocka av uppgifter'

            : 'Redigera uppgifter',

        () => {

            const root = $('popupContent');

            const controls = el(

                'div',

                'bulk-controls'

            );

            controls.style.display = 'flex';

            controls.style.justifyContent =
                'space-between';

            controls.append(

                btn(

                    'Markera alla',

                    () => {

                        bulkSelected = new Set(

                            bulkItems.map(t => t.id)

                        );

                        renderBulk();

                    },

                    'text-button'

                ),

                btn(

                    'Avmarkera alla',

                    () => {

                        bulkSelected.clear();

                        renderBulk();

                    },

                    'text-button'

                )

            );

            root.append(controls);


            /* Uppgiftslistan */

            const rows = el(

                'div',

                'bulk-list'

            );

            const count = el(

                'div',

                'bulk-count'

            );

            const actions = el(

                'div',

                'bulk-actions'

            );

            function updateCount() {

                count.textContent =

                    bulkSelected.size +

                    ' uppgifter markerade';

                for (const b of
                    actions.querySelectorAll('button')) {

                    b.disabled =

                        bulkSelected.size === 0;

                }

                const completeButton =

                    actions.querySelector(

                        '[data-bulk-complete]'

                    );

                if (completeButton) {

                    completeButton.textContent =

                        'Bocka av ' +

                        bulkSelected.size +

                        ' uppgifter';

                }

            }

            for (const item of bulkItems) {

                const r = btn(

                    '',

                    () => {

                        if (bulkSelected.has(item.id)) {

                            bulkSelected.delete(item.id);

                        } else {

                            bulkSelected.add(item.id);

                        }

                        updateRow();

                        updateCount();

                    },

                    'bulk-row'

                );

                const square = el(

                    'span',

                    'bulk-checkbox'

                );

                const content = el(

                    'div',

                    'task-content'

                );

                content.append(

                    el(

                        'span',

                        'task-text',

                        item.text

                    )

                );

                if (item.meta) {

                    content.append(

                        el(

                            'span',

                            'task-category',

                            item.meta

                        )

                    );

                }

                r.append(square, content);

                function updateRow() {

                    const active =

                        bulkSelected.has(item.id);

                    r.classList.toggle(

                        'selected',

                        active

                    );

                    r.style.background = active

                        ? 'var(--taupe)'

                        : 'var(--light)';

                    square.replaceChildren(

                        icon(

                            active

                                ? 'square-check'

                                : 'square'

                        )

                    );

                    r.setAttribute(

                        'aria-pressed',

                        String(active)

                    );

                    icons();

                }

                updateRow();

                rows.append(r);

            }

            if (!bulkItems.length) {

                rows.append(

                    el(

                        'div',

                        'empty-state',

                        'Inga uppgifter att visa'

                    )

                );

            }

            root.append(rows);


            /* Antal markerade */

            $('popupFooter').append(count);


            /* Avbockning */

            if (bulkMode === 'complete') {

                const b = btn(

                    '',

                    bulkComplete,

                    'primary-button'

                );

                b.dataset.bulkComplete = 'true';

                actions.append(b);

            } else {


                /* Redigeringsalternativ */

                actions.style.display = 'grid';

                actions.style.gridTemplateColumns =
                    'repeat(3, 1fr)';

                actions.style.gap = '6px';

                for (const [text, symbol, action] of [

                    [

                        'Datum',

                        'calendar-days',

                        bulkDate

                    ],

                    [

                        'Kategori',

                        'layers',

                        bulkCategory

                    ],

                    [

                        'Ta bort',

                        'trash-2',

                        bulkDelete

                    ]

                ]) {

                    const b = btn(

                        '',

                        action,

                        'secondary-button'

                    );

                    b.style.display = 'flex';

                    b.style.flexDirection =
                        'column';

                    b.style.alignItems = 'center';

                    b.style.gap = '5px';

                    b.append(

                        icon(symbol),

                        el('span', '', text)

                    );

                    if (text === 'Ta bort') {

                        b.style.color =
                            'var(--danger)';

                    }

                    actions.append(b);

                }

            }

            $('popupFooter').append(actions);

            updateCount();

        }

    );

}


/* 96. HÄMTA MARKERADE UPPGIFTER */

function selectedBulkTasks() {

    const ids = new Set(

        bulkItems

            .filter(t => bulkSelected.has(t.id))

            .map(t => t.taskId)

    );

    return tasks().filter(

        t => ids.has(t.id)

    );

}


/* 97. ÄNDRA DATUM PÅ FLERA UPPGIFTER */

function bulkDate() {

    const selected = selectedBulkTasks();

    if (selected.some(t =>

        birthday(t) || t.habit || t.repeat

    )) {

        modal(

            'Ändra datum',

            () => {

                $('popupContent').append(

                    el(

                        'p',

                        'popup-subtitle',

                        'Födelsedagar, vanor och ' +

                        'återkommande rutiner behöver ' +

                        'redigeras separat.'

                    )

                );

            },

            renderBulk

        );

        return;

    }

    modal(

        'Ändra datum',

        () => {

            const entries = [

                [

                    'Idag',

                    () => applyBulkDate(

                        preset('day', today())

                    )

                ],

                [

                    'Imorgon',

                    () => applyBulkDate(

                        preset(

                            'day',

                            add(today(), 1)

                        )

                    )

                ],

                [

                    'Specifikt datum',

                    () => calendarStep(

                        'Välj datum',

                        s => applyBulkDate(

                            preset('day', s)

                        ),

                        bulkDate

                    )

                ]

            ];

            const hasActivity = selected.some(

                t => t.category === 'Aktiviteter'

            );

            if (!hasActivity) {

                entries.push(

                    [

                        'Denna veckan',

                        () => applyBulkDate(

                            preset(

                                'week',

                                ...week(today())

                            )

                        )

                    ],

                    [

                        'Denna månaden',

                        () => applyBulkDate(

                            preset(

                                'month',

                                ...month(today())

                            )

                        )

                    ],

                    [

                        'Eget datumintervall',

                        bulkRange

                    ],

                    [

                        'Utan datum',

                        () => applyBulkDate(

                            preset('none')

                        )

                    ]

                );

            }

            options(entries);

        },

        renderBulk

    );

}


/* 98. DATUMINTERVALL FÖR FLERA */

function bulkRange() {

    calendarStep(

        'Välj startdatum',

        start => {

            calendarStep(

                'Välj slutdatum',

                end => applyBulkDate(

                    preset('range', start, end)

                ),

                bulkRange,

                start,

                start

            );

        },

        bulkDate

    );

}


/* 99. BEHÅLL ELLER TA BORT KLOCKSLAG */

function applyBulkDate(p) {

    const selected = selectedBulkTasks();

    const hasTime = selected.some(

        t => t.time

    );

    if (hasTime && p.dateType === 'day') {

        modal(

            'Behålla klockslagen?',

            () => {

                options([

                    [

                        'Behåll befintliga klockslag',

                        () => commitBulkDate(p, true)

                    ],

                    [

                        'Ta bort klockslagen',

                        () => commitBulkDate(p, false)

                    ]

                ]);

            },

            bulkDate

        );

    } else {

        commitBulkDate(p, false);

    }

}


/* 100. SPARA NYA DATUM */

function commitBulkDate(p, keepTime) {

    const selected = selectedBulkTasks();

    const count = selected.length;

    closeModal();

    change(() => {

        for (const t of selected) {

            Object.assign(t, p);

            if (

                !keepTime ||

                p.dateType !== 'day'

            ) {

                t.time = '';

            }

        }

    }, count + ' uppgifter flyttade');

    bulkSelected.clear();

}


/* 101. ÄNDRA KATEGORI */

function bulkCategory() {

    const selected = selectedBulkTasks();

    if (selected.some(birthday)) {

        modal(

            'Ändra kategori',

            () => {

                $('popupContent').append(

                    el(

                        'p',

                        'popup-subtitle',

                        'Födelsedagar behöver ' +

                        'redigeras separat.'

                    )

                );

            },

            renderBulk

        );

        return;

    }

    modal(

        'Välj ny kategori',

        () => {

            const entries = data.lists

                .filter(l =>

                    l.id !== 'Födelsedagar' &&

                    (

                        l.id !== 'Aktiviteter' ||

                        selected.every(t =>

                            t.dateType === 'day' &&

                            t.startDate &&

                            !t.habit

                        )

                    )

                )

                .map(l => [

                    l.name,

                    () => bulkGroup(l.id),

                    null,

                    l.color

                ]);

            options(entries);

            $('popupFooter').append(

                btn(

                    'Ingen kategori',

                    () => commitBulkCategory('', ''),

                    'secondary-button'

                )

            );

        },

        renderBulk

    );

}


/* 102. VÄLJ NY UNDERKATEGORI */

function bulkGroup(category) {

    const l = list(category);

    const groups =

        l?.enableGroups === false

            ? []

            : (l?.groups || []).filter(g=>l?.id!=='Inköp'||g!=='Matvaror');

    if (!groups.length) {

        commitBulkCategory(category, '');

        return;

    }

    modal(

        'Välj underkategori',

        () => {

            options(

                groups.map(group => [

                    group,

                    () => commitBulkCategory(

                        category,

                        group

                    )

                ])

            );

            $('popupFooter').append(

                btn(

                    'Ingen underkategori',

                    () => commitBulkCategory(

                        category,

                        ''

                    ),

                    'secondary-button'

                )

            );

        },

        bulkCategory

    );

}


/* 103. SPARA NY KATEGORI */

function commitBulkCategory(category, group) {

    const selected = selectedBulkTasks();

    const count = selected.length;

    closeModal();

    change(() => {

        for (const t of selected) {

            t.category = category;

            t.group = group;

        }

    }, count + ' uppgifter uppdaterade');

    bulkSelected.clear();

}


/* 104. BOCKA AV FLERA VANOR */

function bulkHabitDate(items) {

    const [a, b] = periodDates(

        habitPeriod,

        trackerAnchor

    );

    const initial =

        today() >= a && today() <= b

            ? today()

            : a;

    calendarStep(

        'Vilken dag vill du registrera?',

        s => {

            if (s > today() || s < a || s > b) {

                alert(

                    'Välj en dag som har inträffat ' +

                    'inom den aktuella perioden.'

                );

                bulkHabitDate(items);

                return;

            }

            bulkItems = items

                .filter(t => !isLogged(t, s))

                .map(t => ({

                    id: t.id,

                    taskId: t.id,

                    logKey: s,

                    text: t.text,

                    meta: short(s)

                }));

            renderBulk();

        },

        null,

        initial,

        a

    );

}


/* 105. BOCKA AV FLERA RUTINER */

function bulkRoutineSelection(items) {

    const [a, b] = periodDates(

        routinePeriod,

        trackerAnchor

    );

    bulkItems = [];

    for (const t of items) {

        const periods = routinePeriods(

            t,

            a,

            b

        );

        for (const p of periods) {

            const start =

                t.repeatStart ||

                t.createdAt ||

                '';

            if (

                p.start > today() ||

                (start && p.end < start) ||

                isLogged(t, p.key)

            ) {

                continue;

            }

            bulkItems.push({

                id: t.id + ':' + p.key,

                taskId: t.id,

                logKey: p.key,

                text: t.text,

                meta: short(p.start) +

                    ' – ' +

                    short(p.end)

            });

        }

    }

    renderBulk();

}


/* 106. SPARA AVBOCKNINGAR */

function bulkComplete() {

    const selected = bulkItems.filter(

        t => bulkSelected.has(t.id)

    );

    if (!selected.length) return;

    closeModal();

    change(() => {

        for (const item of selected) {

            const t = tasks().find(

                task => task.id === item.taskId

            );

            if (!t || birthday(t)) continue;

            if (item.occurrence) {
                applyOccurrence(t, item.occurrence, false);
            } else if (item.logKey) {

                t.logs = t.logs || {};

                t.logs[item.logKey] = true;

            } else {

                t.completed = true;

            }

        }

    }, selected.length + ' uppgifter avklarade');

    bulkSelected.clear();

}


/* 107. RADERA FLERA UPPGIFTER */

function bulkDelete() {

    const selected = selectedBulkTasks();

    const count = selected.length;

    if (!count) return;

    modal(

        'Ta bort ' + count + ' uppgifter?',

        () => {

            $('popupContent').append(

                el(

                    'p',

                    'popup-subtitle',

                    'Vill du ta bort alla ' +

                    'markerade uppgifter?'

                )

            );

            if (selected.some(t =>

                t.habit || t.repeat

            )) {

                $('popupContent').append(

                    el(

                        'p',

                        'popup-subtitle',

                        'För vanor och rutiner tas ' +

                        'även registrerad historik bort.'

                    )

                );

            }

            $('popupFooter').append(

                btn(

                    'Ta bort ' + count + ' uppgifter',

                    () => {

                        const ids = new Set(

                            selected.map(t => t.id)

                        );

                        closeModal();

                        change(() => {

                            data.tasks = tasks().filter(

                                t => !ids.has(t.id)

                            );

                        }, count + ' uppgifter borttagna');

                        bulkSelected.clear();

                    },

                    'primary-button danger-button'

                ),

                btn(

                    'Avbryt',

                    renderBulk,

                    'secondary-button'

                )

            );

        },

        renderBulk

    );

}


/* 108. BYT HUVUDSIDA */

function navigateTo(p) {

    if(p==='dashboard'){dashboardDate=today();dashboardMonth=today();}
    page = p;

    listId = null;

    filter = '';

    showDone = false;

    trackerAnchor = today();

    anchor = today();

    selected = today();

    render();

    window.scrollTo(0, 0);

}


/* 109. NEDRE NAVIGATION */

for (const p of [

    'planning',

    'lists',

    'habits',

    'routines'

]) {

    $(p + 'Nav').onclick = () => {

        navigateTo(p);

    };

}


/* 110. PLANERINGENS FLIKAR */

for (const v of [

    'day',

    'week',

    'month'

]) {

    $(v + 'Tab').onclick = () => {

        view = v;

        anchor = today();

        selected = today();

        showDone = false;

        render();

    };

}


/* 111. TILLBAKA FRÅN EN LISTA */

$('pageBackButton').onclick = () => {

    listId = null;

    filter = '';

    showDone = false;

    render();

    window.scrollTo(0, 0);

};


/* 112. ALLA UPPGIFTER */

$('allTasksButton').onclick = () => {

    listId = ALL_LIST;

    filter = '';

    render();

    window.scrollTo(0, 0);

};


/* 113. VISA AVKLARADE UPPGIFTER */

$('showCompletedButton').onclick = () => {
    if(page==='planning'||page==='lists'){
        const key=page==='planning'?planningCompletionKey387():'showCompletedLists387';
        prefs()[key]=!completedPreference387();
        save();
    }else showDone=!showDone;
    render();
};


/* 114. BYT TRACKERPERIOD */

for (const type of [

    'habit',

    'routine'

]) {

    document.querySelectorAll(

        `[data-${type}-period]`

    ).forEach(b => {

        b.onclick = () => {

            if (type === 'habit') {

                habitPeriod =

                    b.dataset.habitPeriod;

            } else {

                routinePeriod =

                    b.dataset.routinePeriod;

            }

            document.querySelectorAll(

                `[data-${type}-period]`

            ).forEach(x => {

                x.classList.toggle(

                    'active',

                    x === b

                );

            });

            render();

        };

    });

}


/* 115. SNABBKNAPPAR */

$('addToday').onclick = () => {

    create(

        preset('day', today())

    );

};


$('addTomorrow').onclick = () => {

    create(

        preset('day', add(today(), 1))

    );

};


/* 116. MASSREDIGERING */

$('bulkEditButton').onclick = () => {

    bulk(false);

};


/* 117. BOCKA AV FLERA */

$('bulkCompleteButton').onclick = () => {

    bulk(true);

};


/* 118. STÄNG POPUP */

$('popupClose').onclick = () => {

    closeModal();

};


/* 119. TILLBAKA I POPUP */

$('popupBack').onclick = () => {

    if (back) {

        back();

    }

};


/* 120. TRYCK UTANFÖR POPUP */

$('popupOverlay').onclick = e => {

    if (e.target === $('popupOverlay')) {

        closeModal();

    }

};


/* 121. STÄNG MED ESCAPE */

document.addEventListener(

    'keydown',

    e => {

        if (

            e.key === 'Escape' &&

            !$('popupOverlay').hidden

        ) {

            closeModal();

        }

    }

);


/* 122. PLUSKNAPPENS MENY */

function addMenu() {

    modal(

        'Lägg till uppgift',

        () => {

            options([

                [

                    'Ny uppgift',

                    () => create(context()),

                    'plus'

                ],

                [

                    'Fullständig registrering',

                    () => create({}),

                    'sliders-horizontal'

                ]

            ]);

        }

    );

}


/* 123. KORT OCH LÅNGT TRYCK */

const globalPlus = $('globalAddButton');

let plusTimer = null;

let plusLongPress = false;

let plusStartX = 0;

let plusStartY = 0;


globalPlus.style.touchAction = 'manipulation';

globalPlus.style.userSelect = 'none';

globalPlus.style.webkitTouchCallout = 'none';


globalPlus.addEventListener(

    'pointerdown',

    e => {

        if (e.button !== 0) return;

        plusLongPress = false;

        plusStartX = e.clientX;

        plusStartY = e.clientY;

        clearTimeout(plusTimer);

        plusTimer = setTimeout(() => {

            plusLongPress = true;

            addMenu();

        }, 500);

    }

);


globalPlus.addEventListener(

    'pointermove',

    e => {

        if (

            Math.abs(

                e.clientX - plusStartX

            ) > 10 ||

            Math.abs(

                e.clientY - plusStartY

            ) > 10

        ) {

            clearTimeout(plusTimer);

        }

    }

);


for (const event of [

    'pointerup',

    'pointercancel',

    'pointerleave'

]) {

    globalPlus.addEventListener(

        event,

        () => clearTimeout(plusTimer)

    );

}


globalPlus.addEventListener(

    'contextmenu',

    e => e.preventDefault()

);


globalPlus.onclick = () => {

    if (plusLongPress) {

        plusLongPress = false;

        return;

    }

    create({});

};


/* 124. KONTROLLERA NY DAG */

let lastCheckedDay = today();

function checkDay() {

    const currentDay = today();

    if (currentDay === lastCheckedDay) {

        return;

    }

    if (!$('popupOverlay').hidden) {

        return;

    }

    const previousDay = lastCheckedDay;

    lastCheckedDay = currentDay;


    /* Uppdatera aktuella datum */

    if (anchor === previousDay) {

        anchor = currentDay;

    }

    selected = currentDay;
    if (view==='month') anchor=currentDay;
    dashboardDate=currentDay;dashboardMonth=currentDay;

    if (trackerAnchor === previousDay) {

        trackerAnchor = currentDay;

    }


    /* Flytta försenade uppgifter */

    rollover();

    render();

}


/* 125. AUTOMATISK DATUMKONTROLL */

setInterval(checkDay, 60000);


window.addEventListener(

    'focus',

    checkDay

);


document.addEventListener(

    'visibilitychange',

    () => {

        if (!document.hidden) {

            checkDay();

        }

    }

);


/* 126. STARTA APPEN */

function startApp() {

    page = 'planning';

    view = 'day';

    anchor = today();

    selected = today();

    trackerAnchor = today();

    showDone = false;

    listId = null;

    filter = '';


    /* Stäng eventuella popupfönster */

    closeModal();


    /* Kontrollera försenade uppgifter */

    rollover();


    /* Spara överförda uppgifter */

    save();


    /* Visa appen */

    render();

    icons();

}


/* 127. KÖR APPEN */

/* 128. UPPDATERA APPENS INNEHÅLL */

function render() {

    for (const p of [

        'planning',

        'lists',

        'habits',

        'routines'

    ]) {

        $(p + 'View').hidden = p !== page;

        $(p + 'Nav').classList.toggle(

            'active',

            p === page

        );

    }

    $('appTitle').textContent =

        page === 'planning'

            ? 'Min planering'

            : page === 'lists'

                ? listId === null

                    ? 'Listor'

                    : listId === ALL_LIST

                        ? 'Alla uppgifter'

                        : list(listId)?.name || 'Övrigt'

                : page === 'habits'

                    ? 'Vanor'

                    : 'Rutiner';


    $('pageBackButton').hidden =

        page !== 'lists' || listId === null;


    $('showCompletedButton').hidden =

        ['habits', 'routines'].includes(page);


    $('showCompletedButton').textContent =

        completedPreference387()

            ? 'Dölj avklarade uppgifter'

            : 'Visa avklarade uppgifter';


    if (page === 'planning') {

        renderPlanning();

    }

    if (page === 'lists') {

        renderLists();

    }

    if (page === 'habits') {

    renderHabits();

}

if (page === 'routines') {

    renderRoutines();

}

    icons();

}


/* 129. KLOCKSLAGSVÄLJARE */

function timeStep(returnTo = null) {

    const next = returnTo || readyStep;

    if (draft.dateType !== 'day') {
        draft.time = '';
        next();
        return;
    }

    const now = new Date();

    now.setMinutes(
        Math.round(now.getMinutes() / 15) * 15,
        0,
        0
    );

    const initial = draft.time || (
        String(now.getHours()).padStart(2, '0') +
        ':' +
        String(now.getMinutes()).padStart(2, '0')
    );

    const [h, m] = initial.split(':').map(Number);

    modal(

        'Vilket klockslag?',

        () => {

            const root = $('popupContent');

            root.append(
                el('p', 'popup-subtitle', 'Valfritt')
            );

            const picker = el('div', 'time-picker');

            Object.assign(picker.style, {
                display: 'flex',
                alignItems: 'center',
                position: 'relative',
                background: 'var(--light)',
                borderRadius: '12px',
                padding: '0 20px'
            });

            const selection = el('div');

            Object.assign(selection.style, {
                position: 'absolute',
                top: '80px',
                left: '10px',
                right: '10px',
                height: '40px',
                borderRadius: '8px',
                background: 'var(--taupe)',
                opacity: '0.5',
                pointerEvents: 'none'
            });

            picker.append(selection);

            function makeWheel(max, initialValue) {

                const wheel = el('div');

                Object.assign(wheel.style, {
                    height: '200px',
                    overflowY: 'auto',
                    scrollSnapType: 'y mandatory',
                    scrollbarWidth: 'none',
                    overscrollBehavior: 'contain',
                    position: 'relative',
                    flex: '1',
                    touchAction: 'pan-y'
                });

                const top = el('div');
                top.style.height = '80px';
                wheel.append(top);

                const items = [];

                for (let i = 0; i <= max; i++) {

                    const item = btn(
                        String(i).padStart(2, '0'),
                        () => wheel.scrollTo({
                            top: i * 40,
                            behavior: 'smooth'
                        })
                    );

                    Object.assign(item.style, {
                        height: '40px',
                        minHeight: '40px',
                        width: '100%',
                        display: 'block',
                        scrollSnapAlign: 'center',
                        fontSize: '24px',
                        padding: '0',
                        background: 'transparent'
                    });

                    items.push(item);
                    wheel.append(item);

                }

                const bottom = el('div');
                bottom.style.height = '80px';
                wheel.append(bottom);

                function value() {

                    return Math.max(
                        0,
                        Math.min(
                            max,
                            Math.round(wheel.scrollTop / 40)
                        )
                    );

                }

                function update() {

                    items.forEach((item, i) => {

                        const active = i === value();

                        item.style.color = active
                            ? 'var(--dark)'
                            : 'var(--muted)';

                        item.style.fontWeight = active
                            ? '600'
                            : '400';

                        item.style.opacity = active
                            ? '1'
                            : '0.5';

                    });

                }

                wheel.addEventListener(
                    'scroll',
                    update,
                    { passive: true }
                );

                requestAnimationFrame(() => {

                    wheel.scrollTop = initialValue * 40;
                    update();

                });

                return {
                    element: wheel,
                    value: () =>
                        String(value()).padStart(2, '0')
                };

            }

            const hours = makeWheel(23, h);
            const minutes = makeWheel(59, m);

            const colon = el('span', '', ':');

            colon.style.fontSize = '24px';
            colon.style.zIndex = '1';

            picker.append(
                hours.element,
                colon,
                minutes.element
            );

            root.append(picker);

            $('popupFooter').append(

                btn(
                    'Fortsätt',
                    () => {

                        draft.time =
                            hours.value() +
                            ':' +
                            minutes.value();

                        next();

                    },
                    'primary-button'
                ),

                btn(
                    'Hoppa över klockslag',
                    () => {

                        draft.time = '';
                        next();

                    },
                    'secondary-button'
                )

            );

        },

        returnTo || (() => dateStep())

    );

}


/* 130. UPPREPNINGSFREKVENS */

function repeatStep(returnTo = null) {

    const next = returnTo || readyStep;

    modal(
        'Hur ofta ska uppgiften upprepas?',
        () => {

            options(
                frequencies.map(([type, text]) => [
                    text,
                    () => {

                        draft.repeat = type;
                        draft.habit = false;

                        draft.repeatStart =
                            draft.repeatStart ||
                            draft.startDate ||
                            today();

                        routineDateStep(next);

                    },
                    'repeat'
                ])
            );

            $('popupFooter').append(
                btn(
                    'Ingen upprepning',
                    () => {
                        draft.repeat = false;
                        next();
                    },
                    'secondary-button'
                )
            );

        },
        returnTo || afterCategory
    );

}


/* 131. DATUM FÖR RUTIN */

function routineDateStep(next) {

    modal(
        'När ska rutinen göras?',
        () => {

            options([

                [
                    'När som helst under perioden',
                    () => {

                        draft.repeatMode = 'flexible';

                        Object.assign(
                            draft,
                            preset('none')
                        );

                        draft.time = '';
                        next();

                    },
                    'calendar-range'
                ],

                [
                    'På ett specifikt datum',
                    () => {

                        calendarStep(
                            'Välj första datum',
                            s => {

                                draft.repeatMode = 'fixed';
                                draft.repeatStart = s;

                                Object.assign(
                                    draft,
                                    preset('day', s)
                                );

                                timeStep(next);

                            },
                            () => routineDateStep(next),
                            draft.startDate || today()
                        );

                    },
                    'calendar-days'
                ]

            ]);

        },
        () => repeatStep(next)
    );

}


/* 132. REDIGERA UPPGIFT */

function edit(t) {

    editingId = t.id;
    registrationContext = {};

    draft = JSON.parse(
        JSON.stringify(t)
    );

    details();

}


/* 133. ÄNDRA NAMN */

function editName() {

    field(
        'Ändra uppgiftens namn',
        draft.text,
        value => {
            draft.text = value;
            details();
        },
        details
    );

}


/* 134. KOMMENTAR */

function commentStep() {

    field(
        'Kommentar',
        draft.comment || '',
        value => {
            draft.comment = value;
            details();
        },
        details,
        true,
        true
    );

}


/* 135. ÄNDRA VANOINSTÄLLNINGAR */

function editHabit() {

    modal(
        'Habit tracker',
        () => {

            options([

                [
                    'Aktivera habit tracker',
                    () => habitSettings(details),
                    'chart-no-axes-column'
                ],

                [
                    'Stäng av habit tracker',
                    () => {

                        draft.habit = false;
                        draft.showInPlanning = false;

                        details();

                    },
                    'minus'
                ]

            ]);

            $('popupContent').append(
                el(
                    'p',
                    'popup-subtitle',
                    'Tidigare historik sparas.'
                )
            );

        },
        details
    );

}


/* 136. INSTÄLLNINGSRAD */

function detailOption(
    title,
    value,
    symbol,
    action
) {

    const b = btn(
        '',
        action,
        'popup-option'
    );

    const description = el(
        'span',
        'detail-value',
        value || 'Ingen'
    );

    Object.assign(description.style, {
        fontSize: '11px',
        color: 'var(--muted)',
        marginLeft: 'auto',
        maxWidth: '45%',
        overflow: 'hidden',
        textOverflow: 'ellipsis',
        whiteSpace: 'nowrap'
    });

    b.append(
        icon(symbol),
        el('span', '', title),
        description,
        icon('chevron-right')
    );

    return b;

}


/* 137. FLER ALTERNATIV */

function details() {

    modal(

        editingId
            ? 'Redigera uppgift'
            : 'Fler alternativ',

        () => {

            const root = el(
                'div',
                'popup-options'
            );

            root.append(

                detailOption(
                    'Namn',
                    draft.text,
                    'pencil',
                    editName
                ),

                detailOption(
                    'Kategori',
                    list(draft.category)?.name ||
                        'Ingen kategori',
                    'layers',
                    () => categoryStep(() => {

                        if (birthday(draft)) {
                            birthdayStep(details);
                        } else {
                            details();
                        }

                    })
                )

            );


            /* Underkategori */

            if (list(draft.category)?.groups?.length) {

                root.append(
                    detailOption(
                        'Underkategori',
                        draft.group || 'Ingen',
                        'folder',
                        () => groupStep(details)
                    )
                );

            }


            /* Födelsedagar */

            if (birthday(draft)) {

                root.append(

                    detailOption(
                        'Födelsedatum',
                        draft.startDate
                            ? short(draft.startDate)
                            : 'Välj datum',
                        'cake',
                        () => birthdayStep(details)
                    ),

                    detailOption(
                        'Födelseår',
                        String(draft.birthYear || ''),
                        'calendar',
                        () => birthdayStep(details)
                    )

                );

            } else {


                /* Datum */

                root.append(
                    detailOption(
                        'Datum',
                        label(draft),
                        'calendar-days',
                        () => dateStep(details)
                    )
                );


                /* Klockslag */

                if (draft.dateType === 'day') {

                    root.append(
                        detailOption(
                            'Klockslag',
                            draft.time || 'Inget',
                            'clock',
                            () => timeStep(details)
                        )
                    );

                }


                /* Upprepning */

                root.append(
                    detailOption(
                        'Upprepning',
                        draft.repeat
                            ? frequencyLabel(draft)
                            : 'Ingen',
                        'repeat',
                        () => repeatStep(details)
                    )
                );


                /* Habit tracker */

                root.append(
                    detailOption(
                        'Habit tracker',
                        draft.habit ? 'På' : 'Av',
                        'chart-no-axes-column',
                        editHabit
                    )
                );

                if (draft.habit) {

                    root.append(
                        detailOption(
                            'Vanemål',
                            habitGoalLabel(draft),
                            'target',
                            () => habitSettings(details)
                        )
                    );

                }

            }


            /* Kommentar */

            root.append(
                detailOption(
                    'Kommentar',
                    draft.comment
                        ? 'Tillagd'
                        : 'Ingen',
                    'message-square',
                    commentStep
                )
            );

            if(!birthday(draft)&&!draft.habit&&!draft.repeat){root.append(detailOption('Underuppgifter',String(draft.subtasks?.length||0),'list-checks',editSubtasksEditorial),detailOption('Automatisk framflyttning',draft.noRollover?'Av':'Standard','calendar',()=>{draft.noRollover=!draft.noRollover;details();}));}
            if(editingId && canMoveToDraft386(draft,editingId)) {
                root.append(detailOption('Flytta till utkast','Utan datum','file-text',moveExistingToDraft386));
            }
            $('popupContent').append(root);


            /* Spara */

            $('popupFooter').append(
                btn(
                    editingId
                        ? 'Spara ändringar'
                        : 'Spara uppgift',
                    finish,
                    'primary-button'
                )
            );


            /* Radera */

            if (editingId) {

                $('popupFooter').append(
                    btn(
                        'Ta bort uppgift',
                        deleteTaskStep,
                        'secondary-button danger-button'
                    )
                );

            }

        },

        editingId ? null : readyStep

    );

}


/* 138. KORRIGERAD RUTINÖVERSIKT */

function routineRow(t, a, b) {

    const r = el('div', 'routine-row');

    const name = el('div', 'routine-name-area');

    name.append(

        btn(
            t.text,
            () => edit(t),
            'task-name-button routine-name'
        ),

        el(
            'div',
            'routine-frequency',
            frequencyLabel(t)
        )

    );

    const periods = routinePeriods(t, a, b);

    const squares = el(
        'div',
        'routine-periods'
    );

    const count = periods.length;

    const dense = count > 12;

    const columns = dense
        ? (count > 60 ? 31 : 14)
        : Math.max(1, count);

    squares.style.display = 'grid';

    squares.style.gridTemplateColumns =
        `repeat(${columns}, minmax(0, 1fr))`;

    squares.style.overflow = 'visible';

    squares.style.minWidth = '0';

    squares.style.gap = dense ? '2px' : '3px';

    const start =
        t.repeatStart ||
        t.createdAt ||
        t.startDate ||
        '';

    for (const p of periods) {

        const square = routineSquare(t, p);

        square.style.width = '100%';

        square.style.minWidth = '0';

        square.style.minHeight = '0';

        square.style.height =
            dense ? '12px' : '26px';

        square.style.padding = '0';

        square.style.borderRadius = '3px';

        square.style.boxSizing = 'border-box';

        square.style.fontSize = '9px';

        square.style.aspectRatio = 'auto';

        square.title =
            short(p.start) + ' – ' + short(p.end);

        /* Kompakta perioder */

        if (dense) {

            square.textContent = '';

        }

        /* Perioder innan rutinen började */

        if (
            start &&
            p.end < start &&
            !isLogged(t, p.key)
        ) {

            square.disabled = true;

            square.style.background = '#f8f7f6';

            square.style.border =
                '1px solid #e8e3df';

            square.style.opacity = '0.55';

            square.textContent = '';

            square.title += ' · Före start';

        }

        squares.append(square);

    }

    r.append(name, squares);

    return r;

}


/* 139. STATUS FÖR RUTINER */

function routinePeriodStatus(t, p) {

    const now = today();

    const start =
        t.repeatStart ||
        t.createdAt ||
        t.startDate ||
        '';

    if (isLogged(t, p.key)) {
        return 'done';
    }

    if (start && p.end < start) {
        return 'inactive';
    }

    if (p.end < now) {
        return 'overdue';
    }

    if (p.start > now) {
        return 'upcoming';
    }

    return 'current';

}


/* 140. RUTINRUTOR */

function routineSquare(t, p) {

    const status = routinePeriodStatus(t, p);

    const labels = {
        done: 'Avklarad',
        current: 'Pågående',
        overdue: 'Försenad',
        upcoming: 'Kommande',
        inactive: 'Inaktiv'
    };

    let text = p.label;

    if (status === 'done') {
        text = '✓';
    }

    if (status === 'overdue') {
        text = p.label
            ? p.label + ' !'
            : '!';
    }

    if (status === 'inactive') {
        text = '';
    }

    const b = btn(
        text,
        () => toggleLog(t, p.key),
        'routine-square ' + status
    );

    b.disabled =
        status === 'upcoming' ||
        status === 'inactive';

    b.title =
        t.text + ': ' +
        short(p.start) + ' – ' +
        short(p.end) + ' · ' +
        labels[status];

    b.setAttribute(
        'aria-label',
        b.title
    );

    b.setAttribute(
        'aria-pressed',
        String(status === 'done')
    );

    return b;

}


/* 141. FÄRGFÖRKLARING */

function renderRoutineLegend() {

    const root = $('routineLegend');

    root.replaceChildren();

    const legend = el(
        'div',
        'routine-status-legend'
    );

    const statuses = [
        ['done', 'Avklarad'],
        ['current', 'Pågående'],
        ['overdue', 'Försenad'],
        ['upcoming', 'Kommande'],
        ['inactive', 'Inaktiv']
    ];

    for (const [status, label] of statuses) {

        const item = el(
            'div',
            'routine-legend-item'
        );

        const square = el(
            'span',
            'routine-square ' + status
        );

        item.append(
            square,
            el('span', '', label)
        );

        legend.append(item);

    }

    root.append(legend);

}
/* 142. SYNKRONISERING – STEG 17 */
function habitCount(t, key) {
    return Math.max(0, Math.floor(Number(t.logs?.[key]) || 0));
}
function setHabitCount(t, key, n) {
    t.logs ||= {};
    if (n > 0) t.logs[key] = n; else delete t.logs[key];
}
function editHabitCount(t, key) {
    if (key > today()) return;
    let n = habitCount(t, key);
    if (!n) { change(() => setHabitCount(t, key, 1), 'Vana registrerad'); return; }
    modal(t.text + ' · ' + short(key), () => {
        const r = el('div', 'bulk-controls');
        Object.assign(r.style, {display:'flex', alignItems:'center', justifyContent:'space-between'});
        const value = el('strong', '', String(n));
        value.style.fontSize = '32px';
        r.append(btn('−', () => { n = Math.max(0,n-1); value.textContent=n; }, 'secondary-button'), value,
            btn('+', () => { n++; value.textContent=n; }, 'secondary-button'));
        $('popupContent').append(r);
        $('popupFooter').append(btn('Spara registreringar', () => { closeModal(); change(() => setHabitCount(t,key,n), 'Vana uppdaterad'); }, 'primary-button'));
    });
}
function planningItems(a,b) {
    const result = tasks().filter(t => !t.habit && !t.repeat);
    function occurrence(t, type, start, end, key, slot, done, logDate, kind) {
        result.push({...t, ...preset(type,start,end), id: t.id + ':' + key + ':' + slot,
            sourceId:t.id, occurrence:kind, logKey:key, logDate, completed:done,
            habit:false, repeat:false, rolloverCount:0, time:type==='day' && kind==='routine' ? t.time : ''});
    }
    for (const t of tasks()) {
        if (birthday(t)) continue;
        if (t.habit && t.showInPlanning) {
            const g=t.goal || {}; const type=g.type;
            if (!['daily','weekdays','weekly','monthly'].includes(type)) continue;
            let start=type==='weekly'?week(a)[0]:type==='monthly'?month(a)[0]:a;
            while(start<=b) {
                const end=type==='weekly'?week(start)[1]:type==='monthly'?month(start)[1]:start;
                const dates=dateArray(start,end);
                const logged=dates.flatMap(d=>Array(Math.min(10000,habitCount(t,d))).fill(d));
                const eligible=(!t.createdAt || end>=t.createdAt || logged.length) && (type!=='weekdays'||(g.days||[]).includes(parse(start).getDay()));
                if(eligible) {
                    const count=type==='weekly'||type==='monthly'?Math.max(1,Number(g.count)||1):1;
                    const remaining=logged.slice();
                    const slots=Array.from({length:count},(_,i)=>({i,scheduled:t.plannedSlots?.[start+':'+i]}));
                    for(const slot of slots) {const j=remaining.indexOf(slot.scheduled); if(j>=0){slot.logged=remaining.splice(j,1)[0];}}
                    for(const slot of slots.filter(x=>!x.logged&&!x.scheduled)) slot.logged=remaining.shift();
                    for(const slot of slots.filter(x=>!x.logged)) slot.logged=remaining.shift();
                    for(const slot of slots){
                        const scheduled=slot.scheduled>=start&&slot.scheduled<=end?slot.scheduled:null;
                        const day=slot.logged&&scheduled?slot.logged:(scheduled&&scheduled>=today()?scheduled:null);
                        occurrence(t,day?'day':type==='weekly'?'week':type==='monthly'?'month':'day',day||start,day||end,start,slot.i,!!slot.logged,slot.logged,'habit');
                        Object.assign(result[result.length-1],{periodStart:start,periodEnd:end,slot:slot.i});
                    }
                }
                start=add(end,1);
            }
        } else if(t.repeat && !t.habit) {
            const periods=new Map();
            for(const y of new Set([parse(a).getFullYear(),parse(b).getFullYear()])) {
                const lo=a>`${y}-01-01`?a:`${y}-01-01`, hi=b<`${y}-12-31`?b:`${y}-12-31`;
                for(const p of routinePeriods(t,lo,hi)) periods.set(p.key,p);
            }
            for(const p of periods.values()) {
                if(routinePeriodStatus(t,p)==='inactive') continue;
                let start=p.start,end=p.end,type=repeatType(t)==='daily'?'day':repeatType(t)==='weekly'?'week':repeatType(t)==='monthly'?'month':'range';
                if(t.repeatMode==='fixed') {
                    const base=parse(t.repeatStart||t.startDate||p.start), d=parse(p.start);
                    if(['weekly','biweekly'].includes(repeatType(t))) start=add(p.start,(base.getDay()+6)%7);
                    else if(repeatType(t)!=='daily') {
                        const size=({monthly:1,quarterly:3,'half-yearly':6,yearly:12})[repeatType(t)]||1;
                        const mo=d.getMonth()+base.getMonth()%size;
                        start=date(new Date(d.getFullYear(),mo,Math.min(base.getDate(),new Date(d.getFullYear(),mo+1,0).getDate())));
                    }
                    if(start<(t.repeatStart||'')) continue;
                    end=start;type='day';
                }
                if(start<=b && end>=a) {
                    occurrence(t,type,start,end,p.key,0,isLogged(t,p.key),null,'routine');
                    Object.assign(result[result.length-1],{periodStart:p.start,periodEnd:p.end,slot:0});
                }
            }
        }
    }
    return result;
}
function applyOccurrence(t,o,undo) {
    if(o.occurrence==='habit') {
        const key=undo?o.logDate:(today()>o.endDate?o.endDate:today());
        if(!key||key<o.startDate||key>today()) return;
        setHabitCount(t,key,habitCount(t,key)+(undo?-1:1));
    } else {
        t.logs ||= {};
        if(undo) delete t.logs[o.logKey]; else t.logs[o.logKey]=true;
    }
}
function completeRow(t) {
    if(!t.occurrence) {change(()=>{t.completed=!t.completed;},t.completed?'Uppgift återställd':'Uppgift avklarad');return;}
    const source=tasks().find(x=>x.id===t.sourceId);
    if(!source || (!t.completed && t.startDate>today())) return;
    if(t.occurrence==='habit' && !t.completed && t.endDate<today()) {
        calendarStep('Vilken dag gjorde du detta?', s=>{
            if(s<t.startDate||s>t.endDate||s>today()) {alert('Välj en dag inom perioden.');return;}
            closeModal();change(()=>setHabitCount(source,s,habitCount(source,s)+1),'Vana registrerad');
        },null,t.endDate,t.startDate);return;
    }
    change(()=>applyOccurrence(source,t,t.completed),t.completed?'Registrering återställd':'Uppgift avklarad');
}


/* 143. DRAG AND DROP – STEG 18 */
function dragItems(){
    if(page!=='planning') return tasks();
    const [a,b]=view==='day'?[today(),today()]:view==='week'?week(anchor):month(anchor);
    return planningItems(a,b);
}
function moveTask(t,target,neighbor){
    const type=target.dataset.dropType;
    if(t.occurrence){
        if(t.occurrence!=='habit'||t.completed) return;
        const source=tasks().find(x=>x.id===t.sourceId);
        if(!source||!['weekly','monthly'].includes(source.goal?.type)) return;
        const key=t.logKey+':'+t.slot;
        const day=target.dataset.start;
        if(type==='day'&&day>=t.periodStart&&day<=t.periodEnd&&day>=today()){
            change(()=>{source.plannedSlots||={};source.plannedSlots[key]=day;},'Vanepass flyttat');
        }else if((type==='week'&&source.goal.type==='weekly'||type==='month'&&source.goal.type==='monthly')&&day===t.periodStart){
            change(()=>{if(source.plannedSlots)delete source.plannedSlots[key];},'Vanepass återställt');
        }else alert('Flytta vanepasset inom samma målperiod.');
        return;
    }
    if(!ordinary(t)||t.completed) return;
    const dest=tasks().find(x=>x.id===neighbor);
    const reorder=()=>{if(dest&&dest!==t){const arr=data.tasks;arr.splice(arr.indexOf(t),1);arr.splice(arr.indexOf(dest),0,t);}};
    if(type==='sort'){if(dest)change(reorder,'Ordning ändrad');return;}
    if(!['day','week','month','none','range'].includes(type))return;
    const a=target.dataset.start||'',b=target.dataset.end||a;



  
    if(t.category==='Aktiviteter'&&type!=='day'){alert('Aktiviteter behöver ett specifikt datum.');return;}
    const commit=time=>change(()=>{Object.assign(t,preset(type,a,b),{time});reorder();},'Uppgift flyttad');
    if(t.dateType===type&&t.startDate===a&&t.endDate===b){if(dest)change(reorder,'Ordning ändrad');return;}
    commit(type==='day'?t.time||'':'');
}
function installDrag(){
    let state=null, suppressUntil=0, menuSource=null, menuSuppressUntil=0;
    function cleanup(){
        const q=state;if(!q)return;
        clearTimeout(q.timer);clearTimeout(q.scrollTimer);q.ghost?.remove();
        q.marker?.classList.remove('insert-before416','insert-after416');
        q.highlight?.classList.remove('drop-highlight38');
        q.node.classList.remove('drag-source38','drag-ready384');
        document.body.classList.remove('dragging38');
        state=null;
    }
    function begin(target,x,y,id,touch){
        if(state||!$('popupOverlay').hidden)return;
        const node=target.closest('[data-drag-task-id],[data-drag-list-id]');
        if(!node||target.closest('.task-check,.week-check,.comment-button,.task-note-button,.editorial-subtask,.gift38-actions,input,select,textarea,a'))return;
        const button=target.closest('button');
        if(button&&button!==node&&!button.classList.contains('task-name-button')&&!button.classList.contains('habit-title4'))return;
        const category=!!node.dataset.dragListId;
        const t=category?null:dragItems().find(item=>item.id===node.dataset.dragTaskId);
        if(!category&&(!t||!movable38(t)))return;
        const q=state={node,t,category,x,y,id,touch,ready:false,active:false};
        q.timer=setTimeout(()=>{
            if(state!==q)return;
            q.ready=true;
            if(node.dataset.moveDirect384==='true')node.classList.add('drag-ready384');
        },350);
    }
    function move(x,y,id,event){
        const q=state;if(!q||q.id!==id)return;
        const distance=Math.hypot(x-q.x,y-q.y);
        if(!q.ready){if(q.touch){if(distance>9)cleanup();return;}if(distance<5)return;q.ready=true;clearTimeout(q.timer);}
        // A scroll that started before the long press must not turn into a drag.
        if(q.touch&&!q.active&&!event.cancelable){cleanup();return;}
        if(event.cancelable)event.preventDefault();
        if(!q.active&&distance<5)return;
        if(!q.active){
            q.active=true;
            q.ghost=q.node.cloneNode(true);
            q.ghost.removeAttribute('id');
            q.ghost.classList.add('drag-ghost38');
            q.ghost.style.width=Math.min(q.node.getBoundingClientRect().width,250)+'px';
            q.ghost.setAttribute('aria-hidden','true');
            document.body.append(q.ghost);
            q.node.classList.add('drag-source38');document.body.classList.add('dragging38');
        }
        if(event.cancelable)event.preventDefault();
        q.ghost.style.left=(x+10)+'px';q.ghost.style.top=(y+10)+'px';
        q.lastX=x;q.lastY=y;updateTarget(q,x,y);
        scrollEdge(q);
    }
    function updateTarget(q,x,y){
        const hit=document.elementFromPoint(x,y);
        let target=q.category?(hit?.closest('[data-drag-list-id]')||hit?.closest('[data-list-section409]')):hit?.closest('[data-drop-type]');
        if(!q.category&&!canDrop416(q.t,target))target=null;
        if(q.highlight!==target){q.highlight?.classList.remove('drop-highlight38');q.highlight=target;target?.classList.add('drop-highlight38');}
        q.marker?.classList.remove('insert-before416','insert-after416');q.marker=null;
        const row=q.category?hit?.closest('[data-drag-list-id]'):hit?.closest('[data-drag-task-id]');
        q.neighbor=undefined;q.placement='end';
        if(target&&row&&row!==q.node&&(q.category?row===target:target.contains(row))){
            const rect=row.getBoundingClientRect();
            q.placement=Number.isFinite(rect.top)&&Number.isFinite(rect.height)&&y>rect.top+rect.height/2?'after':'before';
            q.neighbor=q.category?row.dataset.dragListId:row.dataset.dragTaskId;
            q.marker=row;row.classList.add(q.placement==='after'?'insert-after416':'insert-before416');
        }else if(row===q.node){q.neighbor=q.category?q.node.dataset.dragListId:q.t.id;q.placement='before';}
    }
    function scrollEdge(q){
        if(q.scrollTimer)return;
        const step=()=>{
            q.scrollTimer=null;if(state!==q||!q.active)return;
            const y=q.lastY,dir=y<90?-1:y>innerHeight-100?1:0;
            // Do not scroll underneath the navigation while it is a valid target.
            if(!dir||q.highlight?.dataset.navDrop416)return;
            window.scrollBy(0,dir*12);updateTarget(q,q.lastX,y);
            q.scrollTimer=setTimeout(step,36);
        };
        if(q.lastY<90||q.lastY>innerHeight-100)step();
    }
    function end(id,event,x,y){
        const q=state;if(!q||q.id!==id)return;
        if(q.active&&Number.isFinite(x)&&Number.isFinite(y))updateTarget(q,x,y);
        cleanup();
        if(!q.active){
            // Preserve a direct date-picker alternative without a visible drag handle.
            if(q.ready&&!q.category&&q.node.dataset.moveDirect384==='true'){
                if(event.cancelable)event.preventDefault();
                menuSource=q.node;menuSuppressUntil=Date.now()+450;
                dragMenu416(q.t);
            }
            return;
        }
        suppressUntil=Date.now()+450;if(event.cancelable)event.preventDefault();
        if(!q.highlight)return;
        if(q.category){
            const item=data.lists.find(l=>l.id===q.node.dataset.dragListId);
            const dest=data.lists.find(l=>l.id===q.highlight.dataset.dragListId);
            const section=dest?listSection409(dest):q.highlight.dataset.listSection409;
            if(item&&section&&item!==dest)change(()=>{
                item.section409=section;
                reorder416(data.lists,item,dest||data.lists.filter(l=>l!==item&&listSection409(l)===section).at(-1),dest?q.placement:'after');
            });
        }else moveTask(q.t,q.highlight,q.neighbor,q.placement,q.highlight.contains(q.node));
    }
    // Touch events are handled independently; Safari can cancel pointer events while scrolling.
    document.addEventListener('touchstart',e=>{
        if(e.touches.length!==1){cleanup();return;}
        const t=e.changedTouches[0];begin(e.target,t.clientX,t.clientY,t.identifier,true);
    },{capture:true,passive:true});
    document.addEventListener('touchmove',e=>{
        if(!state?.touch)return;
        const t=Array.from(e.touches).find(t=>t.identifier===state.id);
        if(t)move(t.clientX,t.clientY,t.identifier,e);
    },{capture:true,passive:false});
    document.addEventListener('touchend',e=>{
        if(!state?.touch)return;
        const t=Array.from(e.changedTouches).find(t=>t.identifier===state.id);
        if(t)end(t.identifier,e,t.clientX,t.clientY);
    },{capture:true,passive:false});
    document.addEventListener('touchcancel',cleanup,true);
    document.addEventListener('pointerdown',e=>{if(e.pointerType!=='touch'&&e.isPrimary&&e.button===0)begin(e.target,e.clientX,e.clientY,e.pointerId,false);},true);
    document.addEventListener('pointermove',e=>{if(e.pointerType!=='touch'&&!state?.touch)move(e.clientX,e.clientY,e.pointerId,e);},{capture:true,passive:false});
    document.addEventListener('pointerup',e=>{if(e.pointerType!=='touch'&&!state?.touch)end(e.pointerId,e,e.clientX,e.clientY);},true);
    document.addEventListener('pointercancel',e=>{if(e.pointerType!=='touch')cleanup();},true);
    document.addEventListener('click',e=>{
        if(Date.now()<suppressUntil||(Date.now()<menuSuppressUntil&&menuSource?.contains(e.target))){
            e.preventDefault();e.stopImmediatePropagation();
        }
    },true);
    document.addEventListener('contextmenu',e=>{
        if(state){e.preventDefault();return;}
        if(!$('popupOverlay').hidden)return;
        const node=e.target.closest('[data-move-direct384="true"]');
        if(!node||!e.target.closest('.task-name-button,.habit-title4'))return;
        const t=dragItems().find(item=>item.id===node.dataset.dragTaskId);
        if(t&&movable38(t)){e.preventDefault();dragMenu416(t);}
    },true);
    window.addEventListener('scroll',()=>{if(state?.touch&&!state.active)cleanup();},{passive:true});
}

installDrag();

if (document.readyState === 'loading') {

    document.addEventListener(

        'DOMContentLoaded',

        startApp,

        { once: true }

    );

} else {

    startApp();

}


/* 144. SVEPNAVIGERING */

let swipeStart = null;

document.addEventListener('touchstart', e => {

    swipeStart = null;

    if (
        e.touches.length !== 1 ||
        !$('popupOverlay').hidden ||
        page === 'lists' ||
        (page === 'planning' && view === 'drafts')
    ) return;

    if (e.target.closest(
        'button, input, textarea, [data-drag-task-id], .habit-month-table'
    )) return;

    const t = e.touches[0];

    swipeStart = {
        x: t.clientX,
        y: t.clientY,
        time: Date.now()
    };

}, { passive: true });


document.addEventListener('touchend', e => {

    if (!swipeStart) return;

    const start = swipeStart;

    swipeStart = null;

    const t = e.changedTouches[0];

    const dx = t.clientX - start.x;
    const dy = t.clientY - start.y;

    if (
        Date.now() - start.time > 330 ||
        Math.abs(dx) < 65 ||
        Math.abs(dx) < Math.abs(dy) * 1.5
    ) return;

    const n = dx < 0 ? 1 : -1;

    let root;

    if (page === 'planning') {

        if (view === 'day') return;

        if (view === 'week') {

            anchor = add(anchor, n * 7);

        } else if (view === 'month') {

            const d = parse(anchor);

            anchor = date(new Date(
                d.getFullYear(),
                d.getMonth() + n,
                1
            ));

            selected = anchor;
        }

        render();

        root = $(view + 'View');

    } else if (page === 'habits') {

        shiftTracker(habitPeriod, n);

        root = $('habitTracker');

    } else if (page === 'routines') {

        shiftTracker(routinePeriod, n);

        root = $('routineTracker');

    }

    if (root && !window.matchMedia(
        '(prefers-reduced-motion: reduce)'
    ).matches) {

        root.animate([
            {
                transform: `translateX(${n * 25}px)`,
                opacity: 0.6
            },
            {
                transform: 'translateX(0)',
                opacity: 1
            }
        ], {
            duration: 200,
            easing: 'ease-out'
        });

    }

}, { passive: true });


document.addEventListener('touchcancel', () => {

    swipeStart = null;

});

  /* 145. EDITORIAL – VECKA OCH MÅNAD */

const originalPlanningRender = renderPlanning;

renderPlanning = function () {

    originalPlanningRender();

    if (view === 'day') return;

    const root = $(view + 'View');

    const navigation = root.querySelector(
        '.period-navigation'
    );

    const progressInfo = root.querySelector(
        '.progress-info'
    );

    /* Ny framstegsring */

    if (navigation && progressInfo) {

        const percentage = parseInt(
            progressInfo.lastElementChild.textContent,
            10
        ) || 0;

        const ring = el(
            'div',
            'day-progress-ring period-ring'
        );

        ring.style.setProperty(
            '--progress',
            percentage + '%'
        );

        ring.append(
            el('span', '', percentage + '%')
        );

        navigation.insertBefore(
            ring,
            navigation.lastElementChild
        );

        const oldProgress = progressInfo.parentElement;

        if (
            oldProgress !== root &&
            oldProgress.querySelector('.progress-track')
        ) {
            oldProgress.hidden = true;
        }

    }


    /* Separata datum i veckokorten */

    if (view === 'week') {

        root.querySelectorAll(
            '.week-card[data-drop-type="day"]'
        ).forEach(card => {

            const s = card.dataset.start;

            const title = card.querySelector(
                '.week-card-title'
            );

            if (!s || !title) return;

            title.textContent = fmt(s, {
                weekday: 'long'
            });

            const dateLabel = el(
                'span',
                'week-card-date',
                parse(s).getDate() + ' ' +
                fmt(s, {
                    month: 'short'
                }).toLowerCase().replace('.', '')
            );

            title.after(dateLabel);

        });

    }

};

if (page === 'planning') {
    renderPlanning();
    icons();
}
/* 146. AUTOMATISK PLANERING AV VANOR */

habitPlanning = function(next) {

    draft.showInPlanning = true;

    next();

};


/* 147. BOCKA I OCH UR VANOR DIREKT */

const originalHabitToggle = toggleLog;

toggleLog = function(t, key) {

    if (!t.habit) {

        originalHabitToggle(t, key);
        return;

    }

    if (key > today()) return;

    const count = habitCount(t, key);

    change(() => {

        setHabitCount(
            t,
            key,
            count > 0 ? count - 1 : 1
        );

    }, count > 0
        ? 'Registrering återställd'
        : 'Vana registrerad'
    );

};


/* Långt tryck för flera registreringar */

const previousHabitSquare = habitSquare;

habitSquare = function(t, s, compact = false) {

    const b = previousHabitSquare(t, s, compact);

    let timer;
    let longPress = false;
    let x, y;

    b.addEventListener('pointerdown', e => {

        longPress = false;
        x = e.clientX;
        y = e.clientY;

        timer = setTimeout(() => {

            longPress = true;
            originalHabitToggle(t, s);

        }, 500);

    });

    b.addEventListener('pointermove', e => {

        if (Math.hypot(
            e.clientX - x,
            e.clientY - y
        ) > 8) {

            clearTimeout(timer);

        }

    });

    ['pointerup', 'pointercancel', 'pointerleave']
        .forEach(event => {

            b.addEventListener(event, () => {

                clearTimeout(timer);

            });

        });

    b.addEventListener('click', e => {

        if (longPress) {

            e.preventDefault();
            e.stopImmediatePropagation();
            longPress = false;

        }

    }, true);

    return b;

};


/* 148. VECKONUMMER FÖR RUTINER */

function isoWeekNumber(s) {

    const d = new Date(s + 'T00:00:00Z');

    d.setUTCDate(
        d.getUTCDate() + 4 -
        (d.getUTCDay() || 7)
    );

    const start = new Date(
        Date.UTC(d.getUTCFullYear(), 0, 1)
    );

    return Math.ceil(
        (((d - start) / 86400000) + 1) / 7
    );

}

const previousRoutinePeriods = routinePeriods;

routinePeriods = function(t, a, b) {

    const periods = previousRoutinePeriods(t, a, b);

    if (t.repeatMode === 'fixed') {

        return periods;

    }

    const type = repeatType(t);

    periods.forEach(p => {

        if (type === 'weekly') {

            p.label = 'V. ' + isoWeekNumber(p.start);

        }

        if (type === 'biweekly') {

            p.label =
                'V. ' + isoWeekNumber(p.start) +
                '–' + isoWeekNumber(p.end);

        }

    });

    return periods;

};
/* 149. VECKORUBRIK MED DATUM */

const previousPeriodNav = nav;

nav = function(title, step) {

    const n = previousPeriodNav(title, step);

    const isWeek = (
        page === 'planning' && view === 'week'
    ) || (
        page === 'habits' && habitPeriod === 'week'
    ) || (
        page === 'routines' && routinePeriod === 'week'
    );

    const currentAnchor = page === 'planning'
        ? anchor
        : trackerAnchor;

    const [a, b] = week(currentAnchor);

    const dates = short(a) + ' – ' + short(b);

    if (isWeek && title === dates) {

        const heading = n.querySelector('.period-title');

        if (heading) {

            heading.classList.add('week-period-heading');

            heading.replaceChildren(

                el(
                    'span',
                    'week-period-number',
                    'Vecka ' + isoWeekNumber(a)
                ),

                el(
                    'span',
                    'week-period-dates',
                    dates
                )

            );

        }

    }

    return n;

};


/* 150. ÅRSÖVERSIKT MED MÅNADER */

const previousHabitYear = renderHabitYear;

renderHabitYear = function(items) {

    const card = previousHabitYear(items);

    const grid = card.querySelector('.year-heatmap');

    if (!grid) return card;

    const weeks = Math.ceil(grid.children.length / 7);

    grid.style.setProperty('--year-weeks', weeks);

    const labels = el('div', 'year-month-labels');

    [
        'J', 'F', 'M', 'A',
        'M', 'J', 'J', 'A',
        'S', 'O', 'N', 'D'
    ].forEach(m => {

        labels.append(el('span', '', m));

    });

    grid.before(labels);

    return card;

};

render();

/* 151. ÅRSÖVERSIKT MED VÅGRÄTA VECKOR */

const previousYearCalendar = renderHabitYear;

renderHabitYear = function(...args) {

    const card = previousYearCalendar(...args);

    const oldGrid = card.querySelector('.year-heatmap');

    if (!oldGrid) return card;

    const yearNumber = parse(trackerAnchor).getFullYear();

    const cells = Array.from(oldGrid.children)
        .filter(cell => !cell.classList.contains('outside'));

    const totalDays = Math.round(
        (Date.UTC(yearNumber + 1, 0, 1) -
         Date.UTC(yearNumber, 0, 1)) / 86400000
    );

    if (cells.length !== totalDays) return card;

    const calendar = el('div', 'year-calendar-grid');

    const months = [
        'Januari',
        'Februari',
        'Mars',
        'April',
        'Maj',
        'Juni',
        'Juli',
        'Augusti',
        'September',
        'Oktober',
        'November',
        'December'
    ];

    const weekdays = [
        'M', 'T', 'O', 'T', 'F', 'L', 'S'
    ];

    let index = 0;

    months.forEach((name, m) => {

        const monthCard = el(
            'div',
            'year-calendar-month'
        );

        monthCard.append(
            el('div', 'year-calendar-title', name)
        );

        const grid = el(
            'div',
            'year-calendar-days'
        );

        weekdays.forEach(day => {

            grid.append(
                el('span', 'year-calendar-weekday', day)
            );

        });

        const firstDay = new Date(yearNumber, m, 1);

        const offset = (firstDay.getDay() + 6) % 7;

        const days = new Date(
            yearNumber,
            m + 1,
            0
        ).getDate();

        for (let i = 0; i < offset; i++) {

            grid.append(
                el('span', 'year-calendar-empty')
            );

        }

        for (let d = 1; d <= days; d++) {

            grid.append(cells[index]);

            index++;

        }

        monthCard.append(grid);

        calendar.append(monthCard);

    });

    card.querySelector('.year-month-labels')?.remove();

    oldGrid.replaceWith(calendar);

    return card;

};

render();
/* 152. GEMENSAM TIDSLINJE FÖR RUTINER */

const previousTimelineRow = routineRow;

routineRow = function(t, a, b) {

    if (routinePeriod !== 'year') {

        return previousTimelineRow(t, a, b);

    }

    const row = el(
        'div',
        'routine-row timeline-row'
    );

    const name = el('div');

    name.append(

        btn(
            t.text,
            () => edit(t),
            'task-name-button routine-name'
        ),

        el(
            'div',
            'routine-frequency',
            frequencyLabel(t)
        )

    );

    const timeline = el(
        'div',
        'routine-timeline'
    );

    const total = diff(a, b) + 1;

    const periods = routinePeriods(t, a, b);

    periods.forEach(p => {

        const start = p.start < a ? a : p.start;

        const end = p.end > b ? b : p.end;

        const left = diff(a, start) / total * 100;

        const width =
            (diff(start, end) + 1) / total * 100;

        const square = routineSquare(t, p);

        square.style.left = left + '%';

        square.style.width = width + '%';

        square.title =
            p.label + ' · ' +
            short(p.start) + ' – ' + short(p.end);

        if (periods.length > 12) {

            square.textContent = '';

        }

        timeline.append(square);

    });

    row.append(name, timeline);

    return row;

};


/* 153. EXAKTA MÅNADSRUBRIKER */

const previousTimelineHeader = routineMonthHeader;

routineMonthHeader = function() {

    const header = previousTimelineHeader();

    const labels = header.querySelector(
        '.routine-month-labels'
    );

    if (!labels) return header;

    const y = parse(trackerAnchor).getFullYear();

    const lengths = Array.from(
        { length: 12 },
        (_, m) => new Date(y, m + 1, 0).getDate()
    );

    labels.style.gridTemplateColumns = lengths
        .map(n => n + 'fr')
        .join(' ');

    return header;

};

render();
/* 154. STÖDLINJER BAKOM RUTINBLOCK */

const previousGuidelineRow = routineRow;

routineRow = function(t, a, b) {

    const row = previousGuidelineRow(t, a, b);

    const timeline = row.querySelector(
        '.routine-timeline'
    );

    if (!timeline) return row;

    const total = diff(a, b) + 1;
    const y = parse(a).getFullYear();

    for (let m = 1; m < 12; m++) {

        const monthStart = date(
            new Date(y, m, 1)
        );

        if (monthStart <= a || monthStart > b) {
            continue;
        }

        const line = el(
            'span',
            'routine-month-guide'
        );

        line.style.left =
            (diff(a, monthStart) / total * 100) + '%';

        line.setAttribute('aria-hidden', 'true');

        timeline.prepend(line);

    }

    return row;

};

render();
/* 155. MINIMALISTISK FILTERMENY */

function trackerFilterMenu(isRoutine) {

    modal('Visningsalternativ', root => {

        const items = isRoutine
            ? routineTasks()
            : habitTasks();

        const categories = [
            ...new Set(
                items.map(t => t.category)
                    .filter(Boolean)
            )
        ];

        function filterSection(title, options, value, callback) {

            const section = el(
                'div',
                'tracker-filter-section'
            );

            section.append(
                el('h3', 'tracker-filter-label', title)
            );

            options.forEach(([id, name]) => {

                const button = btn(
                    '',
                    () => {

                        callback(id);

                        render();

                        trackerFilterMenu(isRoutine);

                    },
                    'tracker-filter-option'
                );

                button.append(
                    el('span', '', name)
                );

                if (id === value) {

                    button.append(icon('check'));

                }

                section.append(button);

            });

            $('popupContent').append(section);

        }

        if (isRoutine) {

            filterSection(
                'Gruppera efter',
                [
                    ['category', 'Kategori'],
                    ['frequency', 'Frekvens']
                ],
                routineGrouping,
                value => routineGrouping = value
            );

        }

        filterSection(
            'Kategori',
            [
                ['', 'Alla kategorier'],
                ...categories.map(id => [
                    id,
                    list(id)?.name || id
                ])
            ],
            isRoutine ? routineFilter : habitFilter,
            value => {

                if (isRoutine) {

                    routineFilter = value;

                } else {

                    habitFilter = value;

                }

            }
        );

        if (isRoutine) {

            filterSection(
                'Status',
                [
                    ['', 'Alla'],
                    ['due', 'Att göra'],
                    ['ok', 'I fas']
                ],
                routineStatus,
                value => routineStatus = value
            );

        }

        $('popupFooter').append(

            btn(
                'Visa ' + (isRoutine ? 'rutiner' : 'vanor'),
                () => {

                    closeModal();
                    render();

                },
                'primary-button'
            )

        );

    });

}


/* 156. KOMPAKT FILTERRAD */

function compactTrackerFilters(isRoutine) {

    const root = $(
        isRoutine
            ? 'routineFilters'
            : 'habitFilters'
    );

    const category = isRoutine
        ? routineFilter
        : habitFilter;

    let summary = category
        ? list(category)?.name || category
        : isRoutine
            ? 'Alla rutiner'
            : 'Alla vanor';

    if (isRoutine && routineStatus) {

        summary += routineStatus === 'due'
            ? ' · Att göra'
            : ' · I fas';

    }

    if (isRoutine && routineGrouping === 'frequency') {

        summary += ' · Frekvens';

    }

    const row = el(
        'div',
        'compact-tracker-filters'
    );

    const button = btn(
        '',
        () => trackerFilterMenu(isRoutine),
        'tracker-filter-button'
    );

    button.append(
        el('span', '', 'Filtrera'),
        icon('sliders-horizontal')
    );

    row.append(

        el(
            'span',
            'tracker-filter-summary',
            summary
        ),

        button

    );

    root.replaceChildren(row);

    if (isRoutine) {

        $('routineGrouping').replaceChildren();

    }

}


/* 157. ANVÄND DEN NYA FILTERRADEN */

const previousFilteredRoutines = renderRoutines;

renderRoutines = function(...args) {

    previousFilteredRoutines(...args);

    compactTrackerFilters(true);

};


const previousFilteredHabits = renderHabits;

renderHabits = function(...args) {

    previousFilteredHabits(...args);

    compactTrackerFilters(false);

};

render();

/* 158. NAVIGERING MELLAN DAGAR */

function shiftDay(n) {

    anchor = add(anchor, n);
    selected = anchor;

    render();

}

function returnToToday() {

    anchor = today();
    selected = anchor;

    render();

}

const previousDayNavigation = renderDay;

renderDay = function() {

    previousDayNavigation();

    const heading = document.querySelector(
        '.day-heading'
    );

    const dateArea = document.querySelector(
        '.day-date-area'
    );

    if (!heading || !dateArea) return;

    dateArea.append($('currentWeekday'));

    heading.querySelectorAll('.day-arrow')
        .forEach(b => b.remove());

    const left = btn(
        '',
        () => shiftDay(-1),
        'day-arrow'
    );

    left.append(icon('chevron-left'));

    const right = btn(
        '',
        () => shiftDay(1),
        'day-arrow'
    );

    right.append(icon('chevron-right'));

    heading.prepend(left);
    heading.append(right);

    document.querySelector('.return-today')
        ?.remove();

    if (anchor !== today()) {

        heading.after(
            btn(
                'Tillbaka till idag',
                returnToToday,
                'return-today'
            )
        );

    }

    const paper = document.querySelector(
        '.day-paper'
    );

    const title = document.querySelector(
        '.day-paper-title'
    );

    let paperHeader = document.querySelector(
        '.day-paper-header'
    );

    if (!paperHeader) {

        paperHeader = el(
            'div',
            'day-paper-header'
        );

        paper.prepend(paperHeader);

    }

    paperHeader.append(
        title,
        $('dayProgressRing')
    );

    icons();

};

render();
/* 159. PLUSKNAPPEN FÖLJER VALD DAG */

const previousDayContext = context;

context = function() {

    if (page === 'planning' && view === 'day') {

        return preset('day', anchor);

    }

    return previousDayContext();

};
/* 160. MASSREDIGERING FÖLJER VALD DAG */

const previousDayScoped = scoped;

scoped = function() {

    if (page === 'planning' && view === 'day') {

        return tasks().filter(
            t => matches(t, anchor)
        );

    }

    return previousDayScoped();

};
/* 161. SVEPA MELLAN DAGAR */

let daySwipeStart = null;

document.addEventListener('touchstart', e => {

    daySwipeStart = null;

    if (
        page !== 'planning' ||
        view !== 'day' ||
        !$('popupOverlay').hidden ||
        e.touches.length !== 1
    ) return;

    if (e.target.closest(
        'button, input, textarea, [data-drag-task-id]'
    )) return;

    const t = e.touches[0];

    daySwipeStart = {
        x: t.clientX,
        y: t.clientY,
        time: Date.now()
    };

}, { passive: true });

document.addEventListener('touchend', e => {

    if (!daySwipeStart) return;

    const start = daySwipeStart;

    daySwipeStart = null;

    const t = e.changedTouches[0];

    const dx = t.clientX - start.x;
    const dy = t.clientY - start.y;

    if (
        Date.now() - start.time > 330 ||
        Math.abs(dx) < 65 ||
        Math.abs(dx) < Math.abs(dy) * 1.5
    ) return;

    shiftDay(dx < 0 ? 1 : -1);

}, { passive: true });

document.addEventListener('touchcancel', () => {

    daySwipeStart = null;

});
/* 162. KNAPP FÖR VECKOPLANERING */

const previousWeekPlanning = renderWeek;

renderWeek = function() {

    previousWeekPlanning();

    const root = $('weekView');

    root.querySelector('#planWeekButton')
        ?.remove();

    const button = btn(
    'Planera veckan',
    () => openWeekPlanning()
);
          

    button.id = 'planWeekButton';

    root.append(button);

};

render();
/* 163. GRUND FÖR SNABBPLANERING */

function openQuickPlanning(d) {

    const title = d === today()
        ? 'Planera idag'
        : d === add(today(), 1)
            ? 'Planera imorgon'
            : 'Planera dagen';

    modal(title, () => {

        const root = $('popupContent');

        const subtitle = el(
            'div',
            'quick-plan-subtitle',
            full(d)
        );

        root.append(subtitle);

        const existing = planningItems(d, d)
            .filter(t =>
                matches(t, d) &&
                !birthday(t) &&
                !t.completed
            );

        root.append(
            el(
                'div',
                'quick-plan-label',
                'Befintliga uppgifter'
            )
        );

        const existingList = el(
            'ul',
            'quick-plan-existing'
        );

        existing.forEach(t => {

            existingList.append(row(t));

        });

        if (!existing.length) {

            existingList.append(
                el(
                    'li',
                    'quick-plan-empty',
                    'Inga planerade uppgifter'
                )
            );

        }

        root.append(existingList);

        root.append(
            el(
                'div',
                'quick-plan-label',
                'Nya uppgifter'
            )
        );

        const rows = el('div', 'quick-plan-rows');

root.append(rows);

function addRow(value = '') {

    const line = el('div', 'quick-plan-row');

    const input = el('input', 'popup-input');

    input.placeholder = 'Skriv en uppgift...';
    input.value = value;

    const remove = btn('', () => {

        wrapper.remove();

        if (!rows.children.length) {
            addRow();
        }

    }, 'quick-plan-remove');

    remove.append(icon('x'));

    const category = el(
    'select',
    'quick-plan-category'
);

const emptyOption = el(
    'option',
    '',
    'Ingen kategori'
);

emptyOption.value = '';

category.append(emptyOption);

data.lists
    .filter(l =>
        l.id !== 'Födelsedagar' &&
        l.id !== 'Aktiviteter'
    )
    .forEach(l => {

        const option = el(
            'option',
            '',
            l.name
        );

        option.value = l.id;

        category.append(option);

    });

line.append(input, remove);

const wrapper = el(
    'div',
    'quick-plan-item'
);

const more = btn('', () => {

    extra.hidden = !extra.hidden;

}, 'quick-plan-more');

more.append(icon('ellipsis'));

line.insertBefore(more, remove);

const extra = el(
    'div',
    'quick-plan-extra'
);

extra.hidden = true;

const group = el(
    'select',
    'quick-plan-group'
);

function updateGroups() {

    group.replaceChildren();

    const option = el(
        'option',
        '',
        'Ingen underkategori'
    );

    option.value = '';

    group.append(option);

    const groups = list(category.value)?.groups || [];

    groups.forEach(name => {

        const option = el('option', '', name);

        option.value = name;

        group.append(option);

    });

    group.hidden = !groups.length;

}

category.addEventListener(
    'change',
    updateGroups
);

updateGroups();

const time = el(
    'input',
    'quick-plan-time'
);

time.type = 'time';

const comment = el(
    'textarea',
    'quick-plan-comment'
);

comment.placeholder = 'Kommentar (valfritt)';
comment.rows = 2;

extra.append(
    group,
    el('label', '', 'Klockslag'),
    time,
    el('label', '', 'Kommentar'),
    comment
);

wrapper.append(line, category, extra);

rows.append(wrapper);

    input.addEventListener('keydown', e => {

        if (e.key === 'Enter') {

            e.preventDefault();

            addRow().focus();

        }

    });

    input.addEventListener('paste', e => {

        const text = e.clipboardData.getData('text');

        const lines = text.split(/\r?\n/)
            .map(s => s.trim())
            .filter(Boolean);

        if (lines.length < 2) return;

        e.preventDefault();

        input.value = lines[0];

        lines.slice(1).forEach(s => addRow(s));

    });

    icons();

    return input;

}

addRow();

root.append(
    btn(
        '+ Lägg till rad',
        () => addRow().focus(),
        'quick-plan-add'
    )
);

$('popupFooter').append(

    btn('Spara uppgifter', () => {

        const names = Array.from(
    rows.querySelectorAll('.quick-plan-item')
)
.map(item => ({

    text: item.querySelector('.popup-input')
        .value.trim(),

    category: item.querySelector('.quick-plan-category')
        .value,

    group: item.querySelector('.quick-plan-group')
        .value,

    time: item.querySelector('.quick-plan-time')
        .value,

    comment: item.querySelector('.quick-plan-comment')
        .value.trim()

}))
.filter(item => item.text);

        if (!names.length) return;

        closeModal();

        change(() => {

            names.forEach(({
    text,
    category,
    group,
    time,
    comment
}) => {

                tasks().push({

                    id: uid(),
                    text,
                    category,
                    group,
                    dateType,
                    completed: false,
                    rolloverCount: 0,
                    comment: '',
                    habit: false,
                    repeat: false,
                    logs: {},
                    createdAt: today()

                });

            });

        }, names.length + ' uppgifter sparade');

    }, 'primary-button')

);

    });

}

$('addToday').onclick = () => {
    openQuickPlanning(today());
};

$('addTomorrow').onclick = () => {
    openQuickPlanning(add(today(), 1));
};
/* 164. VECKOPLANERING */
let weekPlanStart = null, weekPlanStep = 0, weekPlanEntries = [], weekPlanActive = false;
const weekPlanDays = ['Måndag','Tisdag','Onsdag','Torsdag','Fredag','Lördag','Söndag','Denna veckan'];
const blankWeekEntry = () => ({text:'',category:'',group:'',time:'',comment:'',expanded:false});
function openWeekPlanning() {
    weekPlanStart = week(anchor)[0]; weekPlanStep = 0;
    weekPlanEntries = Array.from({length:8},()=>[blankWeekEntry()]);
    weekPlanActive = true; renderWeekPlanning();
}
function weekPlanPending() { return weekPlanEntries.flatMap((entries,i)=>entries.filter(e=>e.text.trim()).map(e=>({...e,step:i}))); }
const closeBeforeWeekPlan = closeModal;
closeModal = function() {
    if (weekPlanActive && weekPlanPending().length && !confirm('Stäng utan att spara nya uppgifter?')) return;
    weekPlanActive = false; closeBeforeWeekPlan();
};
function saveWeekPlan() {
    const entries = weekPlanPending();
    weekPlanActive = false; closeModal();
    if (!entries.length) return;
    change(()=>entries.forEach(e=>{
        const d=add(weekPlanStart,Math.min(e.step,6));
        tasks().push({id:uid(),text:e.text.trim(),category:e.category,group:e.group,
            ... (e.step===7?preset('week',weekPlanStart,add(weekPlanStart,6)):preset('day',d)),
            time:e.step===7?'':e.time,comment:e.comment.trim(),completed:false,rolloverCount:0,habit:false,repeat:false,logs:{},createdAt:today()});
    }),entries.length+' uppgifter sparade');
}
function weekPlanSummary() {
    modal('Sammanfattning',()=>{
        const root=$('popupContent'), entries=weekPlanPending();
        root.append(el('div','quick-plan-subtitle',entries.length+' nya uppgifter · '+short(weekPlanStart)+' – '+short(add(weekPlanStart,6))));
        weekPlanDays.forEach((name,i)=>{
            const group=entries.filter(e=>e.step===i); if(!group.length)return;
            root.append(el('div','quick-plan-label',name));
            group.forEach(e=>root.append(el('div','week-plan-summary-row',e.text.trim()+(e.time&&i!==7?', '+e.time:'')+(e.category?' · '+(list(e.category)?.name||e.category):''))));
        });
        if(!entries.length)root.append(el('div','quick-plan-empty','Inga nya uppgifter att spara'));
        $('popupFooter').append(btn('Spara och avsluta',saveWeekPlan,'primary-button'),btn('Fortsätt planera',renderWeekPlanning,'secondary-button'));
    },renderWeekPlanning);
}
function renderWeekPlanning() {
    const i=weekPlanStep, d=add(weekPlanStart,Math.min(i,6)), end=add(weekPlanStart,6);
    const go=n=>{weekPlanStep=n;renderWeekPlanning();};
    modal('Planera veckan',()=>{
        const root=$('popupContent');
        root.append(el('div','quick-plan-subtitle',short(weekPlanStart)+' – '+short(end)));
        const steps=el('div','week-plan-steps');
        weekPlanDays.forEach((name,j)=>{const b=btn('',()=>go(j),'week-plan-step'+(j===i?' active':''));b.setAttribute('aria-label',name);b.append(el('span','',j===7?'V':name[0]),el('div','week-plan-step-line'));steps.append(b);});root.append(steps);
        const navigation=el('div','week-plan-navigation'), prev=btn('',()=>go(i-1),'day-arrow'), next=btn('',()=>go(i+1),'day-arrow');
        prev.append(icon('chevron-left'));next.append(icon('chevron-right'));prev.disabled=i===0;next.disabled=i===7;
        const heading=el('div','week-plan-heading');heading.append(el('h3','',weekPlanDays[i]),el('span','',i===7?short(weekPlanStart)+' – '+short(end):short(d)));navigation.append(prev,heading,next);root.append(navigation,el('div','quick-plan-subtitle',(i+1)+' av 8'));
        const existing=planningItems(weekPlanStart,end).filter(t=>!birthday(t)&&!t.completed&&(i===7?['week','range'].includes(t.dateType)&&overlap(t,weekPlanStart,end):matches(t,d)));
        root.append(el('div','quick-plan-label','Befintliga uppgifter'));
        const existingList=el('ul','quick-plan-existing');
        existing.forEach(t=>{const li=el('li','week-plan-summary-row');li.append(el('span','',t.text+(t.time?', '+t.time:'')));if(!t.occurrence){li.append(btn('Redigera',()=>{if(weekPlanPending().length){if(!confirm('Spara nya uppgifter innan du redigerar?'))return;saveWeekPlan();}else{weekPlanActive=false;closeModal();}edit(t);},'week-plan-edit'));}existingList.append(li);});
        if(!existing.length)existingList.append(el('li','quick-plan-empty','Inga planerade uppgifter'));root.append(existingList,el('div','quick-plan-label','Nya uppgifter'));
        const rows=el('div','quick-plan-rows');root.append(rows);
        const entries=weekPlanEntries[i];
        function addRow(e=blankWeekEntry(),insert=true){
            if(insert)entries.push(e);
            const wrapper=el('div','quick-plan-item'), line=el('div','quick-plan-row'), input=el('input','popup-input');input.placeholder='Skriv en uppgift...';input.value=e.text;input.oninput=()=>e.text=input.value;
            const extra=el('div','quick-plan-extra');extra.hidden=!e.expanded;
            const more=btn('',()=>{e.expanded=!e.expanded;extra.hidden=!e.expanded;},'quick-plan-more');more.append(icon('ellipsis'));
            const remove=btn('',()=>{entries.splice(entries.indexOf(e),1);wrapper.remove();if(!entries.length)addRow();},'quick-plan-remove');remove.append(icon('x'));line.append(input,more,remove);
            const category=el('select','quick-plan-category'), group=el('select','quick-plan-group');
            function option(select,value,name){const o=el('option','',name);o.value=value;select.append(o);}
            option(category,'','Ingen kategori');data.lists.filter(l=>!['Födelsedagar','Aktiviteter'].includes(l.id)).forEach(l=>option(category,l.id,l.name));category.value=e.category;
            function updateGroups(){group.replaceChildren();option(group,'','Ingen underkategori');const groups=list(e.category)?.groups||[];groups.forEach(g=>option(group,g,g));group.hidden=!groups.length;group.value=e.group;}
            category.onchange=()=>{e.category=category.value;e.group='';updateGroups();};group.onchange=()=>e.group=group.value;updateGroups();extra.append(group);
            if(i!==7){const time=el('input','quick-plan-time');time.type='time';time.value=e.time;time.oninput=()=>e.time=time.value;extra.append(el('label','','Klockslag'),time);}
            const comment=el('textarea','quick-plan-comment');comment.placeholder='Kommentar (valfritt)';comment.rows=2;comment.value=e.comment;comment.oninput=()=>e.comment=comment.value;extra.append(el('label','','Kommentar'),comment);
            wrapper.append(line,category,extra);rows.append(wrapper);
            input.onkeydown=ev=>{if(ev.key==='Enter'){ev.preventDefault();addRow().focus();}};
            input.onpaste=ev=>{const lines=ev.clipboardData.getData('text').split(/\r?\n/).map(s=>s.trim()).filter(Boolean);if(lines.length<2)return;ev.preventDefault();input.value=e.text=lines[0];lines.slice(1).forEach(text=>addRow({...blankWeekEntry(),text}));};icons();return input;
        }
        entries.forEach(e=>addRow(e,false));root.append(btn('+ Lägg till rad',()=>addRow().focus(),'quick-plan-add'));
        $('popupFooter').append(btn(i===7?'Granska och spara':'Nästa dag',()=>i===7?weekPlanSummary():go(i+1),'primary-button'),btn('Spara och avsluta',weekPlanSummary,'secondary-button'));
    });
}

/* 165. EDITORIAL – inställningar, dashboard och listöversikt */
const palettes={ 'Soft Taupe':['#eae5de','#faf8f4','#dcd3c9','#817569','#655b50'], Espresso:['#e6dcd0','#faf5ed','#cdb9a5','#795d49','#49372c'], Ivory:['#f0eee7','#fffefa','#e4dfd2','#a39882','#655f52'], Olive:['#e4e6dc','#f8f9f2','#cdd2bd','#78836a','#4e5947'], 'Dusty Rose':['#eee4e3','#fdf8f6','#e0cecc','#a17e7e','#745b5b'], Slate:['#e2e5e9','#f8f9fb','#cbd1d9','#778393','#495565'], Monochrome:['#ededed','#ffffff','#dddddd','#343434','#171717'], Lavender:['#eae5f0','#fcfaff','#dcd2e7','#91809f','#594966'], Plum:['#e9e0e8','#fcf8fc','#d6c3d5','#79566f','#4c3047'], Sage:['#e6ebe5','#fafcf9','#d0ddd0','#829780','#4e6651'], Champagne:['#eee8dc','#fffdf6','#e4d7bb','#a18c65','#6b5b3e'], Midnight:['#202124','#2d2e32','#393b41','#777c89','#f1f0ed']};
const prefDefaults={showCompletedDashboard387:true,showCompletedDay387:true,showCompletedWeek387:true,showCompletedMonth387:true,showCompletedLists387:false,showCompletedDrafts387:false,theme:'Soft Taupe',font:'Editorial',density:'Kompakt',size:'Standard',corners:'Mjuka',start:'dashboard',defaultView:'day',rollover:true,clearTime:true,animations:true,widgets:['Dagens uppgifter','Månadskalender','Veckans vanor','Födelsedagar','Rutiner','Snabbplanering','Utkast'],hiddenTabs:[],customThemes:{},notifications:[{title:'God morgon',subtitle:'Dagens uppgifter',time:'08:00',days:[0,1,2,3,4,5,6],content:'Dagens uppgifter'},{title:'Kvar idag',subtitle:'',time:'16:00',days:[0,1,2,3,4,5,6],content:'Kvar idag'},{title:'Planerat imorgon',subtitle:'',time:'20:00',days:[0,1,2,3,4,5,6],content:'Planerat imorgon inklusive förväntad framflyttning'}]};
const prefs=()=>data.preferences||(data.preferences=structuredClone(prefDefaults));
function migrateEditorial(){data.preferences={...structuredClone(prefDefaults),...data.preferences};ensureDrafts386(); for(const [name,groups] of [['Mat',[]],['Skönhet',['Hudvård','Hårvård','Naglar','Behandlingar']],['Resor',[]]])if(!list(name))data.lists.push({id:name,name,groups,color:'#817569',icon:'list'});const health=list('Hälsa');if(health&&!health.groups?.length)health.groups=['Träning','Vård','Välmående']; for(const t of tasks()){if(t.category==='Aktiviteter'){t.legacyCategory=t.category;t.category='';t.legacyGroup=t.group;t.group='';}}data.lists=data.lists.filter(l=>l.id!=='Aktiviteter');data.schemaVersion=3;}
function applyEditorial(){const p=prefs(),c=palettes[p.theme]||p.customThemes[p.theme]||palettes['Soft Taupe'];const r=document.documentElement;['--background','--white','--taupe','--brown','--dark'].forEach((v,i)=>r.style.setProperty(v,c[i]));r.style.setProperty('--border',c[2]);r.style.setProperty('--light',c[0]);r.style.setProperty('--muted',p.theme==='Midnight'?'#b9bac1':c[4]);r.style.setProperty('--nav-bg',p.theme==='Midnight'?'#151619':c[4]);r.style.setProperty('--radius',({Kantiga:'0px',Mjuka:'5px',Rundade:'14px'})[p.corners]||'5px');const fonts={Editorial:['Marcellus','Manrope'],'Soft Classic':['Cormorant Garamond','Jost'],Timeless:['Bodoni Moda','DM Sans'],Modern:['Manrope','Manrope'],Minimal:['Inter','Inter']};const fs=fonts[p.font]||fonts.Editorial;r.style.setProperty('--serif',`"${fs[0]}", Georgia, serif`);r.style.setProperty('--body-font',`"${fs[1]}", Arial, sans-serif`);r.style.setProperty('--task-size',({Liten:'11px',Standard:'13px',Stor:'16px'})[p.size]);r.dataset.density=p.density;r.dataset.animations=p.animations?'on':'off';r.style.colorScheme=p.theme==='Midnight'?'dark':'light';document.querySelector('meta[name=theme-color]').content=c[0];}
const descriptions={Hem:'Organisering & inredning',Städning:'Ett välordnat hem',Inköp:'Inköp & presenter',Mat:'Recept & måltider',Hälsa:'Vanor & välmående',Födelsedagar:'Nära & kära',Julklappar:'Presenter till jul',Skönhet:'Vård & rutiner',Resor:'Planer & upplevelser',Jobb:'Arbete & karriär',Ekonomi:'Sparande & administration'};
const oldCategoryCard=categoryCard;
categoryCard=function(l){const c=oldCategoryCard(l);c.querySelector('.category-icon')?.remove();c.append(el('span','editorial-description',l.description||descriptions[l.id]||(l.id===OTHER_LIST?'Utan kategori':'')));return c;};
renderListsHome=function(){const grid=$('categoryGrid');grid.replaceChildren();const groups=[['Hem & vardag',['Hem','Städning','Inköp','Mat']],['Personligt',['Hälsa','Födelsedagar','Julklappar','Skönhet','Resor']],['Arbete & ekonomi',['Jobb','Ekonomi']]];const used=new Set();for(const [name,ids] of groups){const section=el('div','editorial-list-section');section.append(el('h3','section-label',name));const cards=el('div','editorial-list-grid');for(const id of ids){const l=list(id);if(l&&!l.hidden){cards.append(categoryCard(l));used.add(id);}}section.append(cards);grid.append(section);}const other=el('div','editorial-list-grid');for(const l of data.lists)if(!used.has(l.id)&&!l.hidden)other.append(categoryCard(l));other.append(categoryCard({id:OTHER_LIST,name:'Övrigt',icon:'layers',color:'#817569'}),btn('+ Ny lista',()=>editList(),'new-list-card'));grid.append(other);$('calendarLists').replaceChildren();$('calendarLists').hidden=true;for(const h of $('listsHome').querySelectorAll(':scope > h2'))h.hidden=true;};
let dashboardDate=today(),dashboardMonth=today();
function editorialCard(title){const c=el('section','editorial-card');c.append(el('h3','editorial-label',title));return c;}
function dashboardRender(){const root=$('dashboardView');root.replaceChildren();const grid=el('div','dashboard-grid');const cards={};const todo=editorialCard('Att göra');todo.append(el('p','editorial-description',full(dashboardDate)));const items=planningItems(dashboardDate,dashboardDate).filter(t=>matches(t,dashboardDate)&&!birthday(t));const ul=el('ul','task-list');items.filter(visible).forEach(t=>ul.append(row(t)));todo.append(ul);if(!items.filter(visible).length)todo.append(el('p','editorial-description','Klart!'));todo.append(btn('+ Lägg till',()=>create(preset('day',dashboardDate)),'editorial-link'));cards['Dagens uppgifter']=todo;
const cal=editorialCard('Kalender');cal.classList.add('dashboard-calendar');const [a,b]=month(dashboardMonth);cal.append(nav(fmt(a,{month:'long'}),n=>{const d=parse(a);dashboardMonth=date(new Date(d.getFullYear(),d.getMonth()+n,1));dashboardRender();icons();}));cal.querySelector('.period-title').append(el('small','year37',String(parse(a).getFullYear())));const g=el('div','dashboard-calendar-grid');for(const d of ['M','T','O','T','F','L','S'])g.append(el('span','editorial-description',d));const all=planningItems(a,b);for(let d=week(a)[0];d<=week(b)[1];d=add(d,1)){const cell=btn(String(parse(d).getDate()),()=>{dashboardDate=d;dashboardMonth=d;dashboardRender();icons();},'dashboard-date');Object.assign(cell.dataset,{dropType:'day',start:d,end:d});if(d<a||d>b)cell.classList.add('outside');if(d===today())cell.classList.add('today');if(d===dashboardDate)cell.classList.add('chosen');if(all.some(t=>matches(t,d)))cell.classList.add('has-tasks');g.append(cell);}cal.append(g);cards['Månadskalender']=cal;
const habits=editorialCard('Veckans vanor');habits.classList.add('dashboard-habits');const [wa,wb]=week(today());for(const t of tasks().filter(t=>t.habit&&!t.archived34&&!t.paused34)){const target=habitTarget(t,wa,wb);const n=dateArray(wa,wb).reduce((sum,d)=>sum+habitCount(t,d),0);const line=el('div','dashboard-habit-line');line.append(btn(t.text,()=>edit(t),'editorial-link'),el('span','',n+'/'+(target||'–')));const bar=el('div','dashboard-bar');const fill=el('span');fill.style.width=Math.min(100,target?100*n/target:0)+'%';bar.append(fill);habits.append(line,bar);}cards['Veckans vanor']=habits;
const birthdays=editorialCard('Födelsedagar');const upcoming=[];for(const t of tasks().filter(birthday)){if(!t.startDate)continue;let d=today();for(let i=0;i<367;i++,d=add(d,1))if(d.slice(5)===t.startDate.slice(5)){upcoming.push({t,d});break;}}upcoming.sort((x,y)=>x.d.localeCompare(y.d)).slice(0,2).forEach(({t,d})=>{const line=el('div','dashboard-birthday');const day=el('div','birthday-date');day.append(el('strong','',String(parse(d).getDate())),el('small','',fmt(d,{month:'short'})));const info=el('div');info.append(btn(t.text,()=>edit(t),'editorial-link'),el('div','editorial-description',birthdayCountdown403(d)));line.append(day,info);birthdays.append(line);});if(!upcoming.length)birthdays.append(el('p','editorial-description','Inga sparade födelsedagar'));cards.Födelsedagar=birthdays;
const quick=editorialCard('Snabbplanering');quick.append(btn('Planera idag',()=>openQuickPlanning(today()),'secondary-button'),btn('Planera imorgon',()=>openQuickPlanning(add(today(),1)),'secondary-button'));cards.Snabbplanering=quick;cards.Utkast=dashboardDraftCard386();for(const key of prefs().widgets)if(cards[key])grid.append(cards[key]);root.append(grid);}
function settingSelect(root,label,key,values){const line=el('label','editorial-setting');line.append(el('span','',label));const select=el('select');for(const [value,name] of values.map(v=>Array.isArray(v)?v:[v,v])){const o=el('option','',name);o.value=value;select.append(o);}select.value=prefs()[key];select.onchange=()=>{prefs()[key]=select.value;save();applyEditorial();render();};line.append(select);root.append(line);}
function settingToggle(root,label,key){const line=el('label','editorial-setting');line.append(el('span','',label));const input=el('input');input.type='checkbox';input.checked=!!prefs()[key];input.onchange=()=>{prefs()[key]=input.checked;save();applyEditorial();};line.append(input);root.append(line);}
function exportEditorial(){const a=el('a');a.href=URL.createObjectURL(new Blob([JSON.stringify(data,null,2)],{type:'application/json'}));a.download='min-planering-backup-'+today()+'.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000);}
function settingsRender(){const root=$('settingsView');root.replaceChildren();const appearance=editorialCard('Utseende');const paletteGrid=el('div','editorial-list-grid');for(const [name,colors] of Object.entries({...palettes,...prefs().customThemes})){const b=btn('',()=>{prefs().theme=name;save();applyEditorial();render();},'theme-choice');const sw=el('div','theme-swatches');colors.forEach(c=>{const x=el('span');x.style.background=c;sw.append(x);});b.append(sw,el('span','',name+(prefs().theme===name?' ✓':'')));paletteGrid.append(b);}appearance.append(paletteGrid,btn('+ Eget färgtema',()=>modal('Eget färgtema',()=>{const root=$('popupContent'),name=el('input');name.placeholder='Namn på temat';root.append(name);const inputs=(palettes[prefs().theme]||prefs().customThemes[prefs().theme]||palettes['Soft Taupe']).map((c,i)=>{const label=el('label','editorial-setting');label.append(el('span','',['Bakgrund','Kort','Sekundär','Accent','Text'][i]));const input=el('input');input.type='color';input.value=c;label.append(input);root.append(label);return input;});$('popupFooter').append(btn('Spara tema',()=>{if(!name.value.trim())return;const n=name.value.trim();if(palettes[n]){alert('Välj ett annat namn.');return;}prefs().customThemes[n]=inputs.map(i=>i.value);prefs().theme=n;save();closeModal();applyEditorial();render();},'primary-button'));}),'secondary-button'));settingSelect(appearance,'Typografi','font',['Editorial','Soft Classic','Timeless','Modern','Minimal']);settingSelect(appearance,'Layout','density',['Kompakt','Standard','Luftig']);settingSelect(appearance,'Textstorlek','size',['Liten','Standard','Stor']);settingSelect(appearance,'Kortens hörn','corners',['Kantiga','Mjuka','Rundade']);settingToggle(appearance,'Animationer','animations');root.append(appearance);
const dashboard=editorialCard('Dashboard');const available=['Dagens uppgifter','Månadskalender','Veckans vanor','Födelsedagar','Rutiner','Snabbplanering','Utkast'];for(const key of [...prefs().widgets,...available.filter(x=>!prefs().widgets.includes(x))]){const line=el('div','editorial-setting');const label=el('label');const cb=el('input');cb.type='checkbox';cb.checked=prefs().widgets.includes(key);cb.onchange=()=>{prefs().widgets=cb.checked?[...prefs().widgets,key]:prefs().widgets.filter(x=>x!==key);save();render();};label.append(cb,document.createTextNode(key));line.append(label);const idx=prefs().widgets.indexOf(key);if(idx>=0){for(const [delta,symbol] of [[-1,'↑'],[1,'↓']]){const b=btn(symbol,()=>{const arr=prefs().widgets;[arr[idx],arr[idx+delta]]=[arr[idx+delta],arr[idx]];save();render();},'editorial-link');b.disabled=idx+delta<0||idx+delta>=prefs().widgets.length;line.append(b);}}dashboard.append(line);}root.append(dashboard);
const planning=editorialCard('Planering och navigering');settingSelect(planning,'Startsida','start',[['dashboard','Dashboard'],['planning','Planering'],['lists','Listor'],['habits','Vanor'],['routines','Rutiner']]);settingSelect(planning,'Standardvy','defaultView',[['day','Idag'],['week','Vecka'],['month','Månad']]);settingToggle(planning,'Automatisk framflyttning','rollover');settingToggle(planning,'Ta bort tidigare klockslag','clearTime');root.append(planning);
const completed=editorialCard('Visa avklarade uppgifter');
settingToggle(completed,'Dashboard','showCompletedDashboard387');
settingToggle(completed,'Dagsvy','showCompletedDay387');
settingToggle(completed,'Veckovy','showCompletedWeek387');
settingToggle(completed,'Månadsvy','showCompletedMonth387');
settingToggle(completed,'Vanliga uppgifter i listor','showCompletedLists387');
settingToggle(completed,'Utkastfliken','showCompletedDrafts387');
root.append(completed);
const notifications=editorialCard('Notiser – förberedelse');notifications.append(el('p','editorial-description','Scheman sparas lokalt. Riktiga bakgrundsnotiser är ännu inte aktiverade.'));for(const [i,n] of prefs().notifications.entries()){notifications.append(btn(n.time+' · '+n.title,()=>notificationEditor(i),'secondary-button'));}notifications.append(btn('+ Skapa egen notis',()=>notificationEditor(-1),'secondary-button'));root.append(notifications);
const storage=editorialCard('Data och lagring');storage.append(btn('Skapa säkerhetskopia (JSON)',exportEditorial,'secondary-button'),btn('Importera säkerhetskopia',()=>$('backupImport').click(),'secondary-button'),btn('Återställ utseende och inställningar',()=>{if(confirm('Återställ inställningarna? Uppgifterna behålls.')){data.preferences=structuredClone(prefDefaults);save();applyEditorial();render();}},'secondary-button'));root.append(storage);}
function notificationEditor(i){const n=prefs().notifications[i]||{title:'',subtitle:'',time:'16:00',days:[0,1,2,3,4,5,6],content:'Kvar idag'};modal('Notis',()=>{const root=$('popupContent');const fields={};for(const [key,label,type] of [['title','Rubrik','text'],['subtitle','Underrubrik','text'],['time','Klockslag','time']]){root.append(el('label','',label));const input=el('input');input.type=type;input.value=n[key]||'';root.append(input);fields[key]=input;}const days=el('div','editorial-days');const checks=['Mån','Tis','Ons','Tor','Fre','Lör','Sön'].map((d,j)=>{const l=el('label');const c=el('input');c.type='checkbox';c.checked=n.days.includes(j);l.append(c,document.createTextNode(d));days.append(l);return c;});root.append(days);const content=el('select');for(const x of ['Dagens uppgifter','Kvar idag','Planerat imorgon inklusive förväntad framflyttning']){const o=el('option','',x);o.value=x;content.append(o);}content.value=n.content;root.append(content);$('popupFooter').append(btn('Spara notis',()=>{if(!fields.title.value.trim()||!fields.time.value||!checks.some(c=>c.checked))return;const v={title:fields.title.value,subtitle:fields.subtitle.value,time:fields.time.value,days:checks.flatMap((c,j)=>c.checked?[j]:[]),content:content.value};if(i<0)prefs().notifications.push(v);else prefs().notifications[i]=v;save();closeModal();render();},'primary-button'));if(i>=0)$('popupFooter').append(btn('Ta bort',()=>{prefs().notifications.splice(i,1);save();closeModal();render();},'secondary-button'));});}
$('backupImport').onchange=async e=>{const file=e.target.files[0];e.target.value='';if(!file)return;try{const next=JSON.parse(await file.text());if(!Array.isArray(next.tasks)||!Array.isArray(next.lists)||!next.tasks.every(t=>t&&typeof t.text==='string')||!next.lists.every(l=>l&&typeof l.id==='string'))throw Error('Ogiltigt format');if(!confirm('Ersätta nuvarande information med säkerhetskopian?'))return;localStorage.setItem('myTodoV2-before-import',JSON.stringify(data));data=next;migrateEditorial();save();applyEditorial();render();}catch(err){alert('Kunde inte importera: '+err.message);}};
const renderBeforeEditorial=render;render=function(){const special=['dashboard','settings'].includes(page);if(special){for(const p of ['planning','lists','habits','routines']){$(p+'View').hidden=true;$(p+'Nav').classList.remove('active');}$('appTitle').textContent=page==='dashboard'?'Dashboard':'Inställningar';$('pageBackButton').hidden=true;$('showCompletedButton').hidden=true;$('bulkCompleteButton').hidden=true;$('bulkEditButton').hidden=true;page==='dashboard'?dashboardRender():settingsRender();}else{renderBeforeEditorial();if(page==='planning')$('appTitle').textContent='Planering';$('bulkCompleteButton').hidden=false;$('bulkEditButton').hidden=false;}$('dashboardView').hidden=page!=='dashboard';$('settingsView').hidden=page!=='settings';$('dashboardNav').classList.toggle('active',page==='dashboard');$('settingsButton').hidden=page==='settings';icons();};
$('dashboardNav').onclick=()=>navigateTo('dashboard');$('settingsButton').onclick=()=>navigateTo('settings');globalPlus.onclick=()=>create({});
// Behåll befintlig lagringsnyckel och spara en engångskopia före migrering.
if(data.schemaVersion!==3&&!localStorage.getItem('myTodoV2-before-editorial')){try{localStorage.setItem('myTodoV2-before-editorial',JSON.stringify(data));}catch(e){console.warn('Säkerhetskopia kunde inte sparas.');}}migrateEditorial();applyEditorial();save();
const editorialStart=()=>{page=prefs().start;view=prefs().defaultView;render();};if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',editorialStart,{once:true});else editorialStart();
/* 166. Underuppgifter för vanliga uppgifter */
const expandedEditorial=new Set();
function editSubtasksEditorial(){const entries=(draft.subtasks||[]).map(x=>({...x}));modal('Underuppgifter',()=>{const root=$('popupContent');const rows=el('div');root.append(rows);function addSub(item={id:uid(),text:'',completed:false}){const line=el('div','editorial-setting');const input=el('input');input.value=item.text;input.placeholder='Underuppgift';input.oninput=()=>item.text=input.value;line.append(input,btn('×',()=>{entries.splice(entries.indexOf(item),1);line.remove();},'editorial-link'));rows.append(line);}entries.forEach(addSub);root.append(btn('+ Lägg till rad',()=>{const item={id:uid(),text:'',completed:false};entries.push(item);addSub(item);},'secondary-button'));$('popupFooter').append(btn('Spara underuppgifter',()=>{draft.subtasks=entries.filter(x=>x.text.trim());details();},'primary-button'));},details);}
const rowBeforeSubtasks=row;row=function(t,compact=false){const r=rowBeforeSubtasks(t,compact);if(t.occurrence||t.habit||t.repeat||birthday(t)||!t.subtasks?.length)return r;const panel=el('div','editorial-subtasks');const toggle=btn(`${t.subtasks.filter(x=>x.completed).length}/${t.subtasks.length} ${expandedEditorial.has(t.id)?'⌃':'⌄'}`,()=>{if(expandedEditorial.has(t.id))expandedEditorial.delete(t.id);else expandedEditorial.add(t.id);render();},'editorial-link');r.querySelector('.task-content')?.append(toggle);if(expandedEditorial.has(t.id)||page==='lists'){for(const sub of t.subtasks){const line=el('div','editorial-subtask');const check=btn(sub.completed?'✓':'',()=>change(()=>{sub.completed=!sub.completed;t.completed=t.subtasks.every(x=>x.completed);},'Underuppgift uppdaterad'),'week-check');line.append(check,el('span',sub.completed?'sub-done':'',sub.text));panel.append(line);}r.append(panel);r.classList.add('has-editorial-subtasks');}return r;};
const completeBeforeSubtasks=completeRow;completeRow=function(t){if(!t.occurrence&&t.subtasks?.length){change(()=>{t.completed=!t.completed;t.subtasks.forEach(x=>x.completed=t.completed);},'Uppgift uppdaterad');}else completeBeforeSubtasks(t);};
// Central behörighetsstruktur – alla funktioner tillgängliga under utveckling.
const entitlementConfig={development:true,premiumPurchased:false,premiumFeatures:[]};
function hasFeature(name){return entitlementConfig.development||entitlementConfig.premiumPurchased||!entitlementConfig.premiumFeatures.includes(name);}
render();

/* 167. Speciallistor 3.1 – samma datalagring */
const specialData=()=>data.special31||(data.special31={recipes:[],menus:{},trips:[]});
const specialWeek={value:today()};
const specialModes={};
const recipeOpen=new Set();
function specialField(root,label,value='',type='text'){
 const caption=el('label','special-label',label);
 const input=el(type==='textarea'?'textarea':'input');
 if(type!=='textarea')input.type=type;
 input.value=value;
 root.append(caption);
 if(type==='date'){
  // Keep the visible field border independent of Safari's native date control.
  const frame=el('div','date-field422');
  input.id='date-field422-'+uid();caption.setAttribute('for',input.id);
  frame.append(input);root.append(frame);
 }else root.append(input);
 return input;
}
function specialTask(text,category,group='',extra={}){return {id:uid(),text,category,group,...preset('none'),time:'',completed:false,rolloverCount:0,comment:'',habit:false,repeat:false,logs:{},createdAt:today(),...extra};}
function groceries(){return tasks().filter(t=>t.category==='Inköp'&&t.group==='Matvaror'&&!t.shoppingParent&&!t.habit&&!t.repeat);}
function shoppingParent(){return null;}
function syncShopping(){} // Each shopping task owns its checklist.
function addGroceries(names){change(()=>{for(const text of names.map(x=>x.trim()).filter(Boolean)){if(!groceries().some(t=>!t.completed&&t.text.toLocaleLowerCase('sv')===text.toLocaleLowerCase('sv')))tasks().push(specialTask(text,'Inköp','Matvaror'));}},'Inköpslista uppdaterad');}
function planShopping(){function store(presetData){closeModal();change(()=>{const items=groceries().filter(t=>!t.completed);tasks().push(specialTask('Handla','Inköp','',{shoppingParent:true,subtasks:items.map(t=>({id:uid(),text:t.text,completed:false})),...presetData}));data.tasks=data.tasks.filter(t=>!items.includes(t));},'Inköp planerat');}modal('När vill du handla?',()=>{const root=$('popupContent');root.append(btn('Idag',()=>store(preset('day',today())),'secondary-button'),btn('Imorgon',()=>store(preset('day',add(today(),1))),'secondary-button'),btn('Valfritt datum',()=>calendarStep('Välj datum',d=>store(preset('day',d)),planShopping),'secondary-button'),btn('Denna veckan',()=>store(preset('week',...week(today()))),'secondary-button'),btn('Denna månaden',()=>store(preset('month',...month(today()))),'secondary-button'),btn('Inget datum',()=>store(preset('none')),'secondary-button'));});}
function shoppingAdd(t){modal('Lägg till matvara',()=>{const input=specialField($('popupContent'),'Matvara');$('popupFooter').append(btn('Spara',()=>{const names=input.value.split(/\n/).map(x=>x.trim()).filter(Boolean);if(!names.length)return;closeModal();change(()=>{t.subtasks=t.subtasks||[];for(const text of names)t.subtasks.push({id:uid(),text,completed:false});t.completed=false;},'Inköp uppdaterat');},'primary-button'));});}
function groceryCard(){const c=editorialCard('Inköpslista');c.dataset.dropType='grocery-sort416';const input=el('input');input.placeholder='Lägg till matvara';const line=el('div','special-inline grocery37');const submit=()=>{if(input.value.trim())addGroceries(input.value.split(/\n/));};input.onkeydown=e=>{if(e.key==='Enter')submit();};line.append(input,btn('+',submit));c.append(line);const ul=el('ul','task-list');groceries().filter(visible).forEach(t=>ul.append(row(t)));c.append(ul,btn('Planera inköp',planShopping,'secondary-button'));return c;}
const planningItems31=planningItems;planningItems=function(a,b){return planningItems31(a,b).filter(t=>!(t.category==='Inköp'&&t.group==='Matvaror'&&!t.occurrence));};
const row31=row;row=function(t,compact=false){if(!t.shoppingParent)return row31(t,compact);const r=rowBeforeSubtasks(t,compact);const items=t.subtasks||[];const open=expandedEditorial.has(t.id);r.querySelector('.task-content')?.append(btn(`${items.filter(x=>x.completed).length}/${items.length} ${open?'⌃':'⌄'}`,()=>{open?expandedEditorial.delete(t.id):expandedEditorial.add(t.id);render();},'editorial-link'));if(open){const panel=el('div','editorial-subtasks');for(const sub of items){const line=el('div','editorial-subtask');line.append(btn(sub.completed?'✓':'',()=>change(()=>{sub.completed=!sub.completed;t.completed=items.every(x=>x.completed);},'Inköp uppdaterat'),'week-check'),el('span',sub.completed?'sub-done':'',sub.text));panel.append(line);}panel.append(btn('+ Lägg till matvara',()=>shoppingAdd(t),'editorial-link'));r.append(panel);r.classList.add('has-editorial-subtasks');}return r;};
const complete31=completeRow;completeRow=function(t){if(t.shoppingParent){change(()=>{t.completed=!t.completed;(t.subtasks||[]).forEach(x=>x.completed=t.completed);},'Inköp uppdaterat');}else complete31(t);};
const recipeDefaults423=['Frukost','Lunch & middag','Mellanmål','Snacks','Dessert & bakning','Dryck'];
function recipeGroup423(r){return typeof r?.category423==='string'&&r.category423.trim()?r.category423.trim():'Övrigt';}
function recipeGroups423(){
 const custom=Array.isArray(specialData().recipeGroups423)?specialData().recipeGroups423:[];
 return [...new Set([...recipeDefaults423,...custom,...specialData().recipes.map(recipeGroup423)].filter(x=>typeof x==='string'&&x.trim()&&x!=='Övrigt')),'Övrigt'];
}
function recipeEditor(r,initialCategory='Övrigt'){
 modal(r?'Redigera recept':'Nytt recept',()=>{
  const root=$('popupContent');
  const name=specialField(root,'Namn',r?.name);
  const caption=el('label','special-label','Receptkategori'),category=el('select','recipe-category423');
  category.id='recipeCategory423';caption.setAttribute('for',category.id);
  for(const group of recipeGroups423()){const option=el('option','',group);option.value=group;category.append(option);}
  const createOption=el('option','','+ Ny kategori');createOption.value='__new_recipe_category423__';category.append(createOption);
  category.value=r?recipeGroup423(r):initialCategory;
  root.append(caption,category);
  const desc=specialField(root,'Beskrivning',r?.description),portions=specialField(root,'Portioner',r?.portions),time=specialField(root,'Tillagningstid',r?.time),
   ingredients=specialField(root,'Ingredienser – en per rad',r?.ingredients?.join('\n'),'textarea'),
   notes=specialField(root,'Tillagningsanteckningar',r?.notes,'textarea'),link=specialField(root,'Receptlänk',r?.link,'url');
  const custom=el('input');custom.type='text';custom.id='newRecipeCategory423';custom.placeholder='Namn på ny kategori';custom.setAttribute('aria-label','Namn på ny kategori');custom.hidden=true;
  const sync=()=>{custom.hidden=category.value!=='__new_recipe_category423__';if(!custom.hidden)custom.focus({preventScroll:true});};
  category.onchange=sync;
  // Put the optional custom name immediately below the selector.
  category.after(custom);
  $('popupFooter').append(btn('Spara recept',()=>{
   if(!name.value.trim())return;
   let group=category.value;
   if(group==='__new_recipe_category423__'){
    const entered=custom.value.trim();if(!entered){custom.focus();return;}
    group=recipeGroups423().find(x=>x.toLocaleLowerCase('sv')===entered.toLocaleLowerCase('sv'))||entered;
   }
   if(!group)group='Övrigt';
   const item={...r,id:r?.id||uid(),name:name.value.trim(),description:desc.value,portions:portions.value,time:time.value,
    ingredients:ingredients.value.split('\n').map(x=>x.trim()).filter(Boolean),notes:notes.value,link:link.value,category423:group};
   closeModal();change(()=>{
    const storage=specialData(),a=storage.recipes;
    if(!recipeGroups423().includes(group)){storage.recipeGroups423=[...new Set([...(Array.isArray(storage.recipeGroups423)?storage.recipeGroups423:[]),group])];}
    const i=a.findIndex(x=>x.id===item.id);if(i<0)a.push(item);else a[i]=item;
   },'Recept sparat');
  },'primary-button'));
  if(r)$('popupFooter').append(btn('Ta bort recept',()=>{if(confirm('Ta bort receptet?')){closeModal();change(()=>specialData().recipes=specialData().recipes.filter(x=>x.id!==r.id),'Recept borttaget');}},'secondary-button'));
 });
}
function recipesView423(root){
 for(const group of recipeGroups423()){
  const section=el('section','recipe-section423');section.dataset.recipeGroup423=group;
  const header=el('div','recipe-section-head423');header.append(el('h3','recipe-section-name423',group),headerPlus415(()=>recipeEditor(null,group),'Lägg till recept · '+group));section.append(header);
  for(const r of specialData().recipes.filter(x=>recipeGroup423(x)===group))section.append(recipeCard(r));
  root.append(section);
 }
}
function recipeCard(r){const c=editorialCard(r.name);c.append(el('p','editorial-description',[r.description,r.portions&&r.portions+' portioner',r.time].filter(Boolean).join(' · ')));c.append(btn(recipeOpen.has(r.id)?'Dölj recept ⌃':'Visa recept ⌄',()=>{recipeOpen.has(r.id)?recipeOpen.delete(r.id):recipeOpen.add(r.id);render();},'editorial-link'));if(recipeOpen.has(r.id)){c.append(el('h4','editorial-label','Ingredienser'));const checks=r.ingredients.map(x=>{const l=el('label','special-check');const b=el('input');b.type='checkbox';l.append(b,document.createTextNode(x));c.append(l);return b;});const transfer=btn('',()=>addGroceries(r.ingredients.filter((_,i)=>checks[i].checked)),'secondary-button');const update=()=>{const n=checks.filter(x=>x.checked).length;transfer.textContent='Lägg till '+n+(n===1?' ingrediens':' ingredienser');transfer.disabled=!n;};checks.forEach(x=>x.onchange=update);update();c.append(btn('Markera alla',()=>{checks.forEach(x=>x.checked=true);update();},'editorial-link'),transfer,el('h4','editorial-label','Anteckningar'),el('p','special-notes',r.notes||'Inga anteckningar'));if(/^https?:\/\//i.test(r.link)){const a=el('a','','Originalrecept');a.href=r.link;a.target='_blank';a.rel='noopener noreferrer';c.append(a);}c.append(btn('Redigera recept',()=>recipeEditor(r),'editorial-link'));}return c;}
function mealEditor(d){modal('Planera måltid',()=>{const root=$('popupContent');const input=specialField(root,'Måltid',specialData().menus[d]||'');for(const r of specialData().recipes)root.append(btn(r.name,()=>input.value=r.name,'secondary-button'));$('popupFooter').append(btn('Spara',()=>{closeModal();change(()=>{if(input.value.trim())specialData().menus[d]=input.value.trim();else delete specialData().menus[d];},'Veckomeny uppdaterad');},'primary-button'));});}
function foodView(root){const c=editorialCard('Veckomeny');const [a,b]=week(specialWeek.value);const nav=el('div','special-inline');nav.append(btn('‹',()=>{specialWeek.value=add(a,-7);render();},'editorial-link'),el('span','',short(a)+' – '+short(b)),btn('›',()=>{specialWeek.value=add(a,7);render();},'editorial-link'));c.append(nav);for(let i=0;i<7;i++){const d=add(a,i),line=el('div','special-inline');line.append(el('span','',fmt(d,{weekday:'long'})),btn(specialData().menus[d]||'+ Välj måltid',()=>mealEditor(d),'editorial-link'));c.append(line);}root.append(c,groceryCard());const title=editorialCard('Sparade recept');title.append(btn('+ Nytt recept',()=>recipeEditor(null),'secondary-button'));root.append(title);specialData().recipes.forEach(r=>root.append(recipeCard(r)));}
function tripEditor(t){modal(t?'Redigera resa':'Ny resa',()=>{const root=$('popupContent');const name=specialField(root,'Destination',t?.name),start=specialField(root,'Avresa',t?.start,'date'),end=specialField(root,'Hemresa',t?.end,'date');$('popupFooter').append(btn('Spara resa',()=>{if(!name.value.trim()||(start.value&&end.value&&end.value<start.value))return;const v={id:t?.id||uid(),name:name.value.trim(),start:start.value,end:end.value};closeModal();change(()=>{const a=specialData().trips;const i=a.findIndex(x=>x.id===v.id);if(i<0)a.push(v);else a[i]=v;},'Resa sparad');},'primary-button'));});}
function tripView(root){const trips=specialData().trips.slice().sort((a,b)=>(a.start||'9999').localeCompare(b.start||'9999'));const next=trips.find(t=>t.start&&t.start>=today());if(next){const c=editorialCard('Nästa resa');c.classList.add('special-highlight');c.append(el('h2','',next.name),el('p','',short(next.start)));root.append(c);}root.append(btn('+ Ny resa',()=>tripEditor(null),'secondary-button'));for(const t of trips){const c=editorialCard(t.name);c.append(el('p','editorial-description',[t.start&&short(t.start),t.end&&short(t.end)].filter(Boolean).join(' – ')),btn('Redigera resa',()=>tripEditor(t),'editorial-link'));const items=tasks().filter(x=>x.tripId===t.id);const progress=el('progress');progress.max=Math.max(1,items.length);progress.value=items.filter(x=>x.completed).length;c.append(progress);for(const g of ['Bokningar','Packlista','Att göra på plats']){c.append(el('h4','editorial-label',g));const ul=el('ul','task-list');items.filter(x=>x.group===g&&visible(x)).forEach(x=>ul.append(row(x)));c.append(ul,btn('+ Lägg till',()=>modal(g,()=>{const input=specialField($('popupContent'),'Uppgift');$('popupFooter').append(btn('Spara',()=>{if(!input.value.trim())return;closeModal();change(()=>tasks().push(specialTask(input.value.trim(),'Resor',g,{tripId:t.id})),'Uppgift sparad');},'primary-button'));}),'editorial-link'));}root.append(c);}const other=tasks().filter(t=>t.category==='Resor'&&!t.tripId&&visible(t));if(other.length){const c=editorialCard('Övriga uppgifter');other.forEach(t=>c.append(row(t)));root.append(c);}}
const detail31=renderListDetail;renderListDetail=function(){if(!['Mat','Resor','Inköp'].includes(listId))return detail31();if(listId==='Inköp'){detail31();$('listDetailContent').prepend(groceryCard());return;}for(const id of ['listDetailHeader','listFilters','listDetailContent'])$(id).replaceChildren();const root=$('listDetailContent');listId==='Mat'?foodView(root):tripView(root);};
render();

/* 168. Version 3.2 – independent shopping and grouped routines */
if(!data.shopping32){const old=tasks().filter(t=>t.shoppingParent&&!Array.isArray(t.subtasks));const active=old.find(t=>!t.completed);for(const t of old)t.subtasks=[];if(active){const items=groceries();active.subtasks=items.map(t=>({id:uid(),text:t.text,completed:!!t.completed}));data.tasks=data.tasks.filter(t=>!items.includes(t));}data.shopping32=true;save();}
const detail32=renderListDetail;
function shoppingHistory(root){for(const done of [false,true]){const items=tasks().filter(t=>t.shoppingParent&&!!t.completed===done).sort((a,b)=>(a.startDate||'9999').localeCompare(b.startDate||'9999'));if(!items.length)continue;const c=editorialCard(done?'Inköpshistorik':'Planerade inköp');for(const t of items){c.append(el('p','editorial-description',label(t)||'Inget datum'),row(t));}root.append(c);}}
const groupModes32={};
function groupedRoutineView(root){const l=list(listId);if(!l)return;const id=listId;const all=listTasks(id);const period=id==='Ekonomi'?month(today()):week(today());const occurrences=all.filter(t=>t.repeat&&!t.habit).flatMap(t=>routinePeriods(t,...period).filter(p=>['done','current','overdue'].includes(routinePeriodStatus(t,p))).map(p=>({t,p})));const done=occurrences.filter(({t,p})=>isLogged(t,p.key)).length;const summary=editorialCard(id==='Ekonomi'?'Denna månaden':'Denna veckan');summary.classList.add('special-highlight');summary.append(el('p','',`${done} av ${occurrences.length} rutintillfällen`));const bar=el('progress');bar.max=Math.max(1,occurrences.length);bar.value=done;summary.append(bar);root.append(summary);const tabs=el('div','view-tabs');for(const mode of ['frequency','group']){tabs.append(btn(mode==='frequency'?'Frekvens':id==='Städning'?'Rum':'Kategori',()=>{groupModes32[id]=mode;render();},'view-tab '+((groupModes32[id]||'frequency')===mode?'active':'')));}root.append(tabs);const mode=groupModes32[id]||'frequency';const keys=mode==='frequency'?[...frequencies.map(f=>f[0]),'once']:[...(l.groups||[]),''];for(const key of keys){const items=all.filter(t=>mode==='frequency'?(t.repeat?repeatType(t):'once')===key:(t.group||'')===key);if(!items.length&&mode==='frequency')continue;const title=mode==='frequency'?(frequencies.find(f=>f[0]===key)?.[1]||'Engångsuppgifter'):(key||'Utan underkategori');const c=editorialCard(title);for(const t of items){if(!t.repeat||t.habit){if(visible(t))c.append(row(t));continue;}const ps=routinePeriods(t,today(),add(today(),35));const p=ps.find(p=>routinePeriodStatus(t,p)==='current')||ps.find(p=>routinePeriodStatus(t,p)==='upcoming');if(!p)continue;const status=routinePeriodStatus(t,p);const line=el('div','special-inline routine-list32');if(status==='upcoming')line.classList.add('future32');const check=btn(isLogged(t,p.key)?'✓':'',()=>toggleLog(t,p.key),'week-check');check.disabled=status==='upcoming';line.append(check,btn(t.text,()=>edit(t),'editorial-link'),el('span','editorial-description',mode==='frequency'?(t.group||''):frequencyLabel(t)));c.append(line);}c.append(btn('+ Lägg till',()=>create({category:id,group:mode==='group'?key:''}),'editorial-link'));root.append(c);}}
renderListDetail=function(){detail32();const root=$('listDetailContent');if(listId==='Inköp'){shoppingHistory(root);}if(['Städning','Skönhet','Ekonomi'].includes(listId)){root.replaceChildren();$('listFilters').replaceChildren();groupedRoutineView(root);}};
render();

/* 169. Version 3.3 – tracker details and routine overview */
let routineOverview33=true;
function trackerDetail33(t){
 const now=today(); modal(t.text,()=>{const root=$('popupContent');const summary=editorialCard(t.habit?'Registreringar':'Aktuell rutin');summary.classList.add('special-highlight');
 if(t.habit){const count=(a,b)=>dateArray(a,b).reduce((n,d)=>n+habitCount(t,d),0);const [a,b]=week(now);const target=habitTarget(t,a,b);summary.append(el('h2','',count(a,b)+' / '+(target||'–')),el('p','','Denna veckan'),btn('Registrera idag',()=>{closeModal();change(()=>setHabitCount(t,now,habitCount(t,now)+1),'Vana registrerad');},'secondary-button'));root.append(summary);const stats=editorialCard('Statistik');stats.append(el('p','','Denna månaden: '+count(...month(now))),el('p','','Detta året: '+count(...year(now))));root.append(stats);const history=editorialCard('Senaste åtta veckorna');for(let i=7;i>=0;i--){const [s,e]=week(add(now,-7*i));const n=count(s,e),goal=habitTarget(t,s,e);history.append(el('p','editorial-description',short(s)+' – '+short(e)+' · '+n+'/'+(goal||'–')));const bar=el('progress');bar.max=Math.max(1,goal||n);bar.value=n;history.append(bar);}root.append(history);
 }else{const p=routinePeriods(t,now,add(now,370)).find(p=>p.start<=now&&p.end>=now)||routinePeriods(t,now,add(now,370))[0];if(p){summary.append(el('p','',short(p.start)+' – '+short(p.end)),el('p','',isLogged(t,p.key)?'Avklarad':p.start>now?'Kommande':'Att göra'));if(p.start<=now)summary.append(btn(isLogged(t,p.key)?'Ångra avbockning':'Markera klar',()=>{closeModal();toggleLog(t,p.key);},'secondary-button'));}root.append(summary);const h=editorialCard('Årshistorik');for(const p of routinePeriods(t,...year(now)).filter(p=>p.start<=now&&routinePeriodStatus(t,p)!=='inactive').reverse().slice(0,30)){h.append(el('p','editorial-description',short(p.start)+' – '+short(p.end)+' · '+({done:'Avklarad',overdue:'Missad !',current:'Pågående'}[routinePeriodStatus(t,p)]||'Kommande')));}root.append(h);}
 const logs=editorialCard('Registreringshistorik');for(const [d,n] of Object.entries(t.logs||{}).filter(([d,n])=>n).sort((a,b)=>b[0].localeCompare(a[0])).slice(0,30))logs.append(el('p','editorial-description',d+(t.habit?' · '+Number(n):' · Avklarad')));root.append(logs);$('popupFooter').append(btn('Redigera inställningar',()=>edit(t),'primary-button'));});}
const habits33=renderHabits;renderHabits=function(){habits33();const items=habitTasks().filter(t=>!habitFilter||t.category===habitFilter);const buttons=$('habitTracker').querySelectorAll('.habit-name');buttons.forEach((b,i)=>{const t=items[i];if(t)b.onclick=()=>trackerDetail33(t);});const c=editorialCard('Mina vanor');for(const t of items)c.append(btn(t.text+' · Statistik',()=>trackerDetail33(t),'editorial-link'));$('habitExtraContent').append(c);};
const routines33=renderRoutines;renderRoutines=function(){const tabs=$('routinesView').querySelector('.tracker-tabs');tabs.replaceChildren(btn('Översikt',()=>{routineOverview33=true;render();},'view-tab '+(routineOverview33?'active':'')),btn('Årshistorik',()=>{routineOverview33=false;routinePeriod='year';render();},'view-tab '+(!routineOverview33?'active':'')));if(!routineOverview33){routines33();return;}for(const id of ['routineNavigation','routineFilters','routineGrouping','routineTracker','routineLegend'])$(id).replaceChildren();const root=$('routineTracker'),now=today(),[wa,wb]=week(now),[ma,mb]=month(now);const groups=[[],[],[],[],[]];const all=routineTasks();for(const t of all){const periods=routinePeriods(t,now,add(now,370)).filter(p=>routinePeriodStatus(t,p)!=='inactive');const p=periods.find(p=>p.start<=now&&p.end>=now)||periods.find(p=>p.start>now);if(!p)continue;const i=p.start<=now&&p.end===now?0:p.start<=now&&p.end<=wb?1:p.start>now&&p.start<=add(wb,7)?2:p.start<=mb?3:4;groups[i].push({t,p});}const occurrences=all.flatMap(t=>routinePeriods(t,ma,mb).filter(p=>p.start<=now&&routinePeriodStatus(t,p)!=='inactive').map(p=>({t,p})));const done=occurrences.filter(({t,p})=>isLogged(t,p.key)).length;const summary=editorialCard('Månadens framsteg');summary.classList.add('special-highlight');summary.append(el('h2','',done+' / '+occurrences.length));const bar=el('progress');bar.max=Math.max(1,occurrences.length);bar.value=done;summary.append(bar);root.append(summary);['Idag','Denna veckan','Nästa vecka','Denna månaden','Kommande'].forEach((name,i)=>{const c=editorialCard(name);for(const {t,p} of groups[i]){const line=el('div','special-inline routine-list32');if(p.start>now)line.classList.add('future32');const check=btn(isLogged(t,p.key)?'✓':'',()=>toggleLog(t,p.key),'week-check');check.disabled=p.start>now;line.append(check,btn(t.text,()=>trackerDetail33(t),'editorial-link'),el('span','editorial-description',list(t.category)?.name||''));c.append(line);}if(!groups[i].length)c.append(el('p','editorial-description','Inga rutiner'));root.append(c);});};
render();

/* 170. Version 3.4 – archive, search, trash and tracker controls */
const active34=t=>!t.archived34&&!t.paused34;
const planning34=planningItems;
planningItems=function(a,b){return planning34(a,b).filter(t=>active34(t)&&(!t.sourceId||active34(tasks().find(x=>x.id===t.sourceId)||{})));};
const change34=change;
change=function(fn,msg){return change34(()=>{const before=tasks().map(t=>JSON.parse(JSON.stringify(t)));fn();if(/borttag/i.test(msg||'')&&!/inköp|recept/i.test(msg||'')){const ids=new Set(tasks().map(t=>t.id));data.trash34 ||= [];for(const t of before)if(!ids.has(t.id))data.trash34.push({task:t,deleted:Date.now()});}},msg);};
function trash34(){data.trash34 ||= [];data.trash34=data.trash34.filter(x=>Date.now()-x.deleted<30*86400000);return data.trash34;}
function manage34(mode){modal(mode==='trash'?'Papperskorg':mode==='archive'?'Arkiv':'Pausade vanor och rutiner',()=>{const root=$('popupContent');const entries=mode==='trash'?trash34():tasks().filter(t=>mode==='archive'?t.archived34:t.paused34&&!t.archived34).map(task=>({task}));if(!entries.length)root.append(el('p','editorial-description','Inga uppgifter'));for(const entry of entries){const t=entry.task,c=editorialCard(t.text);if(mode==='trash')c.append(el('p','editorial-description','Raderas permanent om '+Math.max(0,Math.ceil(30-(Date.now()-entry.deleted)/86400000))+' dagar'));c.append(btn('Återställ',()=>{closeModal();change(()=>{if(mode==='trash'){if(!tasks().some(x=>x.id===t.id)){if(t.category&&!list(t.category))t.category='';tasks().push(t);}data.trash34=trash34().filter(x=>x!==entry);}else{delete t.archived34;delete t.paused34;}},'Uppgift återställd');},'secondary-button'));root.append(c);}});}
function search34(){modal('Sök',()=>{const root=$('popupContent'),input=specialField(root,'Sök uppgifter och listor',''),results=el('div');root.append(results);function update(){results.replaceChildren();const q=input.value.trim().toLocaleLowerCase('sv');if(!q)return;for(const l of data.lists.filter(l=>l.name.toLocaleLowerCase('sv').includes(q)))results.append(btn('Lista · '+l.name,()=>{closeModal();page='lists';listId=l.id;render();},'secondary-button'));for(const t of tasks().filter(t=>!t.archived34&&[t.text,t.comment,t.category,t.group].join(' ').toLocaleLowerCase('sv').includes(q)))results.append(btn(t.text,()=>{closeModal();t.habit||t.repeat?trackerDetail33(t):edit(t);},'editorial-link'));if(!results.children.length)results.append(el('p','editorial-description','Inga träffar'));}input.oninput=update;});}
function streak34(t){const g=t.goal||{},type=g.type;if(!['daily','weekdays','weekly','monthly'].includes(type))return null;const now=today(),start=t.createdAt||Object.keys(t.logs||{}).sort()[0]||now;let a=type==='weekly'?week(start)[0]:type==='monthly'?month(start)[0]:start;let run=0,best=0;for(let i=0;a<=now&&i<20000;i++){const b=type==='weekly'?week(a)[1]:type==='monthly'?month(a)[1]:a;const target=habitTarget(t,a,b);const n=dateArray(a,b>now?now:b).reduce((s,d)=>s+habitCount(t,d),0);if(target){if(n>=target){run++;best=Math.max(best,run);}else if(b<now)run=0;}a=add(b,1);}return {run,best,unit:type==='weekly'?'veckor':type==='monthly'?'månader':'dagar'};}
const tracker34=trackerDetail33;trackerDetail33=function(t){tracker34(t);const root=$('popupContent');if(t.habit){const s=streak34(t);if(s){const c=editorialCard('Sviter');c.append(el('p','','Nuvarande: '+s.run+' '+s.unit),el('p','','Längsta: '+s.best+' '+s.unit));root.append(c);}}else{const c=editorialCard('Underuppgifter');const p=routinePeriods(t,today(),add(today(),370)).find(p=>p.start<=today()&&p.end>=today());if(p){t.subtaskPeriods34 ||= {};const states=t.subtaskPeriods34[p.key]||{};for(const sub of t.subtasks||[]){const line=el('div','editorial-subtask');line.append(btn(states[sub.id]?'✓':'',()=>{change(()=>{t.subtaskPeriods34[p.key] ||= {};const v=t.subtaskPeriods34[p.key];v[sub.id]=!v[sub.id];if(t.subtasks.every(s=>v[s.id])){t.logs ||= {};t.logs[p.key]=true;}else if(t.logs)delete t.logs[p.key];},'Underuppgift uppdaterad');trackerDetail33(t);},'week-check'),el('span','',sub.text));c.append(line);}}c.append(btn('Redigera underuppgifter',()=>edit(t),'editorial-link'));root.append(c);}const c=editorialCard('Hantera');c.append(btn(t.paused34?'Återaktivera':'Pausa',()=>{closeModal();change(()=>t.paused34=!t.paused34,'Status uppdaterad');},'secondary-button'),btn(t.archived34?'Återställ från arkiv':'Arkivera',()=>{closeModal();change(()=>t.archived34=!t.archived34,'Arkiv uppdaterat');},'secondary-button'));root.append(c);};
const render34=render;render=function(){render34();const actions=document.querySelector('.header-actions');if(actions&&!$('search34')){const b=btn('',search34,'icon-button');b.id='search34';b.setAttribute('aria-label','Sök');b.append(icon('search'));actions.prepend(b);}if(page==='habits'||page==='routines'){const root=$(page==='habits'?'habitExtraContent':'routineTracker');if(root){const c=editorialCard('Hantera');c.append(btn('Pausade',()=>manage34('paused'),'editorial-link'),btn('Arkiv',()=>manage34('archive'),'editorial-link'));root.append(c);}}};
const settings34=settingsRender;settingsRender=function(){settings34();const c=editorialCard('Hantera uppgifter');c.append(btn('Papperskorg',()=>manage34('trash'),'secondary-button'),btn('Arkiv',()=>manage34('archive'),'secondary-button'),btn('Pausade vanor och rutiner',()=>manage34('paused'),'secondary-button'));$('settingsView').append(c);};
trash34();save();render();

/* 3.5 – tested registration and visual fixes, exports and vacation */
const renderRoutineFix341 = render;
render = function () {
 renderRoutineFix341();
 document.querySelectorAll('.week-check').forEach(check=>{if(check.textContent.trim()==='✓'){check.classList.add('checked');check.style.color='var(--white)';}});
};
const afterGroup342 = afterGroup;
afterGroup = function () {
 if(draft.habit || draft.repeat || birthday(draft)) return afterGroup342();
 modal('Ska uppgiften upprepas?',()=>options([['Ingen upprepning',()=>afterGroup342(),'minus'],...frequencies.map(([type,text])=>[text,()=>{draft.repeat=type;draft.habit=false;draft.repeatStart=draft.startDate||today();routineDateStep(readyStep);},'repeat'])]),()=>groupStep());
};
function csv35(name,rows){const cell=v=>'"'+String(v??'').replace(/^[=+\-@\t\r]/,"'$&").replace(/"/g,'""')+'"';const a=el('a');const url=URL.createObjectURL(new Blob(['\ufeff'+rows.map(r=>r.map(cell).join(';')).join('\r\n')],{type:'text/csv;charset=utf-8'}));a.href=url;a.download=name+'-'+today()+'.csv';a.click();setTimeout(()=>URL.revokeObjectURL(url),2000);}
function vacation35(){modal('Semesterläge',()=>{const root=$('popupContent'),old=data.vacation35||{},a=el('input'),b=el('input');a.type=b.type='date';a.value=old.start||today();b.value=old.end||today();root.append(el('p','','Från och med'),a,el('p','','Till och med'),b,el('p','','Välj vanor och rutiner som ska döljas i planeringen under perioden. Historiken behålls.'));const choices=[];for(const t of tasks().filter(t=>(t.habit||t.repeat)&&!t.archived34)){const label=el('label','editorial-setting'),c=el('input');c.type='checkbox';c.checked=(old.ids||[]).includes(t.id);label.append(el('span','',t.text),c);root.append(label);choices.push([t.id,c]);} $('popupFooter').append(btn('Spara semester',()=>{if(!a.value||!b.value||a.value>b.value){alert('Välj ett giltigt datumintervall.');return;}change(()=>{data.vacation35={start:a.value,end:b.value,ids:choices.filter(x=>x[1].checked).map(x=>x[0])};},'Semester sparad');closeModal();render();},'primary-button'),btn('Avsluta semesterläge',()=>{change(()=>delete data.vacation35,'Semesterläge avslutat');closeModal();render();},'secondary-button'));});}
const plan35=planningItems;planningItems=function(a,b){const v=data.vacation35;return plan35(a,b).filter(t=>!v||!t.sourceId||!v.ids.includes(t.sourceId)||t.completed||!(t.startDate>=v.start&&t.endDate<=v.end));};
const settings35=settingsRender;settingsRender=function(){settings35();const c=editorialCard('Semester och export');const v=data.vacation35;if(v)c.append(el('p','editorial-description',v.start+' – '+v.end));c.append(btn('Semesterläge',vacation35,'secondary-button'),btn('Exportera uppgifter (CSV)',()=>csv35('uppgifter',[['Uppgift','Kategori','Start','Slut','Klar','Typ'],...tasks().map(t=>[t.text,t.category,t.startDate,t.endDate,t.completed?'Ja':'Nej',t.habit?'Vana':t.repeat?'Rutin':'Uppgift'])]),'secondary-button'),btn('Exportera vanor och rutinhistorik (CSV)',()=>csv35('historik',[['Uppgift','Typ','Datum eller period','Registrering'],...tasks().filter(t=>t.habit||t.repeat).flatMap(t=>Object.entries(t.logs||{}).map(([k,n])=>[t.text,t.habit?'Vana':'Rutin',k,n]))]),'secondary-button'));$('settingsView').append(c);};
const detail35=trackerDetail33;trackerDetail33=function(t){detail35(t);if(!t.habit)return;const c=editorialCard('Måluppfyllelse'),now=today(),type=t.goal?.type;for(const [label,range] of [['Denna veckan',week(now)],['Denna månaden',month(now)]]){const [a,b]=range;const target=habitTarget(t,a,b),n=dateArray(a,now).reduce((sum,d)=>sum+habitCount(t,d),0);c.append(el('p','',label+': '+n+' / '+(target||'–')));if(target){const p=el('progress');p.max=target;p.value=Math.min(n,target);c.append(p);}}$('popupContent').append(c);};
render();

/* 3.6 – custom intervals and vacation-aware habit goals */
function customRepeat36(next,back){modal('Anpassad upprepning',()=>{const root=$('popupContent'),n=el('input'),u=el('select');n.type='number';n.min=1;n.max=365;n.value=draft.repeat?.count||4;for(const [v,s] of [['day','dagar'],['week','veckor'],['month','månader']]){const o=el('option','',s);o.value=v;u.append(o);}u.value=draft.repeat?.unit||'week';root.append(el('p','','Upprepa var'),n,u);$('popupFooter').append(btn('Fortsätt',()=>{const count=Number(n.value);if(!Number.isInteger(count)||count<1||count>365){alert('Ange ett heltal mellan 1 och 365.');return;}draft.repeat={type:'custom',count,unit:u.value};draft.habit=false;draft.repeatStart=draft.repeatStart||draft.startDate||today();routineDateStep(next);},'primary-button'));},back);}
const ag36=afterGroup;afterGroup=function(){if(draft.habit||draft.repeat||birthday(draft))return ag36();modal('Ska uppgiften upprepas?',()=>options([['Ingen upprepning',()=>afterGroup342(),'minus'],...frequencies.map(([type,text])=>[text,()=>{draft.repeat=type;draft.habit=false;draft.repeatStart=draft.startDate||today();routineDateStep(readyStep);},'repeat']),['Anpassad upprepning',()=>customRepeat36(readyStep,afterGroup),'repeat']]),groupStep);};
const rs36=repeatStep;repeatStep=function(returnTo=null){rs36(returnTo);$('popupFooter').prepend(btn('Anpassad upprepning',()=>customRepeat36(returnTo||readyStep,()=>repeatStep(returnTo)),'secondary-button'));};
const fl36=frequencyLabel;frequencyLabel=function(t){if(repeatType(t)!=='custom')return fl36(t);const {count,unit}=t.repeat;return 'Var '+count+' '+((count===1?{day:'dag',week:'vecka',month:'månad'}:{day:'dagar',week:'veckor',month:'månader'})[unit]||'dag');};
const rp36=routinePeriods;routinePeriods=function(t,a,b){if(repeatType(t)!=='custom')return rp36(t,a,b);const {count,unit}=t.repeat;const n=Math.max(1,Math.min(365,Number(count)||1)),base=t.repeatStart||t.createdAt||today();const d=parse(base);const at=i=>{if(unit!=='month')return add(base,i*n*(unit==='week'?7:1));const m=d.getMonth()+i*n;return date(new Date(d.getFullYear(),m,Math.min(d.getDate(),new Date(d.getFullYear(),m+1,0).getDate())));};const out=[];for(let i=0;i<100000;i++){const s=at(i);if(s>b)break;const e=t.repeatMode==='fixed'?s:add(at(i+1),-1);if(e>=a)out.push({start:s,end:e,key:s,label:short(s)});}return out;};
const plan36=planningItems;planningItems=function(a,b){const custom=tasks().filter(t=>t.repeat&&!t.habit&&repeatType(t)==='custom');const ids=new Set(custom.map(t=>t.id));const result=plan36(a,b).filter(o=>!ids.has(o.sourceId));for(const t of custom.filter(active34)){for(const p of routinePeriods(t,a,b)){const v=data.vacation35;if(v?.ids?.includes(t.id)&&p.start>=v.start&&p.end<=v.end&&!isLogged(t,p.key))continue;const type=t.repeatMode==='fixed'?'day':'range';result.push({...t,...preset(type,p.start,p.end),id:t.id+':'+p.key+':0',sourceId:t.id,occurrence:'routine',logKey:p.key,periodStart:p.start,periodEnd:p.end,slot:0,completed:isLogged(t,p.key),habit:false,repeat:false,rolloverCount:0,time:type==='day'?t.time:''});}}return result;};
const ht36=habitTarget;habitTarget=function(t,a,b){const v=data.vacation35,original=ht36(t,a,b);if(!v?.ids?.includes(t.id)||!original)return original;const dates=dateArray(a,b),active=dates.filter(d=>d<v.start||d>v.end);if(t.goal?.type==='weekdays')return active.filter(d=>(t.goal.days||[]).includes(parse(d).getDay())).length;return Math.ceil(original*active.length/Math.max(1,dates.length));};
render();
/* 3.7 – unified presentation and registration */
const weeksOpen37=new Map();
function grouped37(body,items){
 const groups=new Map();
 for(const t of items){if(t.occurrence==='habit'&&['week','month'].includes(t.dateType)){const k=t.sourceId+':'+t.logKey;if(!groups.has(k))groups.set(k,[]);groups.get(k).push(t);}else if(visible(t)){const r=row(t,true);if(t.dateType==='range')r.append(el('span','range37',short(t.startDate)+' – '+short(t.endDate)));body.append(r);}}
 for(const slots of groups.values()){if(!slots.some(visible))continue;const r=el('div','week-task habit37'),checks=el('div','checks37');for(const t of slots){const c=btn(t.completed?'✓':'',()=>completeRow(t),'week-check'+(t.completed?' checked':''));c.disabled=!t.completed&&t.startDate>today();c.setAttribute('aria-label',t.text+' tillfälle '+(t.slot+1));checks.append(c);}r.append(checks,btn(slots[0].text,()=>edit(tasks().find(t=>t.id===slots[0].sourceId)),'task-name-button week-task-text'),el('span','range37',slots.filter(t=>t.completed).length+'/'+slots.length));body.append(r);}
 if(!body.children.length)body.append(el('p','empty37','Klart!'));
}
function monthWeeks37(a,b){const c=editorialCard('Veckorna');for(let s=week(a)[0];s<=b;s=add(s,7)){const e=add(s,6),current=s<=today()&&e>=today(),items=planningItems(s,e).filter(t=>['week','range'].includes(t.dateType)&&overlap(t,s,e));const section=el('div','month-week37'+(current?' current37':''));Object.assign(section.dataset,{dropType:'week',start:s,end:e});const open=weeksOpen37.has(s)?weeksOpen37.get(s):current;const h=btn('',()=>{weeksOpen37.set(s,!open);render();},'week-head37');const label=el('span');label.append(el('strong','','Vecka '+isoWeekNumber(s)),el('small','',short(s)+' – '+short(e)));h.append(label,icon(open?'chevron-up':'chevron-down'));h.setAttribute('aria-expanded',String(open));section.append(h);if(open){const body=el('div','week-body37');grouped37(body,items);section.append(body);}c.append(section);}return c;}
const card37=card;card=function(title,items,p,compact=false){const c=card37(title,items,p,compact);if((p?.dateType==='week'||p?.dateType==='month')&&items.some(t=>t.occurrence==='habit')){const body=c.querySelector('.week-task-list,.month-detail-list');if(body){body.replaceChildren();grouped37(body,items);}}return c;};
const detail37=renderListDetail;renderListDetail=function(){detail37();if(listId!=='Hälsa')return;const [a,b]=week(today());let total=0,done=0;for(const t of tasks().filter(t=>t.category==='Hälsa'&&t.habit&&active34(t))){const n=habitTarget(t,a,b);total+=n;done+=Math.min(n,dateArray(a,b).reduce((sum,d)=>sum+habitCount(t,d),0));}const c=editorialCard('Veckans vanor');c.classList.add('dashboard-habits');c.append(el('p','',done+' av '+total+' vanetillfällen'));const bar=el('div','dashboard-bar'),fill=el('span');fill.style.width=(total?100*done/total:0)+'%';bar.append(fill);c.append(bar);$('listFilters').before(c);c.id='health37';};
const oldDetail37=renderListDetail;renderListDetail=function(){$('health37')?.remove();oldDetail37();};
const originalCreate37=create;
function taskEntry37(p={}){let names=[],chosen=[],when=Object.hasOwn(p,'dateType')?p:null;const start=()=>modal('Vad vill du göra?',()=>{const input=el('textarea');input.value=names.join(', ');appendEntryInput418(input);$('popupFooter').append(btn('Fortsätt',()=>{names=input.value.split(/[,\n]+/).map(x=>x.trim()).filter(Boolean);if(names.length)when?categories():dates();},'primary-button'));});
 const dates=()=>modal('När ska det göras?',()=>options([['Idag',()=>setDate(preset('day',today()))],['Imorgon',()=>setDate(preset('day',add(today(),1)))],['Valfritt datum',()=>calendarStep('Välj datum',d=>setDate(preset('day',d)),dates)],['Denna veckan',()=>setDate(preset('week',...week(today())))],['Denna månaden',()=>setDate(preset('month',...month(today())))],['Datumintervall',range],['Inget datum',()=>setDate(preset('none'))],['Spara som utkast',()=>saveDraftNames386(names,p.category||'',p.group||'')]]),start);
 const setDate=v=>{when=v;categories();};const range=()=>modal('Datumintervall',()=>{const a=el('input'),b=el('input');a.type=b.type='date';a.value=b.value=today();$('popupContent').append(a,b);$('popupFooter').append(btn('Fortsätt',()=>{if(a.value&&b.value>=a.value)setDate(preset('range',a.value,b.value));},'primary-button'));},dates);
 const categories=()=>{chosen=[];if(Object.hasOwn(p,'category'))return saveAll(names.map(()=>p.category));if(names.length===1)return pickCategory(0,false);modal('Välj kategori',()=>options([['Ingen kategori',()=>saveAll(names.map(()=>''))],['Samma kategori',()=>pickCategory(0,true)],['Individuella kategorier',()=>pickCategory(0,false)]]),start);};
 function pickCategory(i,same){modal(same?'Välj gemensam kategori':names[i],()=>{const next=cat=>{if(same)return saveAll(names.map(()=>cat));chosen[i]=cat;if(i+1===names.length)saveAll(chosen);else pickCategory(i+1,false);};options([['Ingen kategori',()=>next('')],...data.lists.filter(l=>!l.hidden&&!['Födelsedagar','Julklappar'].includes(l.id)).map(l=>[l.name,()=>next(l.id)])]);},categories);}
 function saveAll(cats){closeModal();change(()=>names.forEach((text,i)=>tasks().push({id:uid(),text,category:cats[i]||'',group:p.group||'',...preset(when.dateType,when.startDate,when.endDate),time:'',comment:'',completed:false,rolloverCount:0,habit:false,repeat:false,logs:{},createdAt:today()})),names.length+' uppgifter sparade');}
 start();}
create=function(p={}){if(p.habit||p.repeat||p.category==='Födelsedagar'||p.tripId)return originalCreate37(p);if(Object.keys(p).length)return taskEntry37(p);modal('Lägg till',()=>options([['Uppgift',()=>taskEntry37()],['Vana',()=>originalCreate37({habit:true})],['Rutin',()=>originalCreate37({repeat:'weekly'})],['Födelsedag',()=>addBirthday381()],['Utkast',()=>addDraft386()]]));};
openQuickPlanning=d=>taskEntry37(preset('day',d));openWeekPlanning=()=>taskEntry37(preset('week',...week(anchor)));
const render37=render;render=function(){render37();$('bulkCompleteButton').hidden=true;if(page==='dashboard')$('bulkEditButton').hidden=false;const empty=$('dayEmptyState');if(!empty.hidden){empty.replaceChildren(el('p','empty37','Klart!'));}for(const e of $('dashboardView').querySelectorAll('.editorial-description'))if(e.textContent==='Klart!')e.classList.add('empty37');};
$('bulkEditButton').onclick=()=>modal('Ändra',()=>options([['Redigera uppgifter',()=>bulk(false)],['Bocka av flera',()=>bulk(true)]]));
render();
/* 3.8 – flyttbara tillfällen, registrering på dashboard och presenter */
function movable38(t){
    if(!t||birthday(t)||t.completed)return false;
    if(t.occurrence==='habit'){
        const source=tasks().find(x=>x.id===t.sourceId);
        return ['weekly','monthly'].includes(source?.goal?.type);
    }
    return t.occurrence==='routine'||ordinary(t);
}

const planBefore38=planningItems;
function planning38(a,b,history=false){
    const base=planBefore38(a,b), ids=new Set(base.map(t=>t.id));
    // A routine retains its original log key, even if a single occurrence moves.
    for(const source of tasks().filter(t=>t.repeat&&!t.habit&&active34(t))){
        for(const [key,dest] of Object.entries(source.routineMoves38||{})){
            if(dest<a||dest>b)continue;
            const id=source.id+':'+key+':0';
            if(ids.has(id))continue;
            const original=planBefore38(key,key).find(t=>t.id===id);
            // Fixed weekdays may not occur on the first day of their period.
            const p=routinePeriods(source,key,key).find(x=>x.key===key);
            const o=original||(p&&planBefore38(p.start,p.end).find(t=>t.id===id));
            if(o){base.push(o);ids.add(id);}
        }
    }
    return base.flatMap(t=>{
        if(!t.occurrence)return [t];
        const source=tasks().find(s=>s.id===t.sourceId);
        if(!source)return [];
        if(t.occurrence==='routine'){
            const dest=source.routineMoves38?.[t.logKey];
            if(dest)t={...t,...preset('day',dest),time:source.time||''};
        }
        if(!overlap(t,a,b))return [];
        // Never carry missed daily/scheduled occurrences into the next day's to-do.
        // Historical registrations remain available via the trackers and dashboard.
        if(!history&&!t.completed&&t.endDate<today())return [];
        return [t];
    });
}
planningItems=(a,b)=>planning38(a,b,false);

dragItems=function(){
    if(page==='dashboard')return planningItems(dashboardDate,dashboardDate);
    if(page!=='planning')return tasks();
    const [a,b]=view==='day'?[anchor,anchor]:view==='week'?week(anchor):[week(month(anchor)[0])[0],week(month(anchor)[1])[1]];
    return planningItems(a,b);
};

const moveBefore38=moveTask;
moveTask=function(t,target,neighbor){
    if(!movable38(t))return;
    if(t.occurrence==='routine'){
        const source=tasks().find(x=>x.id===t.sourceId), type=target.dataset.dropType, day=target.dataset.start;
        if(!source)return;
        if(type==='day'&&day>=today()){
            if(planning38(day,day,true).some(o=>o.sourceId===source.id&&o.id!==t.id&&o.dateType==='day'&&o.startDate===day)){
                alert('Rutinen är redan planerad på det datumet.');return;
            }
            change(()=>{source.routineMoves38||={};source.routineMoves38[t.logKey]=day;},'Rutintillfälle flyttat');
        }else if(['week','month','range'].includes(type)&&day<=t.periodEnd&&target.dataset.end>=t.periodStart){
            change(()=>{delete source.routineMoves38?.[t.logKey];},'Rutintillfälle återställt');
        }else if(type!=='sort')alert('Välj ett datum idag eller framåt.');
        return;
    }
    moveBefore38(t,target,neighbor);
};

function moveMenu38(t){
    if(draftById386(t.id)){planDraftDates386([t.id],()=>draftActions386(t.id));return;}
    const flexible=t.occurrence==='habit', routine=t.occurrence==='routine';
    const min=flexible&&t.periodStart>today()?t.periodStart:today();
    const choose=d=>{
        if(flexible&&(d<t.periodStart||d>t.periodEnd)){alert('Välj en dag inom samma målperiod.');return;}
        if((flexible||routine)&&d<today()){alert('Välj idag eller ett senare datum.');return;}
        closeModal();moveTask(t,{dataset:{dropType:'day',start:d,end:d}});
    };
    modal('Flytta '+t.text,()=>{
        const entries=[['Idag',()=>choose(today())],['Imorgon',()=>choose(add(today(),1))],
            ['Valfritt datum',()=>calendarStep('Välj nytt datum',choose,()=>moveMenu38(t),t.startDate||today(),flexible||routine?min:'')]];
        if(flexible||routine){
            if(t.periodStart){entries.push(['Återställ till perioden',()=>{
                closeModal();const source=tasks().find(x=>x.id===t.sourceId);
                if(flexible)change(()=>{delete source.plannedSlots?.[t.logKey+':'+t.slot];},'Vanepass återställt');
                else change(()=>{delete source.routineMoves38?.[t.logKey];},'Rutintillfälle återställt');
            }]);}
        }else{
            for(const [label,type,range] of [['Denna veckan','week',week(today())],['Denna månaden','month',month(today())],['Utan datum','none',['','']]])entries.push([label,()=>{closeModal();moveTask(t,{dataset:{dropType:type,start:range[0],end:range[1]}});}]);
        }
        if(canCategorize413(t))entries.push(['Byt kategori',()=>categoryPicker413(t,()=>moveMenu38(t))]);
        options(entries);
    });
}
const rowBefore38=row;
row=function(t,compact=false){
    const r=rowBefore38(t,compact);
    if((page==='planning'||page==='dashboard'||page==='lists'&&canCategorize413(t))&&movable38(t)){
        r.dataset.dragTaskId=t.id;
        r.dataset.moveDirect384='true';
        const name = r.querySelector('.task-name-button');
        if(name) {
            name.title='Håll ned för att flytta uppgiften';
            name.setAttribute('aria-description','Håll ned och dra för att flytta. Håll ned och släpp för att välja datum eller kategori.');
        }
    }else if(t.occurrence){delete r.dataset.dragTaskId;}
    return r;
};
// Each weekly/monthly habit slot is now a separate draggable row (not a single grouped habit).
grouped37=function(body,items){
    for(const t of items.filter(visible)){
        const r=row(t,true);
        if(t.dateType==='range')r.append(el('span','range37',short(t.startDate)+' – '+short(t.endDate)));
        body.append(r);
    }
    if(!body.children.length)body.append(el('p','empty37','Klart!'));
};

// Dashboard habit summary: registration on the selected calendar date.
// The current week is displayed by default; choosing another date also switches its week.
function habitQuick38(t,d){
    const type=t.goal?.type, count=habitCount(t,d);
    const [a,b]=type==='monthly'?month(d):week(d);
    const target=habitTarget(t,a,b);
    const total=dateArray(a,b).reduce((sum,s)=>sum+habitCount(t,s),0);
    const daily=['daily','weekdays'].includes(type);
    const available=d<=today()&&(!t.createdAt||d>=t.createdAt)&&
        (type!=='weekdays'||(t.goal.days||[]).includes(parse(d).getDay()));
    const line=el('div','dashboard-habit-line habit-quick38');
    const check=btn(count?'✓':'',()=>{
        if(daily)change(()=>setHabitCount(t,d,count?0:1),count?'Registrering återställd':'Vana registrerad');
        else if(count)editHabitCount(t,d);
        else change(()=>setHabitCount(t,d,1),'Vana registrerad');
    },'week-check'+(count?' checked':''));
    check.disabled=!available;
    check.setAttribute('aria-label',t.text+' '+short(d));
    check.setAttribute('aria-pressed',String(!!count));
    const label=btn(t.text,()=>trackerDetail33(t),'editorial-link habit-quick-name38');
    line.append(check,label,el('span','habit-count38',total+'/'+(target||'–')));
    if(!daily&&count>0){const plus=btn('+',()=>change(()=>setHabitCount(t,d,habitCount(t,d)+1),'Vana registrerad'),'habit-plus38');plus.disabled=!available;plus.setAttribute('aria-label','Registrera ytterligare '+t.text+' '+short(d));line.append(plus);}
    const bar=el('div','dashboard-bar');const fill=el('span');fill.style.width=Math.min(100,target?100*total/target:0)+'%';bar.append(fill);
    return [line,bar];
}
function routineQuick38(d){
    const card=editorialCard('Rutiner');
    card.classList.add('dashboard-routines38');
    const items=planning38(d,d,true).filter(t=>t.occurrence==='routine'&&overlap(t,d,d)&&t.startDate<=d&&d<=t.endDate);
    for(const o of items){
        const t=tasks().find(x=>x.id===o.sourceId);if(!t)continue;
        const line=el('div','dashboard-habit-line habit-quick38');
        const done=isLogged(t,o.logKey);
        const c=btn(done?'✓':'',()=>change(()=>{t.logs||={};if(t.logs[o.logKey])delete t.logs[o.logKey];else t.logs[o.logKey]=true;},done?'Registrering återställd':'Rutin registrerad'),'week-check'+(done?' checked':''));
        c.disabled=d>today();c.setAttribute('aria-pressed',String(done));c.setAttribute('aria-label',t.text+' '+short(d));
        line.append(c,btn(t.text,()=>trackerDetail33(t),'editorial-link habit-quick-name38'));
        card.append(line);
    }
    if(!items.length)card.append(el('p','empty37','Inga rutiner'));
    return card;
}
const dashboardBefore38=dashboardRender;
dashboardRender=function(){
    dashboardBefore38();
    const grid=$('dashboardView').querySelector('.dashboard-grid');
    const habits=grid.querySelector('.dashboard-habits');
    if(habits){
        habits.replaceChildren(el('h3','editorial-label','Veckans vanor'));
        if(dashboardDate!==today())habits.append(el('p','editorial-description habit-date38',short(dashboardDate)));
        for(const t of tasks().filter(t=>t.habit&&active34(t)))habits.append(...habitQuick38(t,dashboardDate));
        if(habits.children.length===1)habits.append(el('p','habit-date38','Inga vanor'));
    }
    const order=prefs().widgets;
    if(order.includes('Rutiner')){
        const routineCard=routineQuick38(dashboardDate);
        const position=order.slice(0,order.indexOf('Rutiner')).filter(key=>['Dagens uppgifter','Månadskalender','Veckans vanor','Födelsedagar','Snabbplanering','Utkast'].includes(key)).length;
        grid.insertBefore(routineCard,grid.children[position]||null);
    }
    for(const b of grid.querySelectorAll('.dashboard-birthday .editorial-link')){
        const t=tasks().find(t=>birthday(t)&&t.text===b.textContent);
        if(t)b.onclick=()=>openBirthdayGifts38(t);
    }
    const todo=Array.from(grid.children).find(c=>c.querySelector('h3')?.textContent==='Att göra');
    if(todo?.querySelector('h3')?.textContent==='Att göra'){
        Object.assign(todo.dataset,{dropType:'day',start:dashboardDate,end:dashboardDate});
        todo.querySelectorAll('.editorial-description').forEach(e=>{if(e.textContent==='Klart!')e.classList.add('empty37');});
    }
};

// Presentidéer sparas separat i samma databas och visas inte som vanliga uppgifter.
const GIFT_LIST38='Julklappar';
let birthdayTab38='dates', giftYear38=Number(today().slice(0,4));
const openGifts38=new Set();
function ensureGifts38(){
    data.gifts38||={birthday:{},names:[],christmas:{}};
    const g=data.gifts38;g.birthday||={};g.names||=[];g.christmas||={};
    if(!g.routineWidgetInitialized){
        const widgets=prefs().widgets;
        if(!widgets.includes('Rutiner'))widgets.splice(Math.max(0,widgets.indexOf('Födelsedagar')+1),0,'Rutiner');
        g.routineWidgetInitialized=true;
    }
    if(!list(GIFT_LIST38))data.lists.push({id:GIFT_LIST38,name:GIFT_LIST38,icon:'gift',color:'#817569',groups:[]});
    return g;
}
function gifts38(kind,id,year=giftYear38){
    const g=ensureGifts38();
    const parent=kind==='birthday'?g.birthday:(g.christmas[year]||={});
    return parent[id]||=([]);
}
function giftPeople38(kind,year=giftYear38){
    if(kind==='birthday')return tasks().filter(t=>birthday(t)&&active34(t)).sort((a,b)=>a.text.localeCompare(b.text,'sv')).map(t=>({id:t.id,name:t.text,task:t}));
    const g=ensureGifts38();
    return g.names.filter(p=>!p.removed||g.christmas[year]?.[p.id]?.length).map(p=>({...p}));
}
function giftKey38(kind,id,year=giftYear38){return kind+':'+(kind==='christmas'?year+':':'')+id;}
function openBirthdayGifts38(t){
    birthdayTab38='gifts';openGifts38.add(giftKey38('birthday',t.id));openList('Födelsedagar');
}
function giftEditor38(kind,person,gift=null,year=giftYear38){
    modal(gift?'Redigera present':'Present till '+person.name,()=>{
        const root=$('popupContent');
        const name=specialField(root,'Presentidé',gift?.text||'');
        const price=specialField(root,'Pris (valfritt)',gift?.price||'','number');price.min=0;price.step='0.01';price.placeholder='kr';
        const link=specialField(root,'Länk (valfritt)',gift?.link||'','url');
        const note=specialField(root,'Anteckning (valfritt)',gift?.note||'','textarea');note.rows=2;
        $('popupFooter').append(btn('Spara',()=>{
            if(!name.value.trim())return;
            if(price.value&&(!Number.isFinite(Number(price.value))||Number(price.value)<0)){alert('Ange ett giltigt pris.');return;}
            if(link.value.trim()&&!/^https?:\/\//i.test(link.value.trim())){alert('Skriv en webbadress som börjar med https://.');return;}
            closeModal();
            change(()=>{
                const item={...gift,id:gift?.id||uid(),text:name.value.trim(),price:price.value,link:link.value.trim(),note:note.value.trim(),completed:!!gift?.completed};
                const items=gifts38(kind,person.id,year);
                const i=items.findIndex(x=>x.id===item.id);
                if(i<0)items.push(item);else items[i]=item;
            },'Present sparad');
        },'primary-button'));
        if(gift){
            $('popupFooter').append(btn('Ta bort present',()=>{
                if(!confirm('Ta bort presenten från listan? En eventuell planerad inköpsuppgift behålls.'))return;
                closeModal();change(()=>{const items=gifts38(kind,person.id,year);items.splice(items.findIndex(x=>x.id===gift.id),1);},'Present borttagen');
            },'secondary-button'));
        }
    });
}
function giftPurchase38(kind,person,gift,year){
    const existing=tasks().find(t=>t.id===gift.purchaseId);
    if(existing){edit(existing);return;}
    const make=when=>{
        closeModal();
        change(()=>{
            const t=specialTask('Köp '+gift.text+' till '+person.name,'','',when);
            t.completed=gift.completed;gift.purchaseId=t.id;tasks().push(t);
        },'Inköp planerat');
    };
    const screen=()=>modal('När ska presenten köpas?',()=>options([
        ['Idag',()=>make(preset('day',today()))],['Imorgon',()=>make(preset('day',add(today(),1)))],
        ['Valfritt datum',()=>calendarStep('Välj datum',d=>make(preset('day',d)),screen)],
        ['Inget datum',()=>make(preset('none'))]
    ]));
    screen();
}
function giftPersonEditor38(person=null){
    modal(person?'Redigera person':'Ny person',()=>{
        const name=specialField($('popupContent'),'Namn',person?.name||'');
        $('popupFooter').append(btn('Spara',()=>{
            if(!name.value.trim())return;
            closeModal();change(()=>{
                const names=ensureGifts38().names;
                if(person){const p=names.find(p=>p.id===person.id);if(p)p.name=name.value.trim();}
                else{const p={id:uid(),name:name.value.trim()};names.push(p);openGifts38.add(giftKey38('christmas',p.id));}
            },'Person sparad');
        },'primary-button'));
        if(person)$('popupFooter').append(btn(person.removed?'Visa personen igen':'Ta bort från kommande julklappslistor',()=>{
            closeModal();change(()=>{const p=ensureGifts38().names.find(p=>p.id===person.id);p.removed=!p.removed;},'Person uppdaterad');
        },'secondary-button'));
    });
}
function giftToggle38(gift){
    change(()=>{
        gift.completed=!gift.completed;
        const t=tasks().find(t=>t.id===gift.purchaseId);if(t)t.completed=gift.completed;
    },gift.completed?'Present återställd':'Present avklarad');
}
function giftOrder38(items,index,step){
    if(index+step<0||index+step>=items.length)return;
    change(()=>{[items[index],items[index+step]]=[items[index+step],items[index]];},'Ordning ändrad');
}
function giftCard38(kind,person,year){
    const items=gifts38(kind,person.id,year),key=giftKey38(kind,person.id,year);
    const open=openGifts38.has(key);
    const c=el('section','editorial-card gift38');
    const h=btn('',()=>{open?openGifts38.delete(key):openGifts38.add(key);render();},'gift38-header');
    const label=el('span','gift38-name',person.name);
    if(person.task?.startDate)label.append(el('small','',fmt(nextBirthday(person.task),{day:'numeric',month:'long'})));
    h.append(label,el('span','gift38-count',items.filter(x=>x.completed).length+'/'+items.length),icon(open?'chevron-up':'chevron-down'));
    h.setAttribute('aria-expanded',String(open));c.append(h);
    if(!open)return c;
    for(const [index,gift] of items.entries()){
        const line=el('div','gift38-row'+(gift.completed?' completed':''));
        const check=btn(gift.completed?'✓':'',()=>giftToggle38(gift),'week-check'+(gift.completed?' checked':''));
        check.setAttribute('aria-label','Bocka av '+gift.text);check.setAttribute('aria-pressed',String(gift.completed));
        const desc=el('div','gift38-desc');
        desc.append(btn(gift.text,()=>giftEditor38(kind,person,gift,year),'task-name-button task-text'));
        if(gift.price!=='')desc.append(el('small','editorial-description',Number(gift.price).toLocaleString('sv-SE')+' kr'));
        if(gift.note)desc.append(el('small','editorial-description',gift.note));
        const actions=el('div','gift38-actions');
        const more=btn('',()=>modal(gift.text,()=>{
            options([
                ['Redigera present',()=>giftEditor38(kind,person,gift,year)],
                [tasks().some(t=>t.id===gift.purchaseId)?'Visa planerat inköp':'Planera inköp',()=>giftPurchase38(kind,person,gift,year)],
                ...(index>0?[['Flytta upp',()=>{closeModal();giftOrder38(items,index,-1); }]]:[]),
                ...(index<items.length-1?[['Flytta ned',()=>{closeModal();giftOrder38(items,index,1); }]]:[])
            ]);
            if(/^https?:\/\//i.test(gift.link)){const a=el('a','editorial-link','Öppna länk');a.href=gift.link;a.target='_blank';a.rel='noopener noreferrer';$('popupContent').append(a);}
        }),'gift38-more');
        more.setAttribute('aria-label','Alternativ för '+gift.text);more.append(icon('ellipsis'));actions.append(more);
        line.append(check,desc,actions);c.append(line);
    }
    const footer=el('div','gift38-footer');
    footer.append(btn('+ Lägg till present',()=>giftEditor38(kind,person,null,year),'editorial-link'),
        btn('Redigera '+(kind==='birthday'?'födelsedag':'person'),()=>kind==='birthday'?edit(person.task):giftPersonEditor38(person),'editorial-link'));
    c.append(footer);return c;
}
function birthdayGiftView38(root){
    const people=giftPeople38('birthday');
    if(!people.length){root.append(el('p','empty37','Lägg till en födelsedag först.'));return;}
    for(const p of people)root.append(giftCard38('birthday',p,giftYear38));
}
function christmasView38(root){
    root.append(nav(String(giftYear38),n=>{giftYear38+=n;render();}));
    const people=giftPeople38('christmas',giftYear38);
    const c=el('section','editorial-card');
    const all=people.flatMap(p=>gifts38('christmas',p.id,giftYear38));
    c.append(el('p','editorial-description',all.filter(g=>g.completed).length+' av '+all.length+' presenter klara'));
    const price=all.reduce((total,g)=>total+(Number(g.price)||0),0);
    if(price)c.append(el('p','editorial-description','Planerat: '+price.toLocaleString('sv-SE')+' kr'));
    root.append(c);
    for(const p of people)root.append(giftCard38('christmas',p,giftYear38));
    root.append(btn('+ Lägg till person',()=>giftPersonEditor38(),'outline-button gift38-add'));
}
const detailBefore38=renderListDetail;
renderListDetail=function(){
    if(listId===GIFT_LIST38){
        for(const id of ['listDetailHeader','listFilters','listDetailContent'])$(id).replaceChildren();
        christmasView38($('listDetailContent'));return;
    }
    detailBefore38();
    if(listId!=='Födelsedagar')return;
    const root=$('listDetailContent'),tabs=el('div','view-tabs gift38-tabs');
    for(const [id,title] of [['dates','Födelsedagar'],['gifts','Presenter']]){
        tabs.append(btn(title,()=>{birthdayTab38=id;render();},'view-tab'+(birthdayTab38===id?' active':'')));
    }
    $('listDetailHeader').prepend(tabs);
    const section=$('listDetailHeader').querySelector('.section-heading');
    const addAction=btn('+ Lägg till födelsedag',addBirthday381,'list-add381');
    const label=section?.querySelector('.muted-text');
    if(label)label.replaceWith(addAction);
    else $('listDetailHeader').append(addAction);
    if(birthdayTab38==='gifts'){root.replaceChildren();birthdayGiftView38(root);return;}
    for(const t of giftPeople38('birthday').map(p=>p.task)){
        const r=Array.from(root.querySelectorAll('[data-id]')).find(e=>e.dataset.id===t.id);
        const name=r?.querySelector('.task-name-button');
        if(name)name.onclick=()=>openBirthdayGifts38(t);
    }
    const next=root.querySelector('.next-birthday-card .task-name-button');
    if(next){const t=giftPeople38('birthday').map(p=>p.task).find(t=>t.text===next.textContent);if(t)next.onclick=()=>openBirthdayGifts38(t);}
};
const changeBefore38=change;
change=function(fn,msg){
    return changeBefore38(()=>{
        fn();
        const g=data.gifts38;if(!g)return;
        const all=[...Object.values(g.birthday||{}).flat(),...Object.values(g.christmas||{}).flatMap(year=>Object.values(year).flat())];
        const byId=new Map(tasks().map(t=>[t.id,t]));
        for(const gift of all){const t=byId.get(gift.purchaseId);if(t)gift.completed=!!t.completed;}
    },msg);
};
const createBefore38=create;
create=function(p={}){
    if(p.category===GIFT_LIST38||(page==='lists'&&listId===GIFT_LIST38&&!Object.keys(p).length)){
        giftPersonEditor38();return;
    }
    if(page==='lists'&&listId==='Födelsedagar'&&!Object.keys(p).length){
        if(birthdayTab38==='gifts'){
            modal('Present till vem?',()=>options(giftPeople38('birthday').map(person=>[person.name,()=>giftEditor38('birthday',person)])));
        }else addBirthday381();
        return;
    }
    createBefore38(p);
};
const renderBefore38=render;
render=function(){
    ensureGifts38();
    renderBefore38();
    if(page==='lists'&&[GIFT_LIST38,'Födelsedagar'].includes(listId)){
        $('bulkEditButton').hidden=true;$('showCompletedButton').hidden=true;
    }
    icons();
};
// Keep the existing data key and a one-time pre-update copy.
if(!data.gifts38){
    try{localStorage.setItem('myTodoV2-before-v38',JSON.stringify(data));}catch(e){console.warn('Säkerhetskopia kunde inte sparas',e);}
}
ensureGifts38();save();render();

/* 3.8.1 – direktregistrering i listor och komplett redigeringsdialog */
function addBirthday381(){
    modal('Lägg till födelsedag',()=>{
        const root=$('popupContent');
        const name=el('input');name.placeholder='Personens namn';name.maxLength=100;
        name.setAttribute('aria-label','Personens namn');
        root.append(name);
        const fields=el('div','birthday-fields381');
        const day=el('select'),mo=el('select');
        day.setAttribute('aria-label','Dag');mo.setAttribute('aria-label','Månad');
        const todayDate=parse(today());
        for(let i=0;i<12;i++){
            const o=el('option','',cap(new Intl.DateTimeFormat('sv-SE',{month:'long'}).format(new Date(2000,i,1))));
            o.value=String(i);mo.append(o);
        }
        mo.value=String(todayDate.getMonth());
        const dayBox=el('label','birthday-field381'),monthBox=el('label','birthday-field381');
        dayBox.append(el('span','section-label','Dag'),day);
        monthBox.append(el('span','section-label','Månad'),mo);
        const year=el('input');year.type='number';year.inputMode='numeric';
        year.min='1900';year.max=String(todayDate.getFullYear());year.step='1';
        year.placeholder='Ex. 2001';year.setAttribute('aria-label','Födelseår (valfritt)');
        const yearBox=el('label','birthday-field381');yearBox.append(el('span','section-label','Födelseår (valfritt)'),year);
        function updateDays(){
            const prev=Number(day.value)||todayDate.getDate();
            const y=Number(year.value),validYear=Number.isInteger(y)&&y>=1900&&y<=todayDate.getFullYear();
            const count=new Date(validYear?y:2000,Number(mo.value)+1,0).getDate();
            day.replaceChildren();
            for(let i=1;i<=count;i++){const o=el('option','',String(i));o.value=String(i);day.append(o);}
            day.value=String(Math.min(prev,count));
        }
        mo.onchange=updateDays;year.onchange=updateDays;updateDays();
        fields.append(dayBox,monthBox);root.append(fields,yearBox,
            el('p','popup-subtitle','Födelsedagen upprepas automatiskt varje år.'));
        const error=el('p','birthday-error381');error.hidden=true;error.setAttribute('role','alert');root.append(error);
        const submit=()=>{
            const text=name.value.trim(),birthYear=Number(year.value);
            if(!text){error.textContent='Ange personens namn.';error.hidden=false;name.focus();return;}
            if(year.value&&(!Number.isInteger(birthYear)||birthYear<1900||birthYear>todayDate.getFullYear())){
                error.textContent='Ange ett giltigt födelseår.';error.hidden=false;year.focus();return;
            }
            const m=Number(mo.value),d=Number(day.value),ref=new Date(birthYear||2000,m,d);
            if(ref.getMonth()!==m||ref.getDate()!==d){
                error.textContent='Det här datumet finns inte under det valda året.';error.hidden=false;return;
            }
            const t=specialTask(text,'Födelsedagar','',{...preset('day',date(ref)),birthYear:birthYear||''});
            closeModal();
            birthdayTab38='dates';
            change(()=>tasks().push(t),'Födelsedag sparad');
        };
        $('popupFooter').append(btn('Spara födelsedag',submit,'primary-button'));
        name.onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();submit();}};
    });
}
function listAdd381(id){
    if(id===ALL_LIST){create({});return;}
    modal('Lägg till',()=>options([
        ['Uppgift',()=>create({category:id})],
        ['Vana',()=>create({category:id,habit:true})],
        ['Rutin',()=>create({category:id,repeat:'weekly'})]
    ]));
}
const detailBefore381=renderListDetail;
renderListDetail=function(){
    detailBefore381();
    const root=$('listDetailContent');
    if(listId===ALL_LIST){
        root.prepend(btn('+ Lägg till uppgift',()=>listAdd381(ALL_LIST),'list-add381'));
    }else if(['Städning','Skönhet','Ekonomi'].includes(listId)){
        // Always expose an add action even when the frequency tab is empty.
        const id=listId;
        root.prepend(btn('+ Lägg till',()=>listAdd381(id),'list-add381'));
    }
};
render();


/* 3.8.2 – samma diskreta lägg till-knapp på båda trackersidorna. */
$('addHabit382').onclick = () => create({habit: true, ...preset('none')});
$('addRoutine382').onclick = () => create({repeat: 'weekly', ...preset('none')});

/* 3.8.3 – redigering och inställningar under tre prickar */
const headerMenu383 = $('headerMenuPanel383');
const headerToggle383 = $('headerMenuButton383');
const headerMore383 = $('headerMore383');

function closeHeaderMenu383(restoreFocus = false) {
    headerMenu383.hidden = true;
    headerToggle383.removeAttribute('aria-expanded');
    if (restoreFocus && !headerMore383.hidden) headerToggle383.focus();
}
headerToggle383.onclick = () => {
    closeHeaderMenu383();
    $('settingsButton').click();
};

headerMenu383.addEventListener('click', event => {
    if (event.target.closest('.header-menu-option383')) closeHeaderMenu383();
}, true);
document.addEventListener('pointerdown', event => {
    if (!headerMenu383.hidden && !headerMore383.contains(event.target)) closeHeaderMenu383();
});
document.addEventListener('focusin', event => {
    if (!headerMenu383.hidden && !headerMore383.contains(event.target)) closeHeaderMenu383();
});
document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && !headerMenu383.hidden) {
        event.preventDefault();
        closeHeaderMenu383(true);
    }
});
const renderBefore383 = render;
render = function () {
    closeHeaderMenu383();
    renderBefore383();
    headerMore383.hidden = $('settingsButton').hidden && $('bulkEditButton').hidden;
};
render();

/* 3.8.5 – dagliga framsteg i månadskalendern */
function appendDayProgress385(cell,items,day) {
    // Match the actual day detail, excluding birthdays and period-flexible tasks.
    const planned=items.filter(t=>matches(t,day)&&!birthday(t));
    const total=planned.length;
    const done=planned.filter(t=>t.completed).length;
    cell.setAttribute('aria-label',full(day)+(total?' · '+done+' av '+total+' uppgifter klara':''));
    if(!total)return;
    const track=el('span','calendar-progress');
    const fill=el('span');
    fill.style.width=(100*done/total)+'%';
    track.setAttribute('aria-hidden','true');
    track.append(fill);
    cell.append(track);
}

/* 3.8.6 – Utkast: separat inkorg, konvertering och direktplanering */
function ensureDrafts386() {
    if(!Array.isArray(data.drafts386)) {
        data.drafts386=[];
        const widgets=prefs().widgets;
        if(!widgets.includes('Utkast'))widgets.push('Utkast');
    }
    return data.drafts386;
}
function drafts386(){return ensureDrafts386();}
function draftById386(id){return drafts386().find(t=>t.id===id);}
function draftCountText386(n){return n===1?'1 utkast':n+' utkast';}
function draftCategory386(t,category) {
    const next=category===null?t.category:category;
    const valid=next && list(next) && !['Födelsedagar','Julklappar','Aktiviteter'].includes(next)?next:'';
    return {category:valid,group:valid===t.category && list(valid)?.groups?.includes(t.group)?t.group:''};
}
function draftTask386(t) {
    const item=JSON.parse(JSON.stringify(t));
    return {...item,...preset('none'),time:'',habit:false,repeat:false,completed:false,rolloverCount:0};
}
function saveDraftNames386(names,category='',group=''){
    const clean=names.map(t=>t.trim()).filter(Boolean);
    if(!clean.length)return;
    const items=clean.map(text=>draftTask386(specialTask(text,category,group)));
    closeModal();
    change(()=>drafts386().push(...items),clean.length===1?'Utkast sparat':clean.length+' utkast sparade');
}
function addDraft386(){
    modal('Nytt utkast',()=>{
        const input=el('textarea');
        
        input.setAttribute('aria-label','Utkast');
        appendEntryInput418(input);
        $('popupFooter').append(btn('Spara',()=>{
            saveDraftNames386(input.value.split(/[,\n]+/));
        },'primary-button'));
    });
}
function canMoveToDraft386(t,id){
    const original=tasks().find(x=>x.id===id);
    return !!(original&&t&&ordinary(original)&&ordinary(t)&&!original.archived34&&!original.paused34);
}
function moveExistingToDraft386(){
    const id=editingId;
    if(!canMoveToDraft386(draft,id))return;
    const item=draftTask386({...draft,id});
    if(!item.text.trim())return;
    item.text=item.text.trim();
    const category=draftCategory386(item,null);
    Object.assign(item,category);
    closeModal();editingId=null;
    change(()=>{
        data.tasks=data.tasks.filter(t=>t.id!==id);
        data.drafts386=drafts386().filter(t=>t.id!==id);
        drafts386().push(item);
    },'Uppgift flyttad till utkast');
}
function editDraft386(id){
    const item=draftById386(id);
    if(!item)return;
    modal('Redigera utkast',()=>{
        const root=$('popupContent'),name=el('input');
        name.value=item.text;name.placeholder='Uppgift';name.setAttribute('aria-label','Uppgift');
        root.append(name);
        const category=draftCategorySelect386([id]);
        root.append(el('label','draft-label386','Kategori'),category);
        const note=el('textarea');note.value=item.comment||'';note.placeholder='Anteckning (valfritt)';
        note.setAttribute('aria-label','Anteckning');
        root.append(note);
        $('popupFooter').append(btn('Spara',()=>{
            if(!name.value.trim())return;
            const current=draftById386(id);if(!current)return;
            closeModal();
            change(()=>Object.assign(current,{text:name.value.trim(),comment:note.value.trim()},draftCategory386(current,readDraftCategory386(category))),'Utkast uppdaterat');
        },'primary-button'));
    },()=>draftActions386(id));
}
function draftCategorySelect386(ids){
    const select=el('select');select.setAttribute('aria-label','Kategori');
    for(const [value,text] of [['__keep386','Behåll kategori'],['','Ingen kategori'],...data.lists.filter(l=>!l.hidden&&!['Födelsedagar','Julklappar','Aktiviteter'].includes(l.id)).map(l=>[l.id,l.name])]){
        const option=el('option','',text);option.value=value;select.append(option);
    }
    const items=ids.map(draftById386).filter(Boolean);
    const cat=items[0]?.category;
    if(items.length===1 && cat && Array.from(select.options).some(o=>o.value===cat)){
        select.value='__keep386';
        select.options[0].textContent='Behåll '+(list(cat)?.name||cat);
    }else if(!items.some(t=>t.category)){
        select.value='';
    }else select.value='__keep386';
    return select;
}
function readDraftCategory386(select){return select.value==='__keep386'?null:select.value;}
function promoteDrafts386(ids,when,category=null){
    const wanted=new Set(ids);
    const items=drafts386().filter(t=>!t.completed&&wanted.has(t.id)&&!tasks().some(x=>x.id===t.id));
    if(!items.length)return;
    const created=items.map(t=>({...draftTask386(t),...draftCategory386(t,category),...when}));
    const moved=new Set(created.map(t=>t.id));
    if(draftMulti387){draftMulti387=false;draftSelection386().clear();}
    closeModal();
    change(()=>{
        tasks().push(...created);
        data.drafts386=drafts386().filter(t=>!moved.has(t.id));
    },created.length===1?'Uppgift planerad':created.length+' uppgifter planerade');
}
function planDraftCategory386(ids,when,previous){
    modal('Välj kategori',()=>{
        const select=draftCategorySelect386(ids);
        $('popupContent').append(select);
        $('popupFooter').append(btn('Planera',()=>promoteDrafts386(ids,when,readDraftCategory386(select)),'primary-button'));
    },previous);
}
function planDraftDates386(ids,previous=null){
    const again=()=>planDraftDates386(ids,previous);
    const choose=when=>planDraftCategory386(ids,when,again);
    modal(ids.length===1?'När ska uppgiften göras?':'Planera '+ids.length+' utkast',()=>{
        options([
            ['Idag',()=>choose(preset('day',today()))],
            ['Imorgon',()=>choose(preset('day',add(today(),1)))],
            ['Valfritt datum',()=>calendarStep('Välj datum',d=>choose(preset('day',d)),again)],
            ['Denna veckan',()=>choose(preset('week',...week(today())))],
            ['Denna månaden',()=>choose(preset('month',...month(today())))],
            ['Datumintervall',()=>modal('Datumintervall',()=>{
                const a=el('input'),b=el('input');a.type=b.type='date';a.value=b.value=today();
                a.setAttribute('aria-label','Från och med');b.setAttribute('aria-label','Till och med');
                $('popupContent').append(el('label','draft-label386','Från'),a,el('label','draft-label386','Till'),b);
                $('popupFooter').append(btn('Fortsätt',()=>{if(a.value&&b.value>=a.value)choose(preset('range',a.value,b.value));},'primary-button'));
            },again)],
            ['Flytta till uppgifter utan datum',()=>choose(preset('none'))]
        ]);
    },previous);
}
function trackerDraft386(id,kind){
    const item=draftById386(id);if(!item||item.completed)return;
    modal('Välj kategori',()=>{
        const select=draftCategorySelect386([id]);
        $('popupContent').append(select);
        $('popupFooter').append(btn('Fortsätt',()=>{
            const current=draftById386(id);if(!current||current.completed)return;
            registrationContext={category:current.category,group:current.group};
            editingId=null;
            draft={...draftTask386(current),...draftCategory386(current,readDraftCategory386(select)),fromDraft386:true,createdAt:today(),logs:{},habit:kind==='habit',repeat:kind==='routine'?'weekly':false};
            delete draft.repeatStart;
            // Save via the original registration form; cancellation leaves the draft in the inbox.
            if(kind==='habit')habitSettings(readyStep);
            else repeatStep(readyStep);
        },'primary-button'));
    },()=>draftActions386(id));
}
function trackerBack386(kind){
    if(!draft?.fromDraft386)return;
    const id=draft.id;
    back=()=>{draft=null;trackerDraft386(id,kind);};
    $('popupBack').hidden=false;
}
const habitSettingsBefore386=habitSettings;
habitSettings=function(returnTo=null){
    habitSettingsBefore386(returnTo);
    trackerBack386('habit');
};
const repeatStepBefore386=repeatStep;
repeatStep=function(returnTo=null){
    repeatStepBefore386(returnTo);
    if(draft?.fromDraft386){
        for(const b of $('popupFooter').querySelectorAll('button')){
            if(b.textContent==='Ingen upprepning')b.remove();
        }
        trackerBack386('routine');
    }
};
function draftActions386(id){
    const item=draftById386(id);if(!item)return;
    const again=()=>draftActions386(id);
    if(item.completed){
        modal(item.text,()=>options([
            ['Återställ utkast',()=>{closeModal();toggleDraftCompleted387(id);},'rotate-ccw'],
            ['Ta bort utkast',()=>{closeModal();change(()=>{data.drafts386=drafts386().filter(t=>t.id!==id);},'Utkast borttaget');},'trash-2']
        ]));
        return;
    }
    modal(item.text,()=>{
        options([
            ['Planera uppgift',()=>planDraftDates386([id],again),'calendar-days'],
            ['Gör till vana',()=>trackerDraft386(id,'habit'),'chart-no-axes-column'],
            ['Gör till rutin',()=>trackerDraft386(id,'routine'),'repeat'],
            ['Redigera utkast',()=>editDraft386(id),'pencil'],
            ['Ta bort utkast',()=>{
                closeModal();change(()=>{data.drafts386=drafts386().filter(t=>t.id!==id);},'Utkast borttaget');
            },'trash-2']
        ]);
    });
}
function draftSelection386(){
    // Selection belongs to the displayed view, not persistent application data.
    return draftSelectionState386 || (draftSelectionState386=new Set());
}
var draftSelectionState386;
var draftMulti387=false;
function toggleDraftCompleted387(id){
    const t=draftById386(id);
    if(!t)return;
    const wasCompleted=!!t.completed;
    draftSelection386().delete(id);
    change(()=>{
        t.completed=!wasCompleted;
        if(t.completed)t.completedAt387=today();
        else delete t.completedAt387;
    },wasCompleted?'Utkast återställt':'Utkast avklarat');
}
function draftRow386(item,selectable=false){
    const row=el('div','draft-row386'+(item.completed?' completed':''));
    const selecting=selectable&&draftMulti387&&!item.completed;
    const selected=draftSelection386();
    const checked=selecting?selected.has(item.id):!!item.completed;
    const c=btn(checked?'✓':'',()=>{
        if(selecting){
            selected.has(item.id)?selected.delete(item.id):selected.add(item.id);
            renderDrafts386();
        }else toggleDraftCompleted387(item.id);
    },'week-check'+(checked?' checked':'')+(selecting?' draft-select387':''));
    c.setAttribute('aria-label',(selecting?'Markera ':item.completed?'Återställ ':'Bocka av ')+item.text);
    c.setAttribute('aria-pressed',String(checked));
    row.append(c);
    const label=btn(item.text,()=>draftActions386(item.id),'task-name-button');
    label.setAttribute('aria-label',item.text+', alternativ');
    if(selectable && item.category) {
        const content=el('div','task-content');content.append(label,el('span','task-category',list(item.category)?.name||''));
        row.append(content);
    }else row.append(label);
    if(!item.completed&&!selecting){
        row.dataset.dragTaskId=item.id;
        row.dataset.moveDirect384='true';
        label.title='Håll ned och dra till en dag, eller tryck för alternativ';
    }
    return row;
}
function dashboardDraftCard386(){
    const card=el('section','editorial-card dashboard-drafts386');
    const items=drafts386().filter(t=>!t.completed);
    const title=btn('',openDrafts386,'draft-heading386');
    title.append(el('span','editorial-label','Utkast'),el('span','editorial-description',draftCountText386(items.length)),icon('chevron-right'));
    card.append(title);
    if(!items.length) card.append(el('p','editorial-description','Inga utkast'));
    for(const t of items.slice(0,draftsExpanded386?items.length:3))card.append(draftRow386(t));
    if(items.length>3)card.append(btn(draftsExpanded386?'Visa färre':'Visa alla '+items.length,()=>{
        draftsExpanded386=!draftsExpanded386;dashboardRender();icons();
    },'editorial-link draft-more386'));
    card.append(btn('+ Lägg till utkast',addDraft386,'list-add381'));
    return card;
}
var draftsExpanded386=false;
function openDrafts386(){
    view='drafts';
    navigateTo('planning');
}
function renderDrafts386(){
    const root=$('draftsView'),all=drafts386(),active=all.filter(t=>!t.completed),selected=draftSelection386();
    const completed=all.filter(t=>t.completed);
    const ids=new Set(active.map(t=>t.id));
    for(const id of selected)if(!ids.has(id))selected.delete(id);
    if(!active.length)draftMulti387=false;
    const items=completedPreference387('drafts')&&!draftMulti387?all:active;
    root.replaceChildren();
    const toolbar=el('div','draft-toolbar386');
    toolbar.append(btn('+ Lägg till utkast',addDraft386,'list-add381'));
    if(active.length)toolbar.append(btn(draftMulti387?'Avbryt':'Markera flera',()=>{
        draftMulti387=!draftMulti387;selected.clear();renderDrafts386();
    },'editorial-link'));
    root.append(toolbar);
    if(draftMulti387){
        root.append(btn(selected.size===active.length?'Avmarkera alla':'Markera alla',()=>{
            if(selected.size===active.length)selected.clear();else active.forEach(t=>selected.add(t.id));
            renderDrafts386();
        },'editorial-link draft-select-all387'));
    }
    if(!items.length)root.append(el('p','empty37',completed.length?'Inga öppna utkast':'Inga utkast ännu'));
    else{
        const card=el('section','editorial-card drafts-list386');
        items.forEach(item=>card.append(draftRow386(item,true)));
        root.append(card);
    }
    if(draftMulti387){
        const plan=btn(selected.size?'Planera '+selected.size+' '+(selected.size===1?'uppgift':'uppgifter'):'Planera uppgifter',()=>{
            if(selected.size)planDraftDates386(Array.from(selected));
        },'primary-button');
        plan.disabled=!selected.size;
        root.append(plan);
    }else if(completed.length){
        root.append(btn((completedPreference387('drafts')?'Dölj':'Visa')+' avklarade uppgifter',()=>{
            prefs().showCompletedDrafts387=!completedPreference387('drafts');
            save();renderDrafts386();
        },'show-completed-button draft-history387'));
    }
}
const renderPlanningBefore386=renderPlanning;
renderPlanning=function(){
    if(view!=='drafts'){
        draftMulti387=false;draftSelection386().clear();
        $('draftsView').hidden=true;$('draftsTab').classList.remove('active');
        $('draftsTab').setAttribute('aria-selected','false');
        renderPlanningBefore386();return;
    }
    for(const v of ['day','week','month']){$(v+'View').hidden=true;$(v+'Tab').classList.remove('active');}
    $('draftsTab').classList.add('active');$('draftsTab').setAttribute('aria-selected','true');
    $('draftsView').hidden=false;
    renderDrafts386();
};
$('draftsTab').onclick=()=>{view='drafts';showDone=false;render();window.scrollTo(0,0);};
const renderBefore386=render;
render=function(){
    renderBefore386();
    if(page==='planning'&&view==='drafts')$('showCompletedButton').hidden=true;
    if(page==='planning'&&view==='drafts')$('bulkEditButton').hidden=true;
    headerMore383.hidden=$('settingsButton').hidden&&$('bulkEditButton').hidden;
};
const createBefore386=create;
create=function(p={}){
    if(page==='planning'&&view==='drafts'&&!Object.keys(p).length){addDraft386();return;}
    createBefore386(p);
};
const dragItemsBefore386=dragItems;
dragItems=function(){
    if(page==='dashboard')return [...dragItemsBefore386(),...drafts386().filter(t=>!t.completed)];
    if(page==='planning'&&view==='drafts')return drafts386().filter(t=>!t.completed);
    return dragItemsBefore386();
};
const moveTaskBefore386=moveTask;
moveTask=function(t,target,neighbor){
    if(draftById386(t.id)){
        if(t.completed||draftById386(t.id).completed)return;
        const type=target.dataset.dropType,a=target.dataset.start||'',b=target.dataset.end||a;
        if(!['day','week','month','range','none'].includes(type))return;
        if(type!=='none'&&(!a||!b))return;
        if(page==='dashboard'&&type==='day'){dashboardDate=a;dashboardMonth=a;}
        promoteDrafts386([t.id],preset(type,a,b));
        return;
    }
    moveTaskBefore386(t,target,neighbor);
};
ensureDrafts386();save();render();

/* VERSION 4.0 – sammanhängande planering, glastema och gemensamma vanor. */
const widgetNames4=['Dagens uppgifter','Månadskalender','Veckans vanor','Månadens vanor','Födelsedagar','Att göra utan datum','Inköp utan datum','Steg','Mående','Dagens framsteg'];
const themes4={
 'Soft Taupe': ['#b2a194','#74665b','#39302a'],
 Espresso:['#a68a73','#665044','#30241f'],
 Monochrome:['#b8b8b8','#717171','#282828'],
 Lavender:['#b8abc4','#796a89','#382e43'],
 Sage:['#bac1af','#73806d','#303c2f'],
 Slate:['#afbdc8','#6c7d8c','#293640']
};
const viewNames4={todo:'Att göra',habit:'Vanor',week:'Veckoplanering',collection:'Samling',check:'Checklista',project:'Projekt',people:'Personer'};
function defaultViews4(l){
 const spec={Mat:[['week','Veckans mat'],['collection','Recept'],['check','Inköpslista']],Inköp:[['todo','Inköp'],['people','Presenter']],Födelsedagar:[['people','Födelsedagar']],Resor:[['project','Resor']],Projekt:[['project','Projekt']]};
 return (spec[l.id]||[['todo','Att göra'],['habit','Vanor']]).map(([type,name])=>({type,name}));
}
function migrateWellness420(){
 const p=prefs();
 p.language420=p.language420==='en'?'en':'sv';
 const goal=Number(p.stepGoal420);p.stepGoal420=Number.isInteger(goal)&&goal>=1&&goal<=100000?goal:10000;
 data.wellness420||={};
 if(!data.wellness420.steps||typeof data.wellness420.steps!=='object'||Array.isArray(data.wellness420.steps))data.wellness420.steps={};
 if(!data.wellness420.moods||typeof data.wellness420.moods!=='object'||Array.isArray(data.wellness420.moods))data.wellness420.moods={};
 if(!p.dashboard420Migrated){
  p.widgets4=[...new Set([...(p.widgets4||[]),'Steg','Mående'])].filter(k=>widgetNames4.includes(k));
  p.dashboard420Migrated=true;
 }
}
const migrationOld4=migrateEditorial;
function migrate4(){
 const p=prefs();
 p.appearance4||={mode:'Mörkt',material:'Glas',transparency:64,background:'Tonad',font:p.font==='Modern'?'Modern':'Cormorant Garamond',size:p.size||'Standard'};
 p.widgets4||=widgetNames4.filter(k=>k==='Att göra utan datum'||k==='Inköp utan datum'||(p.widgets||[]).includes(k));
 migrateWellness420();
 if(!p.dashboardMonth426Migrated){p.widgets4=[...new Set([...p.widgets4,'Månadens vanor'])];p.dashboardMonth426Migrated=true;}
 p.birthdayDays4??=21;p.hideEmpty4??=true;p.weekNumbers4??=true;p.dayProgress4??=true;p.todayRing4??=true;
 p.rollover4??=p.rollover===false?'original':'today';
 if(p.start==='routines')p.start='habits';
 for(const item of drafts386()){
   if(!tasks().some(t=>t.id===item.id))tasks().push({...item,...preset('none')});
 }
 data.drafts386=[];
 ensureGifts38();
 const christmas=list('Julklappar');if(christmas)christmas.hidden=true;
 // Keep the original Christmas archive; mirror only once into the unified person collection.
 data.giftOnly4||=[];
 if(!data.giftsMigrated4){
  const g=ensureGifts38();
  for(const person of g.names){
    const same=tasks().find(t=>birthday(t)&&t.text.trim().toLocaleLowerCase('sv')===person.name.trim().toLocaleLowerCase('sv'));
    const id=same?.id||person.id;
    if(!same&&!data.giftOnly4.some(x=>x.id===id))data.giftOnly4.push({id,name:person.name});
    const dest=g.birthday[id]||=([]);
    for(const yr of Object.values(g.christmas))for(const item of yr[person.id]||[]){
     if(!dest.some(x=>x.id===item.id))dest.push({...item});
    }
  }
  data.giftsMigrated4=true;
 }
 if(!list('Projekt'))data.lists.push({id:'Projekt',name:'Projekt',groups:[],color:'#817569',icon:'folder'});
 if(!list('Platser')&&!data.lists.some(l=>String(l.name||'').toLowerCase()==='platser'))data.lists.push({id:'Platser',name:'Platser',groups:[],color:'#817569',icon:'plane',views4:[{type:'collection',name:'Platser'}]});
 for(const l of data.lists){if(!Array.isArray(l.groups))l.groups=[];if(!Array.isArray(l.views4)||!l.views4.length)l.views4=defaultViews4(l);}
 // The grocery group remains internal to Mat. Other purchases use editable groups.
 const shoppingList412=list('Inköp');
 if(shoppingList412){
  for(const v of shoppingList412.views4)if(v.type==='todo'&&v.name==='Önskelista')v.name='Inköp';
  if(!shoppingList412.purchaseGroups412){
   const aliases=new Map([['Hushåll','Hem'],['Skönhet & hygien','Skönhet'],['Önskelista','']]);
   const translate=group=>aliases.has(group)?aliases.get(group):group;
   const groups=shoppingList412.groups.map(translate).filter(Boolean);
   for(const g of ['Hem','Skönhet'])if(!groups.includes(g))groups.push(g);
   if(!groups.some(g=>!['Matvaror','Hem','Skönhet'].includes(g)))groups.push('Inredning','Kläder');
   for(const t of tasks().filter(t=>t.category==='Inköp')){
    t.group=translate(t.group)||'';
    if(t.group&&!groups.includes(t.group))groups.push(t.group);
   }
   shoppingList412.groups=[...new Set(['Matvaror',...groups])];
   shoppingList412.purchaseGroups412=true;
  }
 }
 for(const t of tasks()){
   if(t.habit&&t.goal?.type!=='none')t.showInPlanning=true;
   // Historical gift purchases used no category; retain IDs and completion.
   if(Object.values(data.gifts38.birthday).some(a=>a.some(g=>g.purchaseId===t.id)))t.category='Inköp';
 }
 data.collections4||={};data.weekPlans4||={};data.projects4||={};data.people4||={};data.checklists4||={};
 data.schemaVersion=4;
}
migrateEditorial=function(){migrationOld4();migrate4();};
migrate4();

const previousChange4=change;
// Keep the existing trash and gift synchronization wrappers, but suppress the undo banner.
change=function(fn,msg){previousChange4(fn,msg);clearTimeout(undoTimer);$('toastContainer').replaceChildren();};
const previousRollover4=rollover;
rollover=function(){
 const mode=prefs().rollover4;
 if(mode==='original')return false;
 if(mode==='undated'){
   let changed=false;
   for(const t of tasks())if(ordinary(t)&&active34(t)&&!t.noRollover&&!t.completed&&t.endDate&&t.endDate<today()){
    Object.assign(t,preset('none'));t.time='';changed=true;
   }
   return changed;
 }
 return previousRollover4();
};

const appearanceOld4=applyEditorial;
function colorMix4(a,b,n){
 const rgb=h=>h.replace('#','').match(/../g).map(x=>parseInt(x,16));
 const x=rgb(a),y=rgb(b);return '#'+x.map((v,i)=>Math.round(v+(y[i]-v)*n).toString(16).padStart(2,'0')).join('');
}
function appearance4(){
 const p=prefs(),a=p.appearance4;
 appearanceOld4();
 const colors=themes4[p.theme]||themes4['Soft Taupe'],[tint,middle,deep]=colors;
 const dark=a.mode==='Mörkt'||(a.mode==='System'&&matchMedia('(prefers-color-scheme: dark)').matches);
 const glass=a.material==='Glas';
 const root=document.documentElement;
 const bg=dark?colorMix4(deep,middle,.24):colorMix4(tint,'#f9f6f1',.58);
 const panel=dark?colorMix4(deep,middle,.46):colorMix4(tint,'#ffffff',.72);
 const secondary=dark?colorMix4(deep,middle,.58):colorMix4(tint,'#ffffff',.61);
 const ink=dark?'#f7f0e9':colorMix4(deep,'#161210',.2);
 const muted=dark?'#e1d4c8':colorMix4(deep,'#5c5148',.36);
 const accent=dark?colorMix4(tint,'#fff8ed',.28):colorMix4(deep,middle,.42);
 const edge=dark?colorMix4(panel,'#fff8ed',.25):colorMix4(panel,deep,.19);
 const opacity=1-Math.max(0,Math.min(90,Number(a.transparency)||0))/150;
 const vars={'--background':bg,'--white':panel,'--taupe':secondary,'--brown':accent,'--dark':ink,'--muted':muted,'--border':edge,'--light':secondary,
 '--nav-bg':panel,'--glass-panel4':glass?'color-mix(in srgb, '+panel+' '+Math.round(opacity*100)+'%, transparent)':panel,
 '--glass-alt4':glass?'color-mix(in srgb, '+secondary+' '+Math.round(opacity*100)+'%, transparent)':secondary,
 '--glass-edge4':glass?'color-mix(in srgb, '+edge+' 75%, transparent)':edge,
 '--glow4':dark?middle:colorMix4(tint,'#eee5db',.25),'--shadow4':deep,'--radius':glass?'16px':'9px',
 '--serif':a.font==='Modern'?'Manrope, Arial, sans-serif':a.font==='Libre Baskerville'?'Georgia, "Times New Roman", serif':'"Cormorant Garamond", Georgia, serif',
 '--body-font':'Manrope, -apple-system, Arial, sans-serif','--task-size':a.size==='Liten'?'11px':a.size==='Stor'?'15px':'13px'};
 for(const [k,v] of Object.entries(vars))root.style.setProperty(k,v);
 root.dataset.mode4=dark?'dark':'light';root.dataset.material4=glass?'glass':'classic';root.dataset.background4=a.background==='Enfärgad'?'solid':'gradient';
 root.style.colorScheme=dark?'dark':'light';
 document.querySelector('meta[name=theme-color]').content=bg;
}
applyEditorial=appearance4;
matchMedia('(prefers-color-scheme: dark)').addEventListener?.('change',()=>{if(prefs().appearance4.mode==='System')appearance4();});

const planOld4=planningItems;
// Always return a boolean: ordinary tasks often have no shoppingParent property.
const purchase4=t=>t.category==='Inköp'||Boolean(t.shoppingParent);
const grocery4=t=>t.category==='Inköp'&&t.group==='Matvaror'&&!t.shoppingParent;
const recurring4=t=>!!(t.habit||t.repeat||t.cycle4);
const undated4=()=>tasks().filter(t=>ordinary(t)&&!recurring4(t)&&!t.startDate&&!grocery4(t)&&!t.localOnly4&&active34(t));
const liveUndated4=()=>undated4().filter(t=>!t.completed||prefs().showCompletedDrafts387);
function yearsInterval409(type){
 const match=/^years-(\d+)$/.exec(type||'');
 const n=match?Number(match[1]):0;
 return n>=2&&n<=50?n:0;
}
function cycleActive409(type,d,base){
 const n=yearsInterval409(type);
 if(!n)return true;
 const elapsed=parse(d).getFullYear()-parse(base).getFullYear();
 return elapsed>=0&&elapsed%n===0;
}
function nextCycleYear409(type,d,base){
 const n=yearsInterval409(type),y=parse(d).getFullYear(),first=parse(base).getFullYear();
 const next=y<first?first:first+(Math.floor((y-first)/n)+1)*n;
 return date(new Date(next,0,1));
}
function cyclePeriod4(type,d,base=d){
 if(type==='daily')return [d,d];
 if(type==='weekly')return week(d);
 if(type==='biweekly'){
   const a=week(base)[0],n=Math.floor(diff(a,week(d)[0])/14),s=add(a,14*n);return [s,add(s,13)];
 }
 const size=yearsInterval409(type)?12:(({monthly:1,quarterly:3,'half-yearly':6,yearly:12})[type]||1);
 const x=parse(d),m=Math.floor(x.getMonth()/size)*size;
 return [date(new Date(x.getFullYear(),m,1)),date(new Date(x.getFullYear(),m+size,0))];
}
function cycleType4(t){return t.cycle4?.type||(t.habit?(t.goal?.type==='weekdays'?'daily':t.goal?.type):repeatType(t));}
function cycleStart4(t){return t.cycle4?.start||t.repeatStart||t.createdAt||t.startDate||today();}
function count4(t,a,b){
 if(b<a)return 0;
 if(t.cycle4||t.habit)return Object.entries(t.logs||{}).reduce((n,[k,v])=>n+(k>=a&&k<=b?Math.max(0,Number(v)||0):0),0);
 return routinePeriods(t,a,b).filter(p=>p.start>=a&&p.start<=b&&isLogged(t,p.key)).length;
}
// Calendar rules use local calendar dates, not elapsed milliseconds (DST-safe).
const weekdays424=['Söndag','Måndag','Tisdag','Onsdag','Torsdag','Fredag','Lördag'];
const ordinal424={1:'Första',2:'Andra',3:'Tredje',4:'Fjärde','-1':'Sista'};
function hasFixed424(t){return !!(t.cycle4?.schedule424?.length||(['weekly','biweekly'].includes(t.cycle4?.type)&&t.cycle4?.days?.length));}
function ruleDate424(rule,start){
 const x=parse(start),m=x.getMonth()+Number(rule.month||0),y=x.getFullYear();
 const last=new Date(y,m+1,0).getDate();
 if(rule.kind==='day')return date(new Date(y,m,rule.day===-1?last:Math.max(1,Math.min(last,Number(rule.day)||1))));
 const w=Number(rule.weekday),n=Number(rule.ordinal);
 if(n===-1){const end=new Date(y,m,last);return date(new Date(y,m,last-((end.getDay()-w+7)%7)));}
 const first=new Date(y,m,1);
 return date(new Date(y,m,1+(w-first.getDay()+7)%7+7*(n-1)));
}
function cyclePlan424(t,start,end){
 const c=t.cycle4,type=c.type,n=Math.max(1,Math.min(366,Math.floor(Number(c.count)||1)));
 const validStart=start<c.start?c.start:start;
 if(end<validStart||!cycleActive409(type,start,c.start)||(type==='daily'&&c.days?.length&&!c.days.includes(parse(start).getDay())))return [];
 let fixed=[];
 if(c.schedule424?.length)fixed=c.schedule424.map(rule=>ruleDate424(rule,start));
 else if(c.days?.length&&['weekly','biweekly'].includes(type))fixed=dateArray(start,add(start,6)).filter(d=>c.days.includes(parse(d).getDay()));
 const isFixed=hasFixed424(t);
 const slots=Array.from({length:n},(_,i)=>{
  const planned=t.plannedSlots?.[start+':'+i];
  const scheduled=planned>=validStart&&planned<=end?planned:type==='daily'?start:fixed[i];
  return {i,scheduled,start:validStart,end};
 }).filter(slot=>!isFixed||(slot.scheduled>=validStart&&slot.scheduled<=end));
 const logged=Object.keys(t.logs||{}).filter(d=>d>=validStart&&d<=end&&d<=today()).sort().flatMap(d=>Array(Math.min(n,habitCount(t,d))).fill(d)).slice(0,n);
 // Match exact dates first, then early/late registrations to remaining occurrences.
 for(const slot of slots){const ix=logged.indexOf(slot.scheduled);if(ix>=0)slot.logged=logged.splice(ix,1)[0];}
 for(const slot of slots.filter(s=>!s.logged&&!s.scheduled))slot.logged=logged.shift();
 // Prefer the planned week when a habit was logged on another day of that week.
 for(const d of logged){
  const remaining=slots.filter(s=>!s.logged);
  remaining.sort((a,b)=>{const [w,e]=week(d);const rank=s=>s.scheduled>=w&&s.scheduled<=e?0:1;return rank(a)-rank(b)||Math.abs(diff(d,a.scheduled))-Math.abs(diff(d,b.scheduled));});
  if(remaining.length)remaining[0].logged=d;
 }
 return slots;
}
function cyclePlans424(t,a,b){
 const c=t.cycle4,out=[];
 for(let start=cyclePeriod4(c.type,a,c.start)[0],guard=0;start<=b&&guard++<4000;){
  const end=cyclePeriod4(c.type,start,c.start)[1];
  out.push(...cyclePlan424(t,start,end).map(slot=>({...slot,key:start})));
  start=add(end,1);
 }
 return out;
}
function cycleSlots4(t,a,b){
 const c=t.cycle4,type=c.type,out=[];
 for(const slot of cyclePlans424(t,a,b)){
  const day=slot.logged||slot.scheduled||(type==='daily'?slot.key:null);
  const dt=day?'day':type==='weekly'||type==='biweekly'?'week':type==='monthly'?'month':'range';
  const x=day||slot.start,y=day||(type==='biweekly'?add(slot.key,6):slot.end);
  if(y<a||x>b||(!slot.logged&&y<today()))continue;
  const v=data.vacation35;if(v?.ids?.includes(t.id)&&x>=v.start&&y<=v.end&&!slot.logged)continue;
  out.push({...t,...preset(dt,x,y),id:t.id+':'+slot.key+':'+slot.i,sourceId:t.id,occurrence:'habit',logKey:slot.key,logDate:slot.logged,completed:!!slot.logged,habit:false,repeat:false,cycle4:undefined,rolloverCount:0,periodStart:slot.start,periodEnd:slot.end,slot:slot.i,time:''});
 }
 return out;
}
// Scheduled occurrences appear in the week of their planned date. Flexible long
// periods get a reminder during their final week, without inventing a fixed day.
function dashboardWeek424(t,wa,wb,d){
 const type=cycleType4(t);
 if(!t.cycle4||type==='daily'){
  if(cycleStart4(t)>d||!['daily','weekly','biweekly','weekdays'].includes(type))return null;
  const p=type==='biweekly'?cyclePeriod4(type,d,cycleStart4(t)):[wa,wb];
  if(type==='biweekly'&&p[0]!==wa)return null;
  const target=t.cycle4?target4(t,...p,false):t.habit?habitTarget(t,...p):1;
  return {target,n:Math.min(target,count4(t,...p)),daily:type==='daily'||type==='weekdays'};
 }
 const slots=cyclePlans424(t,wa,wb).filter(s=>{
  if(s.scheduled)return s.scheduled>=wa&&s.scheduled<=wb;
  if(type==='biweekly')return s.key>=wa&&s.key<=wb;
  if(type==='weekly')return s.start<=wb&&s.end>=wa;
  return s.end>=wa&&s.end<=wb;
 }).filter(s=>{const v=data.vacation35;const due=s.scheduled||s.end;return !(v?.ids?.includes(t.id)&&due>=v.start&&due<=v.end&&!s.logged);});
 if(!slots.length)return null;
 const n=slots.filter(s=>s.logged).length,available=slots.find(s=>!s.logged&&s.start<=d&&s.end>=d);
 const dates=[...new Set(slots.map(s=>s.scheduled).filter(Boolean))].sort();
 const next=slots.filter(s=>s.scheduled&&!s.logged).map(s=>s.scheduled).sort()[0]||dates[0];
 return {target:slots.length,n,daily:false,available,scheduled:next};
}
function monthHabitInfo426(t,a,b,d){
 const type=cycleType4(t);
 if(!['monthly','quarterly','half-yearly','yearly'].includes(type)&&!yearsInterval409(type))return null;
 const first=cycleStart4(t);
 if(first>b)return null;
 let slots;
 if(t.cycle4||t.habit){
  const source=t.cycle4?t:{...t,cycle4:{type,start:first,count:Number(t.goal?.count)||1,days:[]}};
  slots=cyclePlans424(source,a,b);
 }else{
  slots=routinePeriods(t,a,b).filter(p=>p.end>=first).map(p=>legacyRoutineSlot426(t,p,first));
 }
 slots=slots.filter(s=>s.scheduled?s.scheduled>=a&&s.scheduled<=b:s.end>=a&&s.end<=b).filter(s=>!vacationSlot426(t,s));
 if(!slots.length)return null;
 const n=slots.filter(s=>s.logged).length,available=slots.find(s=>!s.logged&&s.start<=d&&s.end>=d);
 const dates=slots.map(s=>s.scheduled).filter(Boolean).sort();
 const scheduled=slots.filter(s=>s.scheduled&&!s.logged).map(s=>s.scheduled).sort()[0]||dates[0];
 return {target:slots.length,n,daily:false,scheduled,available};
}
function dueLabel424(d){return fmt(d,{weekday:'short',day:'numeric',month:'short'}).replace(/\./g,'');}
function ruleLabel424(t){
 const rule=t.cycle4?.schedule424?.[0];
 if(rule&&t.cycle4.schedule424.length===1){
  const names=['söndagen','måndagen','tisdagen','onsdagen','torsdagen','fredagen','lördagen'];
  const label=rule.kind==='weekday'?ordinal424[rule.ordinal]+' '+names[rule.weekday]:rule.day===-1?'Sista dagen':'Den '+rule.day+':e';
  const m=cycleType4(t)==='monthly'?'':fmt(ruleDate424(rule,cyclePeriod4(cycleType4(t),today(),cycleStart4(t))[0]),{month:'short'}).replace('.','');
  return label+(m?' · '+m:'');
 }
 if(t.cycle4?.days?.length&&t.cycle4.days.length===1)return weekdays424[t.cycle4.days[0]];
 return '';
}
planningItems=function(a,b){
 const special=tasks().filter(t=>t.cycle4&&active34(t));
 const ids=new Set(special.map(t=>t.id));
 return [...planOld4(a,b).filter(t=>!ids.has(t.id)&&!ids.has(t.sourceId)&&!t.localOnly4&&!grocery4(t)),...special.flatMap(t=>cycleSlots4(t,a,b))];
};
const oldMovable4=movable38;
movable38=function(t){
 if(!t||t.completed||!active34(t)||birthday(t)||t.localOnly4)return false;
 if(habitDef416(t)||grocery4(t))return true;
 const s=t.sourceId&&tasks().find(x=>x.id===t.sourceId);
 if(s?.cycle4)return active34(s)&&s.cycle4.type!=='daily';
 return oldMovable4(t);
};
function canCategorize413(t){
 return !!t&&ordinary(t)&&!t.occurrence&&!recurring4(t)&&!t.completed&&active34(t)&&!grocery4(t)&&!t.shoppingParent&&!t.localOnly4;
}
function categoryGroups413(l){
 return (l?.groups||[]).filter(g=>l?.id!=='Inköp'||g!=='Matvaror');
}
function reorder416(arr,item,dest,placement='before'){
 if(item===dest||!arr.includes(item)||!dest||!arr.includes(dest))return;
 arr.splice(arr.indexOf(item),1);arr.splice(arr.indexOf(dest)+(placement==='after'?1:0),0,item);
}
function assignListGroup413(t,category,group='',neighbor,placement='before'){
 const current=tasks().find(x=>x.id===t?.id);
 if(!canCategorize413(current))return;
 const l=category?list(category):null;
 if(category&&(!l||l.hidden||!l.views4?.some(v=>v.type==='todo')||group&&!categoryGroups413(l).includes(group)))return;
 if(!category&&group)return;
 const candidates=tasks().filter(x=>(canCategorize413(x)||habitDef416(x))&&(x.category||'')===category&&(x.group||'')===group);
 const dest=candidates.find(x=>x.id===neighbor)||(placement==='end'?candidates.filter(x=>x!==current).at(-1):null);
 if(current.category===category&&(current.group||'')===group&&(!dest||dest===current))return;
 change(()=>{current.category=category;current.group=group;reorder416(tasks(),current,dest,placement==='end'?'after':placement);});
}
function categoryPicker413(t,previous=null){
 if(!canCategorize413(t))return;
 const choose=(category,group='')=>{closeModal();assignListGroup413(t,category,group);};
 const pickGroup=(l,backTo)=>modal('Vilken underkategori?',()=>options([
  ['Utan underkategori',()=>choose(l.id,'')],
  ...categoryGroups413(l).map(g=>[g,()=>choose(l.id,g)])
 ]),backTo);
 // An inköp belongs to the Inköp list; choose its subgroup directly rather than changing the task type.
 if(purchase4(t)&&list('Inköp')?.views4?.some(v=>v.type==='todo')&&!list('Inköp').hidden){pickGroup(list('Inköp'),previous);return;}
 const chooseList=()=>modal('Flytta till lista',()=>options([
  ['Utan kategori',()=>choose('','')],
  ...categories4().filter(l=>l.views4?.some(v=>v.type==='todo')).map(l=>[l.name,()=>categoryGroups413(l).length?pickGroup(l,chooseList):choose(l.id,'')])
 ]),previous);
 chooseList();
}
const oldMove4=moveTask;
function habitDef416(t){return !!t&&!t.occurrence&&recurring4(t)&&!birthday(t)&&active34(t)&&!t.completed;}
function plain416(t){return !!t&&!t.occurrence&&ordinary(t)&&!recurring4(t)&&!grocery4(t)&&!t.localOnly4&&active34(t)&&!t.completed;}
function canDrop416(t,target){
 if(!t||!target||!movable38(t))return false;
 const d=target.dataset,type=d.dropType,a=d.start||'',b=d.end||a;
 if(type==='habit-sort416')return habitDef416(t)&&(!d.habitFrequency416||cycleType4(t)===d.habitFrequency416)&&(!d.habitCategory416||t.category===d.habitCategory416);
 if(habitDef416(t)){
  if(type==='list-group413'){
   const cat=d.listCategory413||'',group=d.listGroup413||'',l=cat?list(cat):null;
   return (t.category||'')===cat&&(!cat?!group:!!l&&(!group||categoryGroups413(l).includes(group)));
  }
  return type==='list-picker413';
 }
 if(type==='list-picker413')return canCategorize413(t);
 if(type==='list-group413'){
  const l=list(d.listCategory413);
  if(!d.listCategory413)return canCategorize413(t)&&!t.category&&!d.listGroup413;
  return canCategorize413(t)&&t.category===d.listCategory413&&!!l&&(!d.listGroup413||categoryGroups413(l).includes(d.listGroup413));
 }
 if(type==='grocery-sort416')return grocery4(t);
 if(type==='scoped-sort416')return plain416(t)&&t[d.scopeField416]===d.scopeId416;
 if(type==='date-picker416')return plain416(t)||!!t.occurrence;
 if(type==='undated-nav416')return plain416(t)&&t.category!=='Aktiviteter';
 if(type==='dashboard-day416')return canDrop416(t,{dataset:{dropType:'day',start:today(),end:today()}});
 if(type==='sort')return plain416(t);
 if(!['none','day','week','month','range'].includes(type)||type!=='none'&&(!a||!b||b<a))return false;
 if(t.occurrence){
   const source=tasks().find(x=>x.id===t.sourceId);
   if(!source||!active34(source)||type==='none')return false;
   if(type==='day'){
    if(a<today()||a<cycleStart4(source))return false;
    if(t.occurrence==='habit')return a>=t.periodStart&&a<=t.periodEnd;
    return t.occurrence==='routine';
   }
   if(a>t.periodEnd||b<t.periodStart)return false;
   return source.cycle4||t.occurrence==='routine'||(type==='week'&&source.goal?.type==='weekly'||type==='month'&&source.goal?.type==='monthly')&&a===t.periodStart;
 }
 return plain416(t)&&(t.category!=='Aktiviteter'||type==='day')&&!(t.shoppingParent&&type==='none'&&d.purchase4==='no');
}
function dragMenu416(t){
 if(habitDef416(t)){trackerDetail4(t);return;}
 if(grocery4(t)){edit(t);return;}
 moveMenu38(t);
}
function assignHabitGroup426(t,category,group='',neighbor,placement='before'){
 if(!t||!recurring4(t)||birthday(t)||t.occurrence||!tasks().includes(t))return;
 const l=category?list(category):null;
 if(category&&(!l||l.hidden||!l.views4?.some(v=>['todo','habit'].includes(v.type))||group&&!categoryGroups413(l).includes(group)))return;
 if(!category&&group)return;
 const candidates=tasks().filter(x=>(canCategorize413(x)||habitDef416(x))&&(x.category||'')===category&&(x.group||'')===group);
 const dest=candidates.find(x=>x.id===neighbor)||(placement==='end'?candidates.filter(x=>x!==t).at(-1):null);
 change(()=>{t.category=category;t.group=group;reorder416(tasks(),t,dest,placement==='end'?'after':placement);});
}
function habitGroupPicker426(t,l,backTo){
 const choose=group=>{closeModal();assignHabitGroup426(t,l.id,group);};
 modal('Vilken underkategori?',()=>options([['Utan underkategori',()=>choose('')],...categoryGroups413(l).map(g=>[g,()=>choose(g)])]),backTo);
}
function habitCategory416(t,previous=null){
 const choose=category=>{closeModal();assignHabitGroup426(t,category,'');};
 const picker=()=>modal('Flytta vana till lista',()=>options([
  ['Utan kategori',()=>choose('')],
  ...categories4().filter(l=>l.views4?.some(v=>['todo','habit'].includes(v.type))).map(l=>[l.name,()=>categoryGroups413(l).length?habitGroupPicker426(t,l,picker):choose(l.id)])
 ]),previous);
 picker();
}
moveTask=function(t,target,neighbor,placement='before',sameCard=false){
 if(!canDrop416(t,target))return;
 const d=target.dataset,type=d.dropType,s=t.sourceId&&tasks().find(x=>x.id===t.sourceId);
 if(type==='list-picker413'){habitDef416(t)?habitCategory416(t):categoryPicker413(t);return;}
 if(type==='date-picker416'){moveMenu38(t);return;}
 if(type==='undated-nav416'){
  moveTask(t,{dataset:{dropType:'none',start:'',end:''}});
  view='drafts';navigateTo('planning');return;
 }
 if(type==='dashboard-day416'){
  moveTask(t,{dataset:{dropType:'day',start:today(),end:today()}});
  navigateTo('dashboard');return;
 }
 if(type==='list-group413'){(habitDef416(t)?assignHabitGroup426:assignListGroup413)(t,d.listCategory413,d.listGroup413||'',neighbor,placement);return;}
 const sort=filter=>{
   const candidates=tasks().filter(filter),dest=candidates.find(x=>x.id===neighbor)||(placement==='end'?candidates.filter(x=>x!==t).at(-1):null);
   if(dest&&dest!==t)change(()=>reorder416(tasks(),t,dest,placement==='end'?'after':placement));
 };
 if(type==='habit-sort416'){sort(x=>habitDef416(x)&&(!d.habitFrequency416||cycleType4(x)===d.habitFrequency416)&&(!d.habitCategory416||x.category===d.habitCategory416));return;}
 if(type==='grocery-sort416'){sort(x=>grocery4(x)&&active34(x)&&!x.completed);return;}
 if(type==='scoped-sort416'){sort(x=>plain416(x)&&x[d.scopeField416]===d.scopeId416);return;}
 if(s?.cycle4){
   const dest=d.start;
   if(type==='day')change(()=>{s.plannedSlots||={};s.plannedSlots[t.logKey+':'+t.slot]=dest;});
   else change(()=>delete s.plannedSlots?.[t.logKey+':'+t.slot]);
   if(page==='dashboard'&&type==='day'){dashboardDate=dest;dashboardMonth=dest;render();}
   if(page==='planning'&&view==='month'&&type==='day'){anchor=dest;selected=dest;render();}
   return;
 }
 if(t.occurrence){oldMove4(t,target,neighbor);if(type==='day'&&page==='planning'&&view==='month'){anchor=d.start;selected=d.start;render();}return;}
 if(type==='sort'){sort(x=>plain416(x)&&x.category===t.category);return;}
 const a=d.start||'',b=d.end||a;
 if(sameCard&&type==='week'&&['range','week'].includes(t.dateType)&&overlap(t,a,b)){sort(x=>plain416(x)&&['range','week'].includes(x.dateType)&&overlap(x,a,b));return;}
 if(sameCard&&type==='month'&&t.dateType==='month'&&overlap(t,a,b)){sort(x=>plain416(x)&&x.dateType==='month'&&overlap(x,a,b));return;}
 const categoryChanged=type==='none'&&Object.hasOwn(d,'purchase4')&&(d.purchase4==='yes')!==purchase4(t);
 const candidates=tasks().filter(x=>plain416(x)&&x.dateType===type&&x.startDate===a&&x.endDate===b&&(type!=='none'||purchase4(x)===(Object.hasOwn(d,'purchase4')?d.purchase4==='yes':purchase4(t))));
 const dest=candidates.find(x=>x.id===neighbor)||(placement==='end'?candidates.filter(x=>x!==t).at(-1):null);
 if(page==='dashboard'&&type==='day'){dashboardDate=a;dashboardMonth=a;}
 if(page==='planning'&&view==='month'&&type==='day'){anchor=a;selected=a;}
 change(()=>{
  Object.assign(t,preset(type,a,b),{time:type==='day'?t.time||'':''});
  if(categoryChanged){t.category=d.purchase4==='yes'?'Inköp':'';t.group='';}
  reorder416(tasks(),t,dest,placement==='end'?'after':placement);
 });
};
dragItems=function(){
 if(page==='dashboard'){const [a,b]=month(dashboardMonth);return [...new Map([...planningItems(week(a)[0],week(b)[1]),...planningItems(dashboardDate,dashboardDate),...liveUndated4(),...habits4()].map(t=>[t.id,t])).values()];}
 if(page==='planning'){
   if(view==='drafts')return liveUndated4();
   const [a,b]=view==='day'?[anchor,anchor]:view==='week'?week(anchor):[week(month(anchor)[0])[0],week(month(anchor)[1])[1]];
   return [...new Map([...planningItems(a,b),...liveUndated4()].map(t=>[t.id,t])).values()];
 }
 return tasks();
};

const rowBefore416=row;
row=function(t,compact=false){
 const r=rowBefore416(t,compact);
 if(movable38(t)&&(plain416(t)||t.occurrence||grocery4(t)||habitDef416(t))){
  r.dataset.dragTaskId=t.id;r.dataset.moveDirect384='true';
 }else{delete r.dataset.dragTaskId;delete r.dataset.moveDirect384;}
 return r;
};
function localPlus4(fn,label='Lägg till uppgift'){
 const b=btn('',fn,'local-plus4');b.append(icon('plus'));b.setAttribute('aria-label',label);return b;
}
// A clean right-aligned plus, in the same row as the relevant heading.
function headerPlus415(fn,label){
 const b=localPlus4(fn,label);b.classList.add('header-plus415');return b;
}
function cardPlus415(c,fn,label='Lägg till uppgift',heading=null){
 const h=heading||Array.from(c.children).find(n=>n.tagName==='H3');
 if(!h)throw new Error('Kortet saknar rubrik');
 const row=el('div','card-heading415');
 c.insertBefore(row,h);row.append(h,headerPlus415(fn,label));
 c.classList.add('has-header-plus415');
 return row;
}
function rows4(root,items,compact=false){for(const t of items)root.append(row(t,compact));}
function undatedCard4(buy,items=liveUndated4().filter(t=>purchase4(t)===buy)){
 const c=editorialCard(buy?'Inköp':'Att göra');c.classList.add('undated-panel4');
 Object.assign(c.dataset,{dropType:'none',start:'',end:'',purchase4:buy?'yes':'no'});
 const r=el('div','undated-rows4');rows4(r,items,true);c.append(r);
 cardPlus415(c,()=>taskEntry4({...preset('none'),...(buy?{category:'Inköp'}:{})}),buy?'Lägg till inköp':'Lägg till uppgift utan datum');
 return c;
}
function undatedSection4(){
 const s=el('section','undated-section4');s.append(el('h3','period-underline4','Utan datum'));
 const grid=el('div','undated-grid4');grid.append(undatedCard4(false),undatedCard4(true));s.append(grid);return s;
}
renderDrafts386=function(){const root=$('draftsView'),section=undatedSection4();section.querySelector('h3')?.remove();section.classList.add('standalone-undated401');root.replaceChildren(section);};
const oldDay4=renderDay;
renderDay=function(){
 oldDay4();
 const root=$('dayView'),paper=root.querySelector('.day-paper');
 root.querySelectorAll('.undated-section4,.local-plus4').forEach(x=>x.remove());
 Object.assign(paper.dataset,{dropType:'day',start:anchor,end:anchor});
 Object.assign($('taskList').dataset,{dropType:'day',start:anchor,end:anchor});
 const header=paper.querySelector('.day-paper-header');
 header.classList.add('day-heading415');header.append(headerPlus415(()=>taskEntry4(preset('day',anchor)),'Lägg till uppgift för vald dag'));
 paper.classList.add('has-header-plus415');
 $('quickAddButtons').hidden=true;root.append(undatedSection4());
};
const oldWeek4=renderWeek;
renderWeek=function(){
 oldWeek4();const root=$('weekView');root.querySelector('.undated-card')?.remove();$('planWeekButton')?.remove();
 root.append(undatedSection4());
};
const oldMonth4=renderMonth;
renderMonth=function(){
 oldMonth4();const root=$('monthView');const title=root.querySelector('.period-title');if(title){const m=month(anchor)[0];title.replaceChildren(heading4(fmt(m,{month:'long'}),m.slice(0,4)));}const cards=Array.from(root.children).filter(x=>x.classList.contains('editorial-card')||x.classList.contains('month-detail-card'));
 for(const c of cards)if(c.querySelector('h3')?.textContent==='Veckorna'||c.dataset.dropType==='none')c.remove();
 if(prefs().weekNumbers4){
  const grid=root.querySelector('.month-grid'),head=root.querySelector('.month-weekdays');grid.classList.add('weeknums4');head.classList.add('weeknums4');head.prepend(el('span'));
  for(const [i,cell] of Array.from(grid.children).entries())if(i%7===0)grid.insertBefore(el('span','calendar-weeknum4','V. '+isoWeekNumber(cell.dataset.start)),cell);
 }
 root.append(undatedSection4());
};
const dayProgressOld4=appendDayProgress385;
appendDayProgress385=function(cell,items,d){if(prefs().dayProgress4)dayProgressOld4(cell,items,d);};
function heading4(label,sub){
 const x=el('div','period-heading4');x.append(el('span','period-underline4',label));if(sub)x.append(el('small','',sub));return x;
}

function dashboardHabitCard426(title,relevant,getInfo,d,monthly=false){
 const habits=editorialCard(title);habits.classList.add('dashboard-habits401');
 habits.dataset.dropType='habit-sort416';
 for(const t of relevant){
  const info=getInfo(t);
  if(!info?.target)continue;
  const {target,n,daily,scheduled}=info;
  const marked=daily?(t.cycle4||t.habit?habitCount(t,d)>=Math.max(1,Number(t.cycle4?.count)||1):isLogged(t,d)):n>=target;
  // Dashboard shows outstanding habits only; logs remain in the tracker.
  if(marked)continue;
  if(daily&&((t.cycle4?.days?.length&&!t.cycle4.days.includes(parse(d).getDay()))||(t.goal?.type==='weekdays'&&!(t.goal.days||[]).includes(parse(d).getDay()))))continue;
  const check=btn(marked?'✓':'',()=>{
    if(d>today()||check.disabled)return;
    if(t.cycle4||t.habit){if(t.goal?.type==='weekdays'&&!(t.goal.days||[]).includes(parse(d).getDay()))return;change(()=>setHabitCount(t,d,daily&&marked?0:habitCount(t,d)+1));}
    else{const q=routinePeriods(t,d,d).find(x=>x.end>=d&&x.start<=d);if(q&&routinePeriodStatus(t,q)!=='inactive')toggleLog(t,q.key);}
  },'week-check'+(marked?' checked':''));
  check.disabled=d>today()||d<cycleStart4(t)||(!daily&&(n>=target||(t.cycle4||monthly)&&!info.available))||(t.goal?.type==='weekdays'&&!(t.goal.days||[]).includes(parse(d).getDay()));
  check.setAttribute('aria-label','Registrera '+t.text+' · '+short(d));check.setAttribute('aria-pressed',String(marked));
  const line=el('div','dashboard-habit-line');
  line.dataset.dragTaskId=t.id;line.dataset.moveDirect384='true';
  const name=btn(t.text,()=>trackerDetail4(t),'task-name-button');
  const label=scheduled?el('div','dashboard-habit-name424'):name;
  if(scheduled){
   const due=el('small','habit-due424',short(scheduled).replace(/\./g,''));
   due.setAttribute('title',dueLabel424(scheduled));due.setAttribute('aria-label',full(scheduled));
   label.append(name,due);
  }
  line.append(check,label,el('span','habit-count38',n+'/'+target));
  habits.append(line,progressBar4(n,target));
 }
 if(habits.children.length===1){if(prefs().hideEmpty4)return null;habits.append(el('p','empty37','Inga vanor'));}
 cardPlus415(habits,()=>taskEntry4({habit:true,...(monthly?{frequency415:'monthly'}:{})}),'Lägg till vana');return habits;
}

dashboardRender=function(){
 const root=$('dashboardView'),grid=el('div','dashboard-grid'),cards=new Map(),d=today();dashboardDate=d;
 const todo=editorialCard('Att göra');todo.classList.add('dashboard-todo401');const items=planningItems(d,d).filter(t=>matches(t,d)&&!birthday(t));
 Object.assign(todo.dataset,{dropType:'day',start:d,end:d});
 // A completed recurring occurrence is hidden from the dashboard's daily checklist too,
 // while ordinary completed tasks still follow the existing completion preference.
 const outstanding=items.filter(t=>visible(t)&&!(t.completed&&(t.occurrence==='habit'||t.occurrence==='routine')));
 const ul=el('ul','task-list dashboard-task-space420');rows4(ul,outstanding);todo.append(ul);
 if(!outstanding.length)todo.append(el('p','empty37','Klart!'));
 cardPlus415(todo,()=>taskEntry4(preset('day',d)),'Lägg till uppgift för vald dag');cards.set('Dagens uppgifter',todo);
 const cal=el('section','editorial-card dashboard-calendar'),[a,b]=month(dashboardMonth);
 const calHeader=el('div','dashboard-calendar-title420');
 const calLabel=btn(fmt(a,{month:'long'}),()=>openPlanning420('month',a),'dashboard-month405 card-link420');
 calLabel.setAttribute('aria-label',fmt(a,{month:'long'})+' · Månadsvy');
 calHeader.append(calLabel,el('small','year37',String(parse(a).getFullYear())));cal.append(calHeader);
 let swipe=null;
 const shift=n=>{const x=parse(a);dashboardMonth=date(new Date(x.getFullYear(),x.getMonth()+n,1));render();};
 cal.addEventListener('pointerdown',e=>{if(e.isPrimary===false||e.button!==0)return;swipe={x:e.clientX,y:e.clientY,id:e.pointerId};});
 cal.addEventListener('pointerup',e=>{if(!swipe||swipe.id!==e.pointerId)return;const x=e.clientX-swipe.x,y=e.clientY-swipe.y;swipe=null;if(Math.abs(x)>35&&Math.abs(x)>Math.abs(y)*1.3){e.preventDefault();shift(x<0?1:-1);}});
 cal.addEventListener('pointercancel',()=>{swipe=null;});
 cal.addEventListener('keydown',e=>{if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();shift(e.key==='ArrowLeft'?-1:1);}});
 const cg=el('div','dashboard-calendar-grid');for(const day of ['M','T','O','T','F','L','S'])cg.append(el('span','editorial-description',day));
 // Show only the full calendar weeks required for the selected month.
 for(let s=week(a)[0];s<=week(b)[1];s=add(s,1)){
  const date4=s,cell=btn('',()=>openPlanning420('day',date4),'dashboard-date');
  Object.assign(cell.dataset,{dropType:'day',start:s,end:s});
  const digitFrame409=el('span','dash-number4');
  digitFrame409.append(el('span','calendar-digit409',String(parse(s).getDate())));
  cell.append(digitFrame409);
  if(s<a||s>b)cell.classList.add('outside');
  if(s===today())cell.classList.add('today');
  if(s===d)cell.classList.add('chosen');
  cell.setAttribute('aria-label',full(s));cg.append(cell);
 }
 cal.append(cg);cards.set('Månadskalender',cal);
 const [wa,wb]=week(d),[ma,mb]=month(d);
 const relevant=tasks().filter(t=>recurring4(t)&&active34(t)&&!birthday(t));
 const habits=dashboardHabitCard426('Veckans vanor',relevant,t=>dashboardWeek424(t,wa,wb,d),d);
 const monthHabits=dashboardHabitCard426('Månadens vanor',relevant,t=>monthHabitInfo426(t,ma,mb,d),d,true);
 if(habits)cards.set('Veckans vanor',habits);
 if(monthHabits)cards.set('Månadens vanor',monthHabits);
 const birthdays=editorialCard('Födelsedagar');
 const upcoming=tasks().filter(t=>birthday(t)&&t.startDate&&active34(t)).map(t=>({t,d:nextBirthday(t)})).filter(x=>diff(today(),x.d)<=prefs().birthdayDays4).sort((a,b)=>a.d.localeCompare(b.d)).slice(0,2);
 for(const {t,d} of upcoming){
  const line=el('div','dashboard-birthday'),day=el('div','birthday-date');day.append(el('strong','',String(parse(d).getDate())),el('small','',fmt(d,{month:'short'}).replace('.','')));
  const info=el('div');info.append(btn(t.text,()=>openBirthdayGifts38(t),'task-name-button'),el('div','editorial-description',birthdayCountdown403(d)));
  line.append(day,info);birthdays.append(line);
 }
 if(upcoming.length||!prefs().hideEmpty4){if(!upcoming.length)birthdays.append(el('p','empty37','Inga kommande födelsedagar'));cardPlus415(birthdays,addBirthday381,'Lägg till födelsedag');cards.set('Födelsedagar',birthdays);}
 for(const [key,buy] of [['Att göra utan datum',false],['Inköp utan datum',true]]){
  const items=liveUndated4().filter(t=>purchase4(t)===buy);
  {const c=undatedCard4(buy,items);cards.set(key,c);}
 }
 // The core cards have stable positions, while optional widgets flow independently.
 cards.set('Steg',stepCard420(false));cards.set('Mående',moodCard420(false));
 const prog=editorialCard('Dagens framsteg'),total=items.length,done=items.filter(t=>t.completed).length;
 prog.classList.add('daily-progress420');prog.append(ring420(total?Math.round(done/total*100):0,true));
 cards.set('Dagens framsteg',prog);
 function linkHeading(card,fn){const h=card?.querySelector('h3');if(!h)return;const label=h.textContent;h.replaceChildren(btn(label,fn,'card-link420'));}
 linkHeading(todo,()=>openPlanning420('day',today()));
 linkHeading(habits,()=>{statistics4=false;navigateTo('habits');});
 linkHeading(monthHabits,()=>{statistics4=false;navigateTo('habits');});
 linkHeading(birthdays,()=>openList('Födelsedagar'));
 linkHeading(prog,()=>openPlanning420('day',today()));
 linkHeading(cards.get('Att göra utan datum'),()=>{view='drafts';navigateTo('planning');});
 linkHeading(cards.get('Inköp utan datum'),()=>{view='drafts';navigateTo('planning');});
 const columns407=[el('div','dashboard-column407'),el('div','dashboard-column407')],undated=el('div','undated-grid4 dashboard-undated420');
 function place(key,where){
  if(!prefs().widgets4.includes(key)||!cards.has(key))return;
  const card=cards.get(key),body=el('div','dashboard-body405');
  for(const node of Array.from(card.children).slice(1))body.append(node);
  card.append(body);card.dataset.widget407=key;where.append(card);
 }
 place('Dagens uppgifter',columns407[0]);place('Veckans vanor',columns407[0]);place('Dagens framsteg',columns407[0]);
 place('Månadskalender',columns407[1]);place('Månadens vanor',columns407[1]);place('Födelsedagar',columns407[1]);place('Steg',columns407[1]);place('Mående',columns407[1]);
 place('Att göra utan datum',undated);place('Inköp utan datum',undated);
 grid.classList.add('dashboard-masonry407');grid.append(...columns407);root.replaceChildren(grid);
 if(undated.childElementCount){const section=el('section','dashboard-undated-section420'),h=el('h3','period-underline4');h.append(btn('Utan datum',()=>{view='drafts';navigateTo('planning');},'card-link420'));section.append(h,undated);root.append(section);}
 icons();
};
/* Registration: one question per popup; the list category determines a purchase. */
function categories4(){return data.lists.filter(l=>!l.hidden&&!['Födelsedagar','Julklappar','Aktiviteter'].includes(l.id));}
function dates4(title,callback,previous,allowCycle=false){
 const again=()=>dates4(title,callback,previous,allowCycle);
 modal(title,()=>options([
 ['Utan datum',()=>callback(preset('none'))],
 ['Idag',()=>callback(preset('day',today()))],['Imorgon',()=>callback(preset('day',add(today(),1)))],
 ['Denna veckan',()=>callback(preset('week',...week(today())))],['Denna månaden',()=>callback(preset('month',...month(today())))],
 ['Valfritt datum',()=>calendarStep('Välj datum',d=>callback(preset('day',d)),again)],
 ['Datumintervall',()=>modal('Datumintervall',()=>{
    const root=$('popupContent'),a=specialField(root,'Från',today(),'date'),b=specialField(root,'Till',today(),'date');
    $('popupFooter').append(btn('Fortsätt',()=>{if(a.value&&b.value>=a.value)callback(preset('range',a.value,b.value));},'primary-button'));
 },again)],
 ...(allowCycle?[['Återkommande vana',()=>callback({cycleRequest4:true})]]:[])
 ]),previous);
}
const freqNames4={daily:'Dagligen',weekly:'Varje vecka',biweekly:'Varannan vecka',monthly:'Varje månad',quarterly:'Varje kvartal','half-yearly':'Varje halvår',yearly:'Varje år'};
for(let n=2;n<=50;n++)freqNames4['years-'+n]=({2:'Vartannat år',3:'Vart tredje år',4:'Vart fjärde år',5:'Vart femte år',6:'Vart sjätte år'})[n]||'Var '+n+':e år';
function cycleWizard4(item,done,previous,initialType=null,placementOnly=false){
 const types=Object.keys(freqNames4).filter(t=>!yearsInterval409(t)||yearsInterval409(t)<=3),c={...(item.cycle4||{}),type:item.cycle4?.type||'daily',count:item.cycle4?.count||1};
 const choose=type=>{c.type=type;c.count=type===item.cycle4?.type?item.cycle4.count||1:1;c.days=[];delete c.schedule424;if(type==='daily')start();else amount();};
 const customYears=()=>modal('Hur många år mellan tillfällena?',()=>{
  const number=specialField($('popupContent'),'Antal år',String(yearsInterval409(c.type)||4),'number');number.min='2';number.max='50';number.step='1';number.inputMode='numeric';
  const go=()=>{const n=Number(number.value);if(!Number.isInteger(n)||n<2||n>50){alert('Välj ett heltal mellan 2 och 50 år.');return;}choose('years-'+n);};
  number.onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();go();}};
  $('popupFooter').append(btn('Fortsätt',go,'primary-button'));
 },frequency);
 const frequency=()=>modal('Hur ofta?',()=>options([...types.map(type=>[freqNames4[type],()=>choose(type)]),['Annat årsintervall',customYears]]),previous);
 const amount=()=>modal('Hur många tillfällen?',()=>{
  options(Array.from({length:6},(_,i)=>[String(i+1)+(i?' tillfällen':' tillfälle'),()=>{c.count=i+1;placement();}]));
  const custom=specialField($('popupContent'),'Annat antal','','number');custom.min='1';custom.max='366';custom.inputMode='numeric';
  $('popupFooter').append(btn('Fortsätt',()=>{const n=Number(custom.value);if(Number.isInteger(n)&&n>=1&&n<=366){c.count=n;placement();}},'primary-button'));
 },frequency);
 const weekly=['weekly','biweekly'];
 const afterPlacement=()=>placementOnly?commitDate(c.start):start();
 const initialRules=item.cycle4?.schedule424||[];
 const fixedMonths=()=>c.type==='monthly'?1:c.type==='quarterly'?3:c.type==='half-yearly'?6:12;
 function scheduleSelect(root,label,choices,value,id){
  const caption=el('label','special-label',label),select=el('select','schedule-select424');
  select.id=id;caption.setAttribute('for',id);
  for(const [key,name] of choices){const op=el('option','',name);op.value=String(key);select.append(op);}
  select.value=String(value);root.append(caption,select);return select;
 }
 let rules=[];
 function scheduledRule(i){
  const old=rules[i]||initialRules[i]||{kind:'weekday',month:0,ordinal:-1,weekday:0,day:1};
  modal(c.count===1?'När i perioden?':'Tillfälle '+(i+1)+' av '+c.count,()=>{
   const root=$('popupContent'),m=fixedMonths();
   const monthNames=['Januari','Februari','Mars','April','Maj','Juni','Juli','Augusti','September','Oktober','November','December'];
   const months=Array.from({length:m},(_,n)=>[n,m===12?monthNames[n]:'Månad '+(n+1)]);
   const monthField=m>1?scheduleSelect(root,'Månad i perioden',months,old.month||0,'scheduleMonth424'):null;
   const kind=scheduleSelect(root,'Välj tidpunkt',[['weekday','Veckodag i månaden'],['day','Datum i månaden']],old.kind,'scheduleKind424');
   const fields=el('div','schedule-fields424');root.append(fields);
   let ordinal,day,weekday;
   const draw=()=>{
    fields.replaceChildren();
    if(kind.value==='weekday'){
     ordinal=scheduleSelect(fields,'Vilken vecka i månaden?',[[1,'Första'],[2,'Andra'],[3,'Tredje'],[4,'Fjärde'],[-1,'Sista']],old.ordinal??-1,'scheduleOrdinal424');
     weekday=scheduleSelect(fields,'Veckodag',[1,2,3,4,5,6,0].map(n=>[n,weekdays424[n]]),old.weekday??0,'scheduleWeekday424');
    }else{
     day=scheduleSelect(fields,'Datum',[[ -1,'Sista dagen'],...Array.from({length:31},(_,n)=>[n+1,String(n+1)])],old.day??1,'scheduleDay424');
     fields.append(el('small','editorial-description','Datum som saknas i en kortare månad blir månadens sista dag.'));
    }
   };kind.onchange=draw;draw();
   $('popupFooter').append(btn(i+1===c.count?'Fortsätt':'Nästa tillfälle',()=>{
    const r={kind:kind.value,month:Number(monthField?.value||0),...(kind.value==='weekday'?{ordinal:Number(ordinal.value),weekday:Number(weekday.value)}:{day:Number(day.value)})};
    if(rules.slice(0,i).some(x=>JSON.stringify(x)===JSON.stringify(r))){alert('Välj en annan tidpunkt för nästa tillfälle.');return;}
    rules[i]=r;
    if(i+1<c.count){scheduledRule(i+1);return;}
    c.days=[];c.schedule424=rules.slice(0,c.count);afterPlacement();
   },'primary-button'));
  },i?()=>scheduledRule(i-1):placement);
 }
 const placement=()=>{
  if(c.type==='daily'){afterPlacement();return;}
  if(weekly.includes(c.type)&&c.count>7){afterPlacement();return;}
  modal('Hur vill du planera?',()=>options([
   ['Flexibelt under perioden',()=>{c.days=[];delete c.schedule424;afterPlacement();}],
   ...(weekly.includes(c.type)?[['Specifika veckodagar',()=>modal('Välj veckodagar',()=>{
    const root=$('popupContent'),selected=new Set(item.cycle4?.type===c.type?item.cycle4?.days||[]:[]);
    [1,2,3,4,5,6,0].forEach(i=>{
     const l=el('label','editorial-setting'),x=el('input');x.type='checkbox';x.checked=selected.has(i);x.onchange=()=>{x.checked?selected.add(i):selected.delete(i);};l.append(el('span','',weekdays424[i]),x);root.append(l);
    });
    $('popupFooter').append(btn('Fortsätt',()=>{if(selected.size!==c.count){alert('Välj '+c.count+' veckodagar.');return;}c.days=[...selected];delete c.schedule424;afterPlacement();},'primary-button'));
   },placement)]]:(c.count<=fixedMonths()*31?[['Bestämda dagar i perioden',()=>{rules=[];scheduledRule(0);}]]:[]))
  ]),placementOnly?previous:amount);
 };
 const commitDate=d=>{c.start=d;done({...item,...preset('none'),cycle4:{...c},habit:true,repeat:false,showInPlanning:true,goal:{type:c.type,count:c.count},createdAt:item.createdAt||today(),logs:item.logs||{}});};
 const start=()=>{
  const now=today(),[a,b]=cyclePeriod4(c.type,now,now);
  const day=c.type==='daily',unit=yearsInterval409(c.type)?'året':({weekly:'veckan',biweekly:'veckan',monthly:'månaden',quarterly:'kvartalet','half-yearly':'halvåret',yearly:'året'})[c.type];
  const next=day?add(now,1):add(b,1);
  const commit=commitDate;
  modal('När ska vanan börja?',()=>options([
   ...(item.cycle4?.start?[['Behåll startdatum',()=>commit(item.cycle4.start)]]:[]),
   ...(yearsInterval409(c.type)?[['Från idag',()=>commit(now)]]:[]),
   [day?'Idag':c.type==='biweekly'||c.type==='weekly'?'Denna veckan':c.type==='monthly'?'Denna månaden':'Det här '+unit,()=>commit(day?now:a)],
   [day?'Imorgon':c.type==='biweekly'?'Nästa vecka':(c.type==='yearly'||yearsInterval409(c.type))?'Nästa år':'Nästa '+unit,()=>commit(c.type==='biweekly'?add(a,7):next)],
   ['Valfritt datum',()=>calendarStep('Välj startdatum',d=>commit(d),start)]
  ]),day?frequency:placement);
 };
 if(placementOnly)placement();else if(initialType&&Object.hasOwn(freqNames4,initialType))choose(initialType);else frequency();
}
function appendEntryInput418(input,habit=false){
 input.placeholder=habit?'Skriv en vana…':'Skriv en uppgift…';
 const hint=el('small','entry-hint418',habit?'Separera flera vanor med kommatecken':'Separera flera uppgifter med kommatecken');
 hint.id='entryHint418';
 input.setAttribute('aria-describedby',hint.id);
 $('popupContent').append(input,hint);
}
function taskEntry4(p={}){
 let names=[],items=[],index=0;
 const nameScreen=()=>modal(p.habit?'Vad vill du göra regelbundet?':'Vad vill du göra?',()=>{
  const input=el('textarea','entry-name4');input.value=names.join(', ');input.rows=2;input.setAttribute('aria-label','Uppgiftens namn');input.autocapitalize='sentences';
  appendEntryInput418(input,p.habit);
  const go=()=>{names=input.value.split(/[,\n]+/).map(x=>x.trim()).filter(Boolean);if(!names.length)return;items=[];index=0;category();};
  input.onkeydown=e=>{if(e.key==='Enter'&&!e.shiftKey){e.preventDefault();go();}};
  $('popupFooter').append(btn('Fortsätt',go,'primary-button'));
  input.focus({preventScroll:true});
 });
 function category(){
  if(index>=names.length){closeModal();change(()=>tasks().push(...items),'Uppgift sparad');return;}
  if(Object.hasOwn(p,'category'))return group(p.category);
  modal(names.length>1?names[index]:'Vilken kategori?',()=>options([
   ['Utan kategori',()=>group('')],...categories4().sort((a,b)=>Number(b.id===p.defaultCategory)-Number(a.id===p.defaultCategory)).map(l=>[l.name,()=>group(l.id)])
  ]),nameScreen);
 }
 function group(cat){
  const groups=(list(cat)?.groups||[]).filter(g=>g!=='Matvaror');
  const previous=Object.hasOwn(p,'category')?nameScreen:category;
  const next=(g,backTo=previous)=>dateQuestion(specialTask(names[index],cat,g,{...(p.tripId?{tripId:p.tripId}:{}),...(p.projectId4?{projectId4:p.projectId4}:{}),...(p.personId4?{personId4:p.personId4}:{})}),backTo);
  if(Object.hasOwn(p,'group')&&cat===p.category)return next(p.group);
  if(!groups.length)return next('');
  const chooseGroup=()=>group(cat);
  modal('Vilken underkategori?',()=>options([['Utan underkategori',()=>next('',chooseGroup)],...groups.map(g=>[g,()=>next(g,chooseGroup)])]),previous);
 }
 function dateQuestion(item,previous){
  const finish=item=>{items.push(item);index++;category();};
  if(p.habit||p.repeat)return cycleWizard4(item,finish,previous,p.frequency415);
  if(Object.hasOwn(p,'dateType'))return finish({...item,...preset(p.dateType,p.startDate,p.endDate)});
  const chooseDate=()=>dateQuestion(item,previous);
  dates4('När ska det göras?',when=>when.cycleRequest4?cycleWizard4(item,finish,chooseDate):finish({...item,...when}),previous,true);
 }
 nameScreen();
}
const oldCreate4=create;
create=function(p={}){
 if(p.category==='Födelsedagar'||(page==='lists'&&listId==='Födelsedagar'&&!Object.keys(p).length)){addBirthday381();return;}
 taskEntry4(p);
};
const oldDetails4=details;
details=function(){
 oldDetails4();
 // Remove the obsolete separate-draft action; "Utan datum" uses the ordinary date field.
 for(const b of $('popupContent').querySelectorAll('button'))if(/utkast/i.test(b.textContent))b.remove();
};
const oldEdit4=edit;
edit=function(t){
 if(!t)return;
 if(t.cycle4){
   modal(t.text,()=>{
    options([['Redigera namn',()=>field('Namn',t.text,v=>{closeModal();change(()=>t.text=v);},()=>edit(t))],
      ['Ändra frekvens och start',()=>cycleWizard4(t,item=>{closeModal();change(()=>Object.assign(t,item));},()=>edit(t))],
      ...(cycleType4(t)!=='daily'&&!(['weekly','biweekly'].includes(cycleType4(t))&&t.cycle4.count>7)?[['Ändra planerade dagar',()=>cycleWizard4(t,item=>{closeModal();change(()=>Object.assign(t,item));},()=>edit(t),null,true)]]:[]),
      ['Kategori',()=>habitCategory416(t,()=>edit(t))],
      ...(categoryGroups413(list(t.category)).length?[['Underkategori',()=>habitGroupPicker426(t,list(t.category),()=>edit(t))]]:[]),
      ['Anteckning',()=>field('Anteckning',t.comment||'',v=>{closeModal();change(()=>t.comment=v);},()=>edit(t),true,true)],
      ['Statistik',()=>trackerDetail4(t)],
      [t.paused34?'Återaktivera':'Pausa',()=>{closeModal();change(()=>t.paused34=!t.paused34);}],
      [t.archived34?'Återställ från arkiv':'Arkivera',()=>{closeModal();change(()=>t.archived34=!t.archived34);}],
      ['Ta bort',()=>{if(confirm('Ta bort vanan och dess historik?')){closeModal();change(()=>data.tasks=data.tasks.filter(x=>x.id!==t.id),'Vana borttagen');}}]
    ]);
   });return;
 }
 oldEdit4(t);
 if(!recurring4(t)&&ordinary(t)){
  $('popupContent').append(btn('Gör till återkommande vana',()=>{
    const base=structuredClone(draft||t);
    cycleWizard4(base,item=>{closeModal();change(()=>Object.assign(t,item));},()=>edit(t));
  },'secondary-button'));
 }
};
const legacyHabitSettings4=habitSettings;
habitSettings=function(next=null){
 if(!draft)return;
 cycleWizard4(draft,item=>{draft=item;(next||readyStep)();},()=>oldDetails4());
};
const legacyDate4=dateStep;
dateStep=function(returnTo=null){
 if(!draft)return;
 dates4('När ska det göras?',when=>{
  if(when.cycleRequest4){cycleWizard4(draft,item=>{draft=item;(returnTo||readyStep)();},()=>dateStep(returnTo));return;}
  Object.assign(draft,when);if(when.dateType!=='day')draft.time='';
  (returnTo||readyStep)();
 },returnTo||details,true);
};

function progressBar4(done,total){const bar=el('div','progress-small4'),fill=el('span');fill.style.width=(total?Math.min(100,Math.max(0,100*done/total)):0)+'%';bar.append(fill);bar.setAttribute('role','progressbar');bar.setAttribute('aria-valuemin','0');bar.setAttribute('aria-valuemax','100');bar.setAttribute('aria-valuenow',String(total?Math.min(100,Math.round(100*done/total)):0));return bar;}
function target4(t,a,b,dueOnly=true){
 if(!t.cycle4){if(t.habit){const start=cycleStart4(t);if(b<start)return 0;const end=dueOnly&&b>today()?today():b;if(end<a||end<start)return 0;return habitTarget(t,a<start?start:a,end);}return routinePeriods(t,a,b).filter(p=>routinePeriodStatus(t,p)!=='inactive'&&(!dueOnly||p.start<=today())).length;}
 const c=t.cycle4;if(b<c.start||(dueOnly&&c.start>today()))return 0;
 if(hasFixed424(t))return cyclePlans424(t,a,b).filter(s=>s.scheduled>=a&&s.scheduled<=b&&(!dueOnly||s.scheduled<=today()||s.logged)).length;
 if(c.type==='biweekly')return cyclePlans424(t,a,b).filter(s=>{const target=s.scheduled||add(s.key,6);return target>=a&&target<=b&&(!dueOnly||(s.scheduled||s.start)<=today()||s.logged);}).length;
 let n=0;
 for(let s=cyclePeriod4(c.type,a,c.start)[0],i=0;s<=b&&i++<4000;){
  const end=cyclePeriod4(c.type,s,c.start)[1];
  if(end>=c.start&&cycleActive409(c.type,s,c.start)&&(!dueOnly||s<=today())&&(!c.days?.length||c.type!=='daily'||c.days.includes(parse(s).getDay())))n+=Number(c.count)||1;
  s=add(end,1);
 }
 return n;
}
function pct4(items,a,b,dueOnly=true){
 let total=0,done=0;
 for(const t of items){const target=target4(t,a,b,dueOnly);total+=target;done+=hasFixed424(t)||t.cycle4?.type==='biweekly'?cyclePlans424(t,a,b).filter(s=>s.logged&&(s.scheduled||add(s.key,6))>=a&&(s.scheduled||add(s.key,6))<=b).length:Math.min(target,count4(t,a,b));}
 return {total,done,pct:total?Math.round(done/total*100):0};
}
function habits4(cat){return tasks().filter(t=>recurring4(t)&&active34(t)&&!birthday(t)&&(!cat||t.category===cat));}
function currentProgress4(items){
 let n=0,d=0;
 for(const t of items){
   const type=cycleType4(t);
   if(!freqNames4[type])continue;
   const [a,b]=cyclePeriod4(type==='daily'?'weekly':type,today(),cycleStart4(t));
   const target=target4(t,a,b,true);
   n+=target;d+=hasFixed424(t)||t.cycle4?.type==='biweekly'?cyclePlans424(t,a,b).filter(s=>s.logged&&(s.scheduled||add(s.key,6))>=a&&(s.scheduled||add(s.key,6))<=b).length:Math.min(target,count4(t,a,b));
 }
 const c=el('div','overall-progress4');c.append(progressBar4(d,n),el('span','',n?Math.round(100*d/n)+'%':'–'));
 return c;
}
function dot4(t,d,key,done,disabled,fn,title=''){
 const x=btn(done?'✓':'',fn,'habit-dot4'+(done?' done':'')+(disabled?' future':''));
 x.disabled=disabled;x.setAttribute('aria-pressed',String(done));x.setAttribute('aria-label',t.text+' · '+(title||short(d)));return x;
}
function trackerCells4(t,type,ref=today()){
 const c=el('div','interval-cells4'),now=today(),start=cycleStart4(t),current=cyclePeriod4(type,ref,start)[0];
 const inactive=()=>{const dash=el('span','interval-inactive404','–');dash.setAttribute('aria-label','Inget tillfälle i perioden');return dash;};
 const cell=(label,focus,buttons)=>{const a=el('div','interval-cell4'),h=el('span','interval-label4'+(focus?' current':'') ,label);const ds=el('div','interval-dots4');ds.append(...buttons);a.append(h,ds);c.append(a);};
 if(type==='daily'){
  for(const [i,d] of dateArray(...week(ref)).entries()){
    const planned=d>=start&&(!(t.goal?.type==='weekdays')||(t.goal.days||[]).includes(parse(d).getDay()))&&(!t.cycle4?.days?.length||t.cycle4.days.includes(parse(d).getDay()));
    if(!planned){cell(['M','T','O','T','F','L','S'][i],false,[inactive()]);continue;}
    const valid=d<=now;
    const done=t.habit||t.cycle4?habitCount(t,d)>0:isLogged(t,d);
    cell(['M','T','O','T','F','L','S'][i],d===now,[dot4(t,d,d,done,!valid,()=>t.habit||t.cycle4?change(()=>setHabitCount(t,d,done?0:1)):toggleLog(t,d))]);
  }
  return c;
 }
 const intervals=[];
 if(type==='biweekly'||type==='weekly'){
  const ws=week(ref)[0];
  for(let i=0;i<2;i++){const a=add(ws,i*7),b=add(a,6);intervals.push([a,b,'V. '+isoWeekNumber(a)]);}
 }else{
  const [a,b]=cyclePeriod4(type,ref,start);
  const next=yearsInterval409(type)?nextCycleYear409(type,ref,start):add(b,1);const [x,y]=cyclePeriod4(type,next,start);
  const title=d=>type==='quarterly'?'Kv '+(Math.floor(parse(d).getMonth()/3)+1):type==='half-yearly'?(parse(d).getMonth()?'Jul–dec':'Jan–jun'):(type==='yearly'||yearsInterval409(type))?d.slice(0,4):fmt(d,{month:'short'}).replace('.','');
  intervals.push([a,b,title(a)],[x,y,title(x)]);
 }
 for(const [a,b,label] of intervals){
  if(hasFixed424(t)){
   const slots=cyclePlans424(t,a,b).filter(s=>s.scheduled>=a&&s.scheduled<=b).sort((x,y)=>x.scheduled.localeCompare(y.scheduled));
   const focus=a<=now&&b>=now;
   if(!slots.length){cell(label,focus,[inactive()]);continue;}
   const buttons=slots.slice(0,6).map(s=>{
    const filled=!!s.logged,disabled=!filled&&(s.start>now||s.scheduled>week(now)[1]||a>now);
    return dot4(t,s.scheduled,s.key,filled,disabled,()=>change(()=>{
     if(filled)setHabitCount(t,s.logged,habitCount(t,s.logged)-1);
     else{const day=now>s.end?s.end:now;if(day>=s.start)setHabitCount(t,day,habitCount(t,day)+1);}
    }),full(s.scheduled));
   });
   if(slots.length>6)buttons.push(btn('…',()=>trackerDetail4(t),'editorial-link'));
   cell(label,focus,buttons);continue;
  }
  // Biweekly flexible tasks occupy a two-week period, with one active anchor week.
  if(type==='biweekly'&&cyclePeriod4(type,a,start)[0]!==a){cell(label,a<=now&&b>=now,[inactive()]);continue;}
  const actualEnd=type==='biweekly'?add(a,13):b;
  if(actualEnd<start||!cycleActive409(type,a,start)){cell(label,a<=now&&b>=now,[inactive()]);continue;}
  const target=t.cycle4?Number(t.cycle4.count)||1:t.habit?Number(t.goal?.count)||1:1;
  const done=Math.min(target,count4(t,a<start?start:a,actualEnd));
  const buttons=[];
  for(let i=0;i<Math.min(target,6);i++){
   const filled=i<done,disabled=actualEnd<start||start>now||a>now||(!filled&&i>done);
   buttons.push(dot4(t,a,a,filled,disabled,()=>{
    if(t.cycle4||t.habit){
     if(filled){const dates=Object.keys(t.logs||{}).filter(d=>d>=a&&d<=actualEnd&&habitCount(t,d)>0).sort().reverse();if(dates[0])change(()=>setHabitCount(t,dates[0],habitCount(t,dates[0])-1));}
     else{const d=now>actualEnd?actualEnd:now;if(d>=start)change(()=>setHabitCount(t,d,habitCount(t,d)+1));}
    }else{const p=routinePeriods(t,a,actualEnd).find(p=>p.start===a)||routinePeriods(t,a,actualEnd)[0];if(p)toggleLog(t,p.key);}
   },label+' · tillfälle '+(i+1)));
  }
  if(target>6)buttons.push(btn('…',()=>trackerDetail4(t),'editorial-link'));
  cell(label,a<=now&&b>=now&&start<=now,buttons);
 }
 return c;
}
function habitOverview4(root,items,category=''){
 const addOptions={habit:true,...(category?{category}:{})};
 const progress=currentProgress4(items);progress.classList.add('habit-progress415');
 progress.append(headerPlus415(()=>taskEntry4(addOptions),'Lägg till vana'));root.append(progress);
 if(!category||category==='Hälsa')root.append(wellnessPair420());
 for(const [type,title] of Object.entries(freqNames4)){
   const filtered=items.filter(t=>cycleType4(t)===type);
   if(!filtered.length)continue;
   const card=editorialCard(title);
   Object.assign(card.dataset,{dropType:'habit-sort416',habitFrequency416:type,habitCategory416:category});
   cardPlus415(card,()=>taskEntry4({...addOptions,frequency415:type}),'Lägg till vana · '+title);
   for(const t of filtered){
    const r=el('div','habit-row4'),name=el('div','habit-name404');
    r.dataset.dragTaskId=t.id;r.dataset.moveDirect384='true';
    name.append(btn(t.text,()=>trackerDetail4(t),'habit-title4'));
    if(cycleStart4(t)>today()){
     r.classList.add('upcoming404');
     name.append(el('small','habit-start404','Start '+fmt(cycleStart4(t),{day:'numeric',month:'short',...(cycleStart4(t).slice(0,4)!==today().slice(0,4)?{year:'numeric'}:{})}).replace('.','')));
    }else if(yearsInterval409(type)&&!cycleActive409(type,today(),cycleStart4(t))){
     name.append(el('small','habit-start404','Nästa tillfälle '+nextCycleYear409(type,today(),cycleStart4(t)).slice(0,4)));
    }
    if(cycleStart4(t)<=today()&&ruleLabel424(t)&&!(yearsInterval409(type)&&!cycleActive409(type,today(),cycleStart4(t))))name.append(el('small','habit-start404 habit-rule424',ruleLabel424(t)));
    r.append(name,trackerCells4(t,type));card.append(r);
   }
   root.append(card);
 }
 const other=items.filter(t=>!Object.hasOwn(freqNames4,cycleType4(t)));
 if(other.length){const c=editorialCard('Övriga vanor');other.forEach(t=>c.append(btn(t.text,()=>trackerDetail4(t),'editorial-link')));root.append(c);}

}
let statistics4=false,statsRange4='week',statsDate4=today(),statsHabit417='';
function openHabitStats417(t){
 const wasStats=page==='habits'&&statistics4;
 closeModal();
 statsHabit417=t.id;statistics4=true;
 if(!wasStats){statsRange4='week';statsDate4=today();}
 navigateTo('habits');
}
function habitStatsSelect417(items){
 const line=el('div','habit-stats-select417');
 const select=el('select','habit-stats-picker417');
 select.setAttribute('aria-label','Vilken vana vill du se statistik för?');
 const all=el('option','','Alla vanor');all.value='';select.append(all);
 const duplicates=new Map();
 items.forEach(t=>duplicates.set(t.text,(duplicates.get(t.text)||0)+1));
 for(const t of items){
  const option=el('option','',t.text+(duplicates.get(t.text)>1?(list(t.category)?.name?' · '+list(t.category).name:' · '+(freqNames4[cycleType4(t)]||'Vana')):''));option.value=t.id;select.append(option);
 }
 for(const [id,title] of [['__steps420','Steg'],['__mood420','Mående']]){const opt=el('option','',title);opt.value=id;select.append(opt);}
 if(!items.some(t=>t.id===statsHabit417)&&!['__steps420','__mood420'].includes(statsHabit417))statsHabit417='';
 select.value=statsHabit417;
 select.onchange=()=>{statsHabit417=select.value;render();};
 const arrow=icon('chevron-down');arrow.setAttribute('aria-hidden','true');
 line.append(select,arrow);return line;
}
function statsPeriod4(d){return statsRange4==='week'?week(d):statsRange4==='month'?month(d):year(d);}
function statsTitle4(a){return statsRange4==='week'?'Vecka '+isoWeekNumber(a):statsRange4==='month'?fmt(a,{month:'long',year:'numeric'}):a.slice(0,4);}
// Each goal occurrence belongs to exactly one chart date, even in a cycle spanning multiple buckets.
function chartBuckets404(items,ranges){
 const result=ranges.map(()=>({done:0,total:0}));
 if(!ranges.length)return result;
 const a=ranges[0][0],b=ranges[ranges.length-1][1],now=today();
 const addSlot=(d,done)=>{const i=ranges.findIndex(([s,e])=>d>=s&&d<=e);if(i>=0){result[i].total++;if(done)result[i].done++;}};
 for(const t of items){
  const first=cycleStart4(t),type=cycleType4(t);
  if(first>b)continue;
  if(!t.cycle4&&!t.habit){
   // Older routines have a period-key log rather than a registration timestamp.
   for(const p of routinePeriods(t,a,b)){
    if(p.end<first)continue;
    let d=p.end;
    if(t.repeatMode==='fixed'){
     const base=parse(t.repeatStart||t.startDate||first);
     if(['weekly','biweekly'].includes(type))d=add(p.start,(base.getDay()+6)%7);
     else if(type!=='daily'&&type!=='custom'){
      const m=parse(p.start),dateInMonth=Math.min(base.getDate(),new Date(m.getFullYear(),m.getMonth()+1,0).getDate());
      d=date(new Date(m.getFullYear(),m.getMonth(),dateInMonth));
     }else d=p.start;
    }
    if(d>=first)addSlot(d,isLogged(t,p.key)&&p.start<=now);
   }
   continue;
  }
  if(!Object.hasOwn(freqNames4,type))continue;
  if(hasFixed424(t)||t.cycle4?.type==='biweekly'){for(const s of cyclePlans424(t,a,b))addSlot(s.scheduled||s.logged||add(s.key,6),!!s.logged);continue;}
  const count=type==='daily'&&!t.cycle4?1:Math.max(1,Math.min(366,Math.floor(Number(t.cycle4?.count||t.goal?.count)||1)));
  for(let start=cyclePeriod4(type,a,first)[0],guard=0;start<=b&&guard++<4000;){
   const end=cyclePeriod4(type,start,first)[1],validStart=start<first?first:start;
   const days=t.cycle4?.days||(t.goal?.type==='weekdays'?t.goal.days:[]);
   if(end>=first&&cycleActive409(type,start,first)&&!(type==='daily'&&days?.length&&!days.includes(parse(start).getDay()))){
    const fixed=days?.length&&['weekly','biweekly'].includes(type)?dateArray(validStart,end).filter(d=>days.includes(parse(d).getDay())):[];
    const slots=Array.from({length:count},(_,i)=>{
     const planned=t.plannedSlots?.[start+':'+i];
     return {scheduled:planned>=validStart&&planned<=end?planned:type==='daily'?start:fixed[i]};
    });
    const logs=Object.keys(t.logs||{}).filter(d=>d>=validStart&&d<=end&&d<=now).sort().flatMap(d=>Array(Math.min(count,habitCount(t,d))).fill(d)).slice(0,count);
    for(const slot of slots){const ix=logs.indexOf(slot.scheduled);if(ix>=0)slot.logged=logs.splice(ix,1)[0];}
    for(const slot of slots.filter(x=>!x.logged&&!x.scheduled))slot.logged=logs.shift();
    for(const slot of slots.filter(x=>!x.logged))slot.logged=logs.shift();
    for(const slot of slots)addSlot(slot.logged||slot.scheduled||end,!!slot.logged);
   }
   start=add(end,1);
  }
 }
 return result;
}
function statsPanel4(root,items,ref=statsDate4,single=false){
 const [a,b]=statsPeriod4(ref),prev=statsPeriod4(add(a,-1)),now=pct4(items,a,b),before=pct4(items,...prev);
 const summary=editorialCard('Måluppfyllelse');
 const top=el('div','stats-summary4');top.append(el('strong','stat-number4',now.total?now.pct+'%':'–'),el('span','editorial-description',now.total&&before.total?(now.pct-before.pct>=0?'+':'')+(now.pct-before.pct)+' procentenheter':''));
 summary.append(top,progressBar4(now.done,now.total),el('p','editorial-description',now.total?now.done+' genomförda · '+Math.max(0,now.total-now.done)+' kvar av mål':'Inget mål i den valda perioden'));root.append(summary);
 const bars=editorialCard('Utveckling över tid'),g=el('div','stats-bars4');
 let ranges=[];
 if(statsRange4==='week')ranges=dateArray(a,b).map((d,i)=>[d,d,['M','T','O','T','F','L','S'][i]]);
 else if(statsRange4==='month')for(let s=week(a)[0];s<=b;s=add(s,7))ranges.push([s<a?a:s,add(s,6)>b?b:add(s,6),'V'+isoWeekNumber(s)]);
 else for(let m=0;m<12;m++){const d=date(new Date(parse(a).getFullYear(),m,1));ranges.push([...month(d),fmt(d,{month:'short'}).replace('.','')]);}
 // A full bar means all applicable goal occurrences for its bucket are complete.
 const values=chartBuckets404(items,ranges);
 g.classList.toggle('stats-year404',statsRange4==='year');
 ranges.forEach((v,i)=>{
  const {done,total}=values[i],cell=el('div','stats-bar4'),track=el('div','stats-bar-track4'),fill=el('span');
  const percent=total?Math.round(done/total*100):0;
  cell.classList.toggle('no-goal404',!total);
  cell.classList.toggle('future-bar404',v[0]>today());
  cell.setAttribute('aria-label',v[2]+': '+done+' av '+total+' tillfällen');
  cell.setAttribute('title',done+' av '+total+' tillfällen');
  fill.style.height=(total?100*done/total:0)+'%';track.append(fill);
  cell.append(el('small','stats-count404',total?(statsRange4==='year'?percent+'%':done+'/'+total):'–'),track,el('small','',v[2]));g.append(cell);
 });
 bars.querySelector('h3').textContent='Registreringar över tid';
 bars.append(g,el('p','editorial-description stats-note404','Full stapel = uppnått mål. Flexibla tillfällen utan planerad dag räknas vid periodens slut.'));root.append(bars);
 if(single||!items.length)return;
 const per=editorialCard('Per vana');
 const ranked=items.map(t=>({t,data:pct4([t],a,b)})).sort((x,y)=>(y.data.total?y.data.pct:-1)-(x.data.total?x.data.pct:-1));
 for(const {t,data} of ranked){
  const line=el('div','stats-habit4');
  const habitButton=btn(t.text,()=>openHabitStats417(t),'task-name-button stats-habit-link417');
  habitButton.setAttribute('aria-label','Visa statistik för '+t.text);
  line.append(habitButton,el('span','',data.total?data.pct+'%':cycleStart4(t)>today()?'Ej startad':'–'),icon('chevron-right'));
  per.append(line,progressBar4(data.done,data.total));
 }
 root.append(per);
}
function trackerDetail4(t){
 if(!t.cycle4){trackerDetail33(t);$('popupFooter').prepend(btn('Visa statistik',()=>openHabitStats417(t),'secondary-button'));return;}
 const open=()=>modal(t.text,()=>{
  const root=$('popupContent');
  root.append(el('p','editorial-description',freqNames4[cycleType4(t)]),currentProgress4([t]),trackerCells4(t,cycleType4(t)));
  if(ruleLabel424(t))root.append(el('p','editorial-description',ruleLabel424(t)));
  const statLink=btn('Visa statistik',()=>openHabitStats417(t),'habit-stat-link417');statLink.append(icon('chevron-right'));root.append(statLink);
  if(cycleStart4(t)>today()){root.append(el('p','editorial-description','Start '+full(cycleStart4(t))));$('popupFooter').append(btn('Redigera vana',()=>edit(t),'secondary-button'));return;}
  const d=el('input');d.type='date';d.max=today();d.min=cycleStart4(t);d.value=today();
  root.append(el('h3','editorial-label','Historik'),d);
  const log=btn('Registrera',()=>{if(d.value&&d.value<=today()&&d.value>=cycleStart4(t)){if(!cycleActive409(cycleType4(t),d.value,cycleStart4(t))){alert('Vanan är inte planerad för det året.');return;}const [a,b]=cyclePeriod4(cycleType4(t),d.value,cycleStart4(t));if(!cyclePlan424(t,a,b).some(s=>!s.logged)){alert('Inget oregistrerat tillfälle i perioden.');return;}change(()=>setHabitCount(t,d.value,habitCount(t,d.value)+1));closeModal();open();}},'secondary-button');
  const remove=btn('Ta bort registrering',()=>{if(d.value&&habitCount(t,d.value)){change(()=>setHabitCount(t,d.value,habitCount(t,d.value)-1));closeModal();open();}},'secondary-button');
  root.append(log,remove);
  const hist=editorialCard('Senaste veckorna');for(let i=7;i>=0;i--){const [a,b]=week(add(today(),-7*i));const n=count4(t,a,b);const line=el('div','special-inline');line.append(el('span','','V. '+isoWeekNumber(a)),el('span','',String(n)));hist.append(line);}root.append(hist);
  $('popupFooter').append(btn('Redigera vana',()=>edit(t),'secondary-button'));
 });open();
}
renderHabits=function(){
 const tabs=$('habitsView').querySelector('.tracker-tabs');tabs.replaceChildren();
 for(const [name,value] of [['Översikt',false],['Statistik',true]])tabs.append(btn(name,()=>{statistics4=value;render();},'view-tab'+(statistics4===value?' active':'')));
 for(const id of ['habitNavigation','habitFilters','habitTracker','habitProgress','habitExtraContent'])$(id).replaceChildren();
 $('addHabit382').parentElement.hidden=true;
 const root=$('habitTracker'),items=habits4();
 if(statistics4){
  const filters=el('div','view-tabs');for(const [v,n] of [['week','Vecka'],['month','Månad'],['year','År']])filters.append(btn(n,()=>{statsRange4=v;statsDate4=today();render();},'view-tab'+(v===statsRange4?' active':'')));
  root.append(habitStatsSelect417(items),filters,nav(statsTitle4(statsPeriod4(statsDate4)[0]),n=>{
   const [a,b]=statsPeriod4(statsDate4);statsDate4=n<0?add(a,-1):add(b,1);render();
  }));
  const chosen=items.find(t=>t.id===statsHabit417);
  if(['__steps420','__mood420'].includes(statsHabit417))wellnessStats420(root,statsHabit417);else statsPanel4(root,chosen?[chosen]:items,statsDate4,!!chosen);
 }else habitOverview4(root,items);

};
/* Reusable list views – list content is still stored in the shared task database. */
const activeListTab4=new Map(),listWeek4=new Map(),openProject4=new Set(),openCollection4=new Set(),tripTab4=new Map();
function tabs4(root,entries,current,onSelect){
 if(entries.length<2)return;
 const tabs=el('nav','view-tabs list-tabs4');
 entries.forEach(([key,name])=>tabs.append(btn(name,()=>onSelect(key),'view-tab'+(key===current?' active':''))));
 root.append(tabs);
}
function listHeader4(id){
 const header=$('listDetailHeader');header.replaceChildren();
 const l=list(id);if(!l)return;
 const b=btn('',()=>editList(l),'icon-button list-settings4');b.append(icon('ellipsis'));b.setAttribute('aria-label','Listinställningar');header.append(b);
}
function nextDateLabel426(d,now=today()){
 const year=d.slice(0,4)!==now.slice(0,4)&&diff(now,d)>90;
 return fmt(d,{day:'numeric',month:'short',...(year?{year:'2-digit'}:{})}).replace(/\./g,'');
}
function periodLabel426(type,a,b,now=today()){
 const applicable=a<=now&&b>=now?now:a;
 if(type==='daily')return nextDateLabel426(a,now);
 if(type==='biweekly')return 'V. '+isoWeekNumber(a);
 if(type==='weekly')return 'V. '+isoWeekNumber(applicable);
 if(type==='quarterly')return 'Kv '+(Math.floor(parse(a).getMonth()/3)+1)+(a.slice(0,4)!==now.slice(0,4)&&diff(now,a)>90?' '+a.slice(0,4):'');
 if(type==='half-yearly')return (parse(a).getMonth()?'Jul–dec':'Jan–jun')+' '+a.slice(0,4);
 if(type==='yearly'||yearsInterval409(type))return a.slice(0,4);
 return fmt(a,{month:'short',...(a.slice(0,4)!==now.slice(0,4)&&diff(now,a)>90?{year:'2-digit'}:{})}).replace('.','');
}
function vacationSlot426(t,s){
 const v=data.vacation35,a=s.scheduled||s.start,b=s.scheduled||s.end;
 return !!(v?.ids?.includes(t.id)&&a>=v.start&&b<=v.end&&!s.logged);
}
// A room card previews the next still-open occurrence, not an extra task.
function legacyRoutineSlot426(t,p,first){
 const type=cycleType4(t);
    let scheduled;
    if(type==='daily')scheduled=p.start;
    else if(t.repeatMode==='fixed'){
     const base=parse(t.repeatStart||t.startDate||first),x=parse(p.start);
     if(['weekly','biweekly'].includes(type))scheduled=add(p.start,(base.getDay()+6)%7);
     else{const size=({monthly:1,quarterly:3,'half-yearly':6,yearly:12})[type]||1,m=x.getMonth()+base.getMonth()%size;scheduled=date(new Date(x.getFullYear(),m,Math.min(base.getDate(),new Date(x.getFullYear(),m+1,0).getDate())));}
    }
    return {key:p.key,start:p.start<first?first:p.start,end:p.end,scheduled,logged:isLogged(t,p.key)?p.key:undefined};
}
function habitNext426(t,now=today()){
 const type=cycleType4(t),first=cycleStart4(t),from=first>now?first:now;
 if(!t.cycle4&&!t.habit){
  // Old routine records still use their period-key boolean logs.
  const ranges=[from,...Array.from({length:3},(_,i)=>date(new Date(parse(from).getFullYear()+i+1,0,1)))];
  for(const a of ranges){
   const b=date(new Date(parse(a).getFullYear(),11,31));
   for(const p of routinePeriods(t,a,b)){
    if(p.end<from||isLogged(t,p.key))continue;
    const slot=legacyRoutineSlot426(t,p,first),scheduled=slot.scheduled;
    if(scheduled&&scheduled<from||!scheduled&&type==='biweekly'&&add(p.start,6)<from||vacationSlot426(t,slot))continue;
    const active=scheduled?scheduled===now:slot.start<=now&&slot.end>=now;
    return {type,slots:[slot],label:scheduled?nextDateLabel426(scheduled,now):periodLabel426(type,slot.start,slot.end,now),active,legacy:true};
   }
  }
  return null;
 }
 if(!Object.hasOwn(freqNames4,type))return null;
 const source=t.cycle4?t:{...t,cycle4:{type,start:first,count:type==='daily'?1:Number(t.goal?.count)||1,days:t.goal?.type==='weekdays'?t.goal.days:[]}};
 let cursor=from;
 for(let guard=0;guard<4000;guard++){
  if(yearsInterval409(type)&&!cycleActive409(type,cursor,first))cursor=nextCycleYear409(type,cursor,first);
  const [a,b]=cyclePeriod4(type,cursor,first);
  const slots=cyclePlan424(source,a,b).map(s=>({...s,key:a})).filter(s=>!vacationSlot426(t,s));
  const pending=slots.filter(s=>!s.logged&&(s.scheduled?s.scheduled>=from:type!=='biweekly'||add(s.key,6)>=from)).sort((x,y)=>(x.scheduled||(x.start>now?x.start:now)).localeCompare(y.scheduled||(y.start>now?y.start:now)));
  if(pending.length){
   const next=pending[0],d=next.scheduled;
   // For several flexible occasions in one period retain filled dots until the goal is complete.
   const batch=slots.filter(s=>d?s.scheduled===d:!s.scheduled);
   const active=d?d===now:next.start<=now&&next.end>=now;
   return {type,slots:batch,label:d?nextDateLabel426(d,now):periodLabel426(type,next.start,next.end,now),active,legacy:false};
  }
  cursor=add(b,1);
 }
 return null;
}
function listHabitRow426(t){
 const next=habitNext426(t),line=el('div','habit-row4 list-habit-row426');
 line.dataset.dragTaskId=t.id;line.dataset.moveDirect384='true';
 const name=btn(t.text,()=>trackerDetail4(t),'habit-title4');name.setAttribute('title',t.text);
 line.append(name);
 const cell=el('div','interval-cell4 list-next426');
 if(!next){cell.append(btn('–',()=>trackerDetail4(t),'editorial-link'));line.append(cell);return line;}
 const label=el('span','interval-label4'+(next.active?' current':''),next.label);
 if(next.slots[0]?.scheduled)label.setAttribute('title',full(next.slots[0].scheduled));
 const dots=el('div','interval-dots4');
 const slots=next.slots;
 // Only one next incomplete dot can be activated at a time; historical dots can be undone.
 const open=slots.findIndex(s=>!s.logged);
 for(const [i,s] of slots.slice(0,6).entries()){
  const filled=!!s.logged,disabled=!filled&&(!next.active||i!==open);
  const control=dot4(t,s.scheduled||s.start,s.key,filled,disabled,()=>{
   if(disabled)return;
   change(()=>{
    if(next.legacy){t.logs||={};if(t.logs[s.key])delete t.logs[s.key];else t.logs[s.key]=true;return;}
    if(filled)setHabitCount(t,s.logged,habitCount(t,s.logged)-1);
    else if(today()>=s.start&&today()<=s.end&&(!s.scheduled||s.scheduled===today()))setHabitCount(t,today(),habitCount(t,today())+1);
   });
  },s.scheduled?full(s.scheduled):next.label+' · tillfälle '+(i+1));
  dots.append(control);
 }
 if(slots.length>6)dots.append(btn('…',()=>trackerDetail4(t),'editorial-link'));
 cell.append(label,dots);line.append(cell);return line;
}
function listTodo4(root,l,items=listTasks(l.id)){
 const shopping=l.id==='Inköp',category=l.id===OTHER_LIST?'':l.id;
 const groups=(l.groups||[]).filter(g=>!shopping||g!=='Matvaror');
 const all=items.filter(t=>(ordinary(t)&&!recurring4(t)||habitDef416(t))&&!grocery4(t)&&active34(t)&&!t.localOnly4&&(!shopping||!t.shoppingParent));
 const keys=[...groups,...(shopping||all.some(t=>!groups.includes(t.group))||!groups.length?['']:[])];
 for(const group of keys){
  const c=editorialCard(group||(shopping?'Övriga inköp':groups.length?'Övrigt':'Att göra'));
  Object.assign(c.dataset,{dropType:'list-group413',listCategory413:category,listGroup413:group});
  for(const t of all.filter(t=>(group?t.group===group:!groups.includes(t.group))&&visible(t)))c.append(recurring4(t)?listHabitRow426(t):row(t));
  cardPlus415(c,()=>taskEntry4({category,group}),'Lägg till uppgift · '+(group||(shopping?'Övriga inköp':'Att göra')));root.append(c);
 }
}
function genericStore4(store,l){return (data[store][l.id]||=[]);}
function simpleRecordEditor4(l,store,record=null,kind='collection'){
 const items=genericStore4(store,l);
 modal(record?'Redigera':'Lägg till',()=>{
  const root=$('popupContent'),name=specialField(root,'Namn',record?.name||''),note=kind==='check'?null:specialField(root,'Anteckningar',record?.note||'','textarea'),link=kind==='collection'?specialField(root,'Länk',record?.link||'','url'):null;
  const submit=()=>{
   if(!name.value.trim())return;
   if(link?.value&&!/^https?:\/\//i.test(link.value)){alert('Ange en giltig webbadress.');return;}
   closeModal();change(()=>{const value={...record,id:record?.id||uid(),name:name.value.trim(),note:note?.value||'',link:link?.value||'',completed:!!record?.completed};const i=items.findIndex(x=>x.id===value.id);if(i<0)items.push(value);else items[i]=value;});
  };
  name.onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();submit();}};$('popupFooter').append(btn('Spara',submit,'primary-button'));
  if(record)$('popupFooter').append(btn('Ta bort',()=>{if(confirm('Ta bort?')){closeModal();change(()=>items.splice(items.indexOf(record),1));}},'secondary-button'));
  name.focus();
 });
}
function genericRecords4(root,l,type){
 const store=type==='check'?'checklists4':'collections4';data[store]||={};
 const items=genericStore4(store,l),c=editorialCard(type==='check'?'Checklista':'Samling');
 if(type==='check')c.append(progressBar4(items.filter(x=>x.completed).length,items.length));
 for(const item of items){
  const r=el('div','record-row4');
  if(type==='check'){
    const check=btn(item.completed?'✓':'',()=>change(()=>item.completed=!item.completed),'week-check'+(item.completed?' checked':''));
    check.setAttribute('aria-label','Bocka av '+item.name);r.append(check,btn(item.name,()=>simpleRecordEditor4(l,store,item,'check'),'task-name-button'+(item.completed?' record-done4':'')));
  }else{
    const open=openCollection4.has(item.id);const h=btn('',()=>{open?openCollection4.delete(item.id):openCollection4.add(item.id);render();},'record-head4');h.append(el('span','',item.name),icon(open?'chevron-up':'chevron-down'));r.append(h);
    if(open){r.classList.add('expanded4');if(item.note)r.append(el('p','special-notes',item.note));if(/^https?:\/\//i.test(item.link)){const a=el('a','','Öppna länk');a.href=item.link;a.target='_blank';a.rel='noopener noreferrer';r.append(a);}r.append(btn('Redigera',()=>simpleRecordEditor4(l,store,item),'editorial-link'));}
  }
  c.append(r);
 }
 cardPlus415(c,()=>simpleRecordEditor4(l,store,null,type),'Lägg till '+(type==='check'?'checklistepunkt':'i samling'));root.append(c);
}
function genericPeople4(root,l){
 const people=genericStore4('people4',l);
 root.append(btn('+ Lägg till person',()=>simpleRecordEditor4(l,'people4',null,'person'),'list-add381'));
 for(const person of people){
  const c=el('section','editorial-card'),open=openCollection4.has(person.id);
  const h=btn('',()=>{open?openCollection4.delete(person.id):openCollection4.add(person.id);render();},'record-head4');
  h.append(el('strong','',person.name),icon(open?'chevron-up':'chevron-down'));c.append(h);
  if(open){
   if(person.note)c.append(el('p','special-notes',person.note));
   Object.assign(c.dataset,{dropType:'scoped-sort416',scopeField416:'personId4',scopeId416:person.id});
   rows4(c,tasks().filter(t=>t.personId4===person.id&&active34(t)&&visible(t)&&ordinary(t)));
   cardPlus415(c,()=>taskEntry4({defaultCategory:l.id,personId4:person.id}),'Lägg till uppgift för '+person.name,h);c.append(btn('Redigera person',()=>simpleRecordEditor4(l,'people4',person,'person'),'editorial-link'));
  }
  root.append(c);
 }
}
function genericWeek4(root,l){
 const [a,b]=week(listWeek4.get(l.id)||today()),c=editorialCard('Vecka '+isoWeekNumber(a));
 c.append(nav(short(a)+' – '+short(b),n=>{listWeek4.set(l.id,add(a,7*n));render();}));
 const food=l.id==='Mat';const entries=food?specialData().menus:(data.weekPlans4[l.id]||={});
 for(let d=a;d<=b;d=add(d,1)){
  const day=d,line=el('div','weekly-record4');line.append(el('span','',fmt(d,{weekday:'long'})),btn(entries[d]||'+ Lägg till',()=>{
    if(food){mealEditor(day);return;}
    modal(fmt(day,{weekday:'long'}),()=>{const name=specialField($('popupContent'),'Planering',entries[day]||'');$('popupFooter').append(btn('Spara',()=>{closeModal();change(()=>{if(name.value.trim())entries[day]=name.value.trim();else delete entries[day];});},'primary-button'));});
  },'editorial-link'));c.append(line);
 }
 if(food)c.append(btn('Ingredienser till inköpslistan',()=>{
   const recipeNames=new Set(dateArray(a,b).map(d=>entries[d]).filter(Boolean));
   const recipes=specialData().recipes.filter(r=>recipeNames.has(r.name));
   if(!recipes.length){alert('Välj ett sparat recept i veckoplaneringen först.');return;}
   addGroceries(recipes.flatMap(r=>r.ingredients)); 
 },'secondary-button'));
 root.append(c);
}
planShopping=function(){
 if(!groceries().some(t=>!t.completed)){alert('Lägg till matvaror först.');return;}
 dates4('När vill du handla?',when=>{
  const items=groceries().filter(t=>!t.completed);
  if(!items.length){closeModal();return;}
  closeModal();change(()=>{
   tasks().push(specialTask('Handla','Inköp','',{shoppingParent:true,subtasks:items.map(t=>({id:uid(),text:t.text,completed:false})),...when}));
   data.tasks=data.tasks.filter(t=>!items.includes(t));
  });
 });
};
function projectEditor4(l,project=null){
 const items=l.id==='Resor'?specialData().trips:genericStore4('projects4',l);
 modal(project?'Redigera '+(l.id==='Resor'?'resa':'projekt'):l.id==='Resor'?'Ny resa':'Nytt projekt',()=>{
  const root=$('popupContent'),name=specialField(root,'Namn',project?.name||''),start=l.id==='Resor'?specialField(root,'Avresa',project?.start||'','date'):null,end=specialField(root,l.id==='Resor'?'Hemresa':'Deadline (valfritt)',project?.end||'','date');
  $('popupFooter').append(btn('Spara',()=>{if(!name.value.trim()||start?.value&&end.value&&start.value>end.value)return;closeModal();change(()=>{const x={...project,id:project?.id||uid(),name:name.value.trim(),start:start?.value||'',end:end.value};const i=items.findIndex(p=>p.id===x.id);if(i<0)items.push(x);else items[i]=x;openProject4.add(x.id);});},'primary-button'));
  if(project)$('popupFooter').append(btn('Ta bort',()=>{if(confirm('Ta bort projektet? Dess planerade uppgifter behålls.')){closeModal();change(()=>{items.splice(items.indexOf(project),1);for(const t of tasks())if(t.projectId4===project.id||t.tripId===project.id){delete t.projectId4;delete t.tripId;}});}},'secondary-button'));
 });
}
function tripRecordEditor4(project,kind,record=null){
 const items=(project[kind]||=[]);
 modal(record?'Redigera':'Lägg till',()=>{
  const root=$('popupContent'),name=specialField(root,'Namn',record?.name||''),group=specialField(root,'Kategori',record?.group||''),note=specialField(root,'Anteckningar',record?.note||'','textarea');
  const address=kind==='places4'?specialField(root,'Adress',record?.address||''):null;
  const when=kind!=='packing4'?specialField(root,'Datum (valfritt)',record?.date||'','date'):null;
  const link=kind!=='packing4'?specialField(root,'Länk',record?.link||'','url'):null;
  $('popupFooter').append(btn('Spara',()=>{if(!name.value.trim()||link?.value&&!/^https?:\/\//i.test(link.value))return;closeModal();change(()=>{const x={...record,id:record?.id||uid(),name:name.value.trim(),group:group.value,note:note.value,address:address?.value||'',date:when?.value||'',link:link?.value||'',completed:!!record?.completed};const i=items.findIndex(x=>x.id===record?.id);if(i<0)items.push(x);else items[i]=x;});},'primary-button'));
  if(record)$('popupFooter').append(btn('Ta bort',()=>{if(confirm('Ta bort?')){closeModal();change(()=>items.splice(items.indexOf(record),1));}},'secondary-button'));
 });
}
function tripRecords4(c,p,kind){
 const items=p[kind]||=[];
 for(const group of [...new Set(items.map(x=>x.group||''))]){
  if(group)c.append(el('h4','editorial-label',group));
  for(const item of items.filter(x=>(x.group||'')===group)){
   const r=el('div','record-row4');const check=btn(item.completed?'✓':'',()=>change(()=>item.completed=!item.completed),'week-check'+(item.completed?' checked':''));
   check.setAttribute('aria-label','Bocka av '+item.name);r.append(check,btn(item.name,()=>{openCollection4.has(item.id)?openCollection4.delete(item.id):openCollection4.add(item.id);render();},'task-name-button'));c.append(r);
   if(openCollection4.has(item.id)){
    const more=el('div','record-details4');if(item.address)more.append(el('p','',item.address));if(item.date)more.append(el('p','',short(item.date)));if(item.note)more.append(el('p','special-notes',item.note));
    if(/^https?:\/\//i.test(item.link)){const a=el('a','','Öppna länk');a.href=item.link;a.target='_blank';a.rel='noopener noreferrer';more.append(a);}
    if(item.address){const a=el('a','','Visa på karta');a.href='https://maps.apple.com/?q='+encodeURIComponent(item.address);a.target='_blank';a.rel='noopener noreferrer';more.append(a);}
    more.append(btn('Redigera',()=>tripRecordEditor4(p,kind,item),'editorial-link'));c.append(more);
   }
  }
 }
 cardPlus415(c,()=>tripRecordEditor4(p,kind),'Lägg till '+({packing4:'i packlistan',bookings4:'bokning',places4:'plats'}[kind]||'uppgift'),Array.from(c.children).find(x=>x.classList.contains('record-head4')));
}
function projectView4(root,l){
 const trip=l.id==='Resor',items=trip?specialData().trips:genericStore4('projects4',l);
 root.append(btn(trip?'+ Lägg till resa':'+ Lägg till projekt',()=>projectEditor4(l),'list-add381'));
 for(const p of items){
  const c=el('section','editorial-card'),open=openProject4.has(p.id);
  const related=tasks().filter(t=>active34(t)&&(trip?t.tripId===p.id:t.projectId4===p.id));
  const todos=related.filter(t=>!trip||!['Packlista','Bokningar'].includes(t.group));
  const h=btn('',()=>{open?openProject4.delete(p.id):openProject4.add(p.id);render();},'record-head4');
  h.append(el('strong','',p.name),icon(open?'chevron-up':'chevron-down'));c.append(h);
  if(p.start||p.end)c.append(el('small','editorial-description',[p.start&&short(p.start),p.end&&short(p.end)].filter(Boolean).join(' – ')));
  c.append(progressBar4(todos.filter(t=>t.completed).length,todos.length));
  if(open){
   const section=tripTab4.get(p.id)||'todo';
   if(trip)tabs4(c,[['todo','Att göra'],['packing4','Packlista'],['bookings4','Bokningar'],['places4','Platser']],section,v=>{tripTab4.set(p.id,v);render();});
   if(!trip||section==='todo'){Object.assign(c.dataset,{dropType:'scoped-sort416',scopeField416:trip?'tripId':'projectId4',scopeId416:p.id});rows4(c,todos.filter(visible));cardPlus415(c,()=>taskEntry4({defaultCategory:l.id,...(trip?{tripId:p.id}:{projectId4:p.id})}),'Lägg till uppgift · '+p.name,h);}
   else{
    // Older trip rows are preserved and remain accessible as checklist rows.
    const legacy=related.filter(t=>t.group===(section==='packing4'?'Packlista':section==='bookings4'?'Bokningar':'Platser'));
    rows4(c,legacy.filter(visible));tripRecords4(c,p,section);
   }
   c.append(btn('Redigera '+(trip?'resa':'projekt'),()=>projectEditor4(l,p),'editorial-link'));
  }
  root.append(c);
 }
 // Preserve standalone tasks that existed in older special lists.
 const standalone=listTasks(l.id).filter(t=>!t.tripId&&!t.projectId4&&ordinary(t)&&visible(t));
 if(standalone.length){const c=editorialCard('Att göra');rows4(c,standalone);root.append(c);}
}
function people4(){return [...giftPeople38('birthday'),...(data.giftOnly4||[])].sort((a,b)=>a.name.localeCompare(b.name,'sv'));}
function newGiftPerson4(){
 modal('Lägg till person',()=>options([['Med födelsedag',addBirthday381],['Endast presenter',()=>modal('Personens namn',()=>{
  const input=specialField($('popupContent'),'Namn');$('popupFooter').append(btn('Spara',()=>{if(!input.value.trim())return;closeModal();change(()=>{const p={id:uid(),name:input.value.trim()};data.giftOnly4.push(p);openGifts38.add(giftKey38('birthday',p.id));});},'primary-button'));input.focus();
 })]]));
}
function birthdayCountdown403(d){
 const days=diff(today(),d);
 return days===0?'Idag':days===1?'Imorgon':'Om '+days+' dagar';
}
function birthdayAge403(task,d){
 return task?.birthYear ? parse(d).getFullYear()-Number(task.birthYear) : null;
}
function giftPersonCard4(person,grouped=false){
 const items=gifts38('birthday',person.id),key=giftKey38('birthday',person.id),open=openGifts38.has(key);
 const c=el(grouped?'div':'section',grouped?'birthday-person403 gift38':'editorial-card gift38');
 const h=btn('',()=>{open?openGifts38.delete(key):openGifts38.add(key);render();},'gift38-header'+(grouped?' birthday-person-head403':''));
 h.setAttribute('aria-expanded',String(open));
 const d=person.task?.startDate?nextBirthday(person.task):null,age=d?birthdayAge403(person.task,d):null;
 if(grouped){
  const day=el('span','birthday-person-day403',d?String(parse(d).getDate()):'');
  day.setAttribute('aria-hidden','true');
  h.append(day,el('span','birthday-person-name403',person.name),el('span','birthday-person-age403',age!==null?age+' år':''),icon(open?'chevron-up':'chevron-down'));
  h.setAttribute('aria-label',[person.name,d?fmt(d,{day:'numeric',month:'long'}):'',age!==null?'fyller '+age+' år':'','Presenter'].filter(Boolean).join(', '));
 }else{
  const label=el('span','gift38-name',person.name);
  if(d)label.append(el('small','',fmt(d,{day:'numeric',month:'long'})+(age!==null?' · '+age+' år':'')));
  h.append(label,icon(open?'chevron-up':'chevron-down'));
 }
 c.append(h);
 if(open){
  const giftHeading=el('h4','editorial-label','Presenter');c.append(giftHeading);
  cardPlus415(c,()=>giftEditor38('birthday',person),'Lägg till present',giftHeading).classList.add('gift-heading415');
  for(const gift of items){
   const r=el('div','gift38-row'),check=btn(gift.completed?'✓':'',()=>giftToggle38(gift),'week-check'+(gift.completed?' checked':''));check.setAttribute('aria-label','Bocka av '+gift.text);
   r.append(check,btn(gift.text,()=>modal(gift.text,()=>options([['Redigera present',()=>giftEditor38('birthday',person,gift)],['Planera inköp',()=>giftPurchase38('birthday',person,gift)]])),'task-name-button'+(gift.completed?' record-done4':'')));c.append(r);
  }
  if(person.task)c.append(btn('Redigera födelsedag',()=>edit(person.task),'editorial-link'));
  else c.append(btn('Redigera namn',()=>field('Namn',person.name,v=>{closeModal();change(()=>{const p=data.giftOnly4.find(x=>x.id===person.id);if(p)p.name=v;});},()=>openList('Födelsedagar')),'editorial-link'));
 }
 return c;
}
giftPurchase38=function(kind,person,gift){
 const existing=tasks().find(t=>t.id===gift.purchaseId);
 if(existing){edit(existing);return;}
 dates4('När ska presenten köpas?',when=>{closeModal();change(()=>{const t=specialTask('Köp '+gift.text+' till '+person.name,'Inköp','',when);t.completed=gift.completed;gift.purchaseId=t.id;tasks().push(t);});});
};
openBirthdayGifts38=function(t){openGifts38.add(giftKey38('birthday',t.id));activeListTab4.set('Födelsedagar','people');openList('Födelsedagar');};
function peopleView4(root,purchases=false){
 root.append(btn(purchases?'+ Lägg till person':'+ Lägg till födelsedag',purchases?newGiftPerson4:addBirthday381,'list-add381'));
 const people=people4();
 if(purchases){
  for(const p of people)root.append(giftPersonCard4(p));
  return;
 }
 const next=people.filter(p=>p.task?.startDate).sort((a,b)=>nextBirthday(a.task).localeCompare(nextBirthday(b.task)))[0];
 if(next){
  const d=nextBirthday(next.task),age=birthdayAge403(next.task,d),c=editorialCard('Nästa födelsedag');
  c.classList.add('birthday-next403');
  const line=btn('',()=>openBirthdayGifts38(next.task),'birthday-next-row403');
  const day=el('span','birthday-next-date403');
  day.append(el('strong','',String(parse(d).getDate())),el('small','',fmt(d,{month:'short'}).replace('.','')));
  const info=el('span','birthday-next-info403');
  info.append(el('span','birthday-next-name403',next.name),el('small','',birthdayCountdown403(d)+(age!==null?' · Fyller '+age+' år':'')));
  line.append(day,info,icon('chevron-right'));c.append(line);root.append(c);
 }
 // Keep the familiar January–December order. Only populated months get a section.
 const groups=new Map();
 for(const p of people.slice().sort((a,b)=>(a.task?.startDate?.slice(5)||'99').localeCompare(b.task?.startDate?.slice(5)||'99'))){
  const key=p.task?.startDate?.slice(5,7)||'99';
  if(!groups.has(key))groups.set(key,[]);
  groups.get(key).push(p);
 }
 for(const [key,entries] of groups){
  const section=el('section','birthday-month403');
  section.append(el('h3','birthday-month-title403',key==='99'?'Utan födelsedatum':fmt('2000-'+key+'-01',{month:'long'})));
  const card=el('div','editorial-card birthday-month-card403');
  for(const person of entries)card.append(giftPersonCard4(person,true));
  section.append(card);root.append(section);
 }
 if(!people.length)root.append(el('p','empty37','Inga födelsedagar ännu'));
 root.append(btn('+ Lägg till person utan datum',newGiftPerson4,'list-add381'));
}
// Overview sections are purely organizational; the task categories and list IDs stay intact.
const listSections409=[['personal','Mina listor',[]],['special','Övriga listor',['Inköp','Mat','Födelsedagar','Projekt','Platser','Resor']]];
const listIconChoices423=[
 ['house','Hem'],['sparkles','Städning'],['briefcase-business','Jobb'],['heart','Hälsa'],
 ['wallet','Ekonomi'],['lipstick','Skönhet'],['shopping-basket','Inköp'],['gift','Födelsedagar'],
 ['utensils','Mat'],['plane','Resor'],['folder','Projekt'],['map-pin','Platser'],['inbox','Övrigt'],
 ['book-open','Böcker'],['graduation-cap','Studier'],['dumbbell','Träning'],['coffee','Kaffe'],
 ['paw-print','Djur'],['music','Musik'],['flower','Blommor'],['car','Bil'],['camera','Foto'],
 ['monitor','Teknik'],['star','Favoriter'],['calendar-days','Kalender'],['list','Lista']
];
function listIcon423(l){
 if(l.id===OTHER_LIST)return 'inbox';
 if(l.icon423&&Object.hasOwn(iconPaths401,l.icon423))return l.icon423;
 const fallback={Hem:'house',Städning:'sparkles',Jobb:'briefcase-business',Hälsa:'heart',Ekonomi:'wallet',Skönhet:'lipstick',Inköp:'shopping-basket',Födelsedagar:'gift',Mat:'utensils',Resor:'plane',Projekt:'folder',Platser:'map-pin'};
 // Preserve a previously chosen non-default symbol.
 if(l.icon&&Object.hasOwn(iconPaths401,l.icon)&&l.icon!=='list'&&!(l.id==='Platser'&&l.icon==='plane'))return l.icon;
 return fallback[l.id]||'folder';
}
function listIconPicker423(root,l){
 const grid=el('div','icon-options list-icon-picker423');grid.setAttribute('role','group');grid.setAttribute('aria-label','Symbol');
 let selected=listIcon423(l);
 const choices=[...listIconChoices423];if(!choices.some(([key])=>key===selected))choices.push([selected,'Nuvarande symbol']);
 const buttons=[];
 for(const [key,title] of choices){
  const b=btn('',()=>{selected=key;for(const [value,button] of buttons){button.classList.toggle('selected',value===selected);button.setAttribute('aria-pressed',String(value===selected));}},'icon-option'+(key===selected?' selected':''));
  b.dataset.listIcon423=key;b.setAttribute('aria-label',title);b.setAttribute('aria-pressed',String(key===selected));b.append(icon(key));buttons.push([key,b]);grid.append(b);
 }
 root.append(el('label','special-label','Symbol'),grid);
 return ()=>selected;
}
function otherList423(){return {id:OTHER_LIST,name:'Övrigt',icon:'inbox',color:'#817569',groups:[]};}
function otherDetail423(root){
 $('listDetailHeader').replaceChildren();$('listFilters').replaceChildren();root.replaceChildren();
 listTodo4(root,otherList423(),listTasks(OTHER_LIST));
}
function listSection409(l){
 if(l.section409==='special')return 'special';
 if(listSections409[1][2].includes(l.id)||(l.views4||[]).some(v=>!['todo','habit'].includes(v.type)))return 'special';
 return 'personal';
}
function listViewEditor4(existing=null,initialSection=null){
 const l=existing||{id:uid(),name:'',groups:[],color:'#817569',icon:'list',views4:[{type:'todo',name:'Att göra'}]};
 modal(existing?'Redigera lista':'Ny lista',()=>{
  const root=$('popupContent'),name=specialField(root,'Namn',l.name);
  const chosenIcon=listIconPicker423(root,l);
  const sectionLabel=el('label','special-label','Grupp i listöversikten'),section=el('select');
  section.id='listSection409';sectionLabel.setAttribute('for',section.id);
  for(const [id,title] of listSections409){const option=el('option','',title);option.value=id;section.append(option);}
  section.value=existing?listSection409(l):initialSection||'personal';
  root.append(sectionLabel,section);
  const group=specialField(root,'Underkategorier – en per rad',(l.groups||[]).filter(g=>l.id!=='Inköp'||g!=='Matvaror').join('\n'),'textarea');
  const hide=el('label','editorial-setting'),hc=el('input');hc.type='checkbox';hc.checked=!l.hidden;hide.append(el('span','','Visa bland mina listor'),hc);
  root.append(el('h3','editorial-label','Vyer'));
  const choices=[];
  for(const [type,label] of Object.entries(viewNames4)){
   const old=(l.views4||[]).find(x=>x.type===type),line=el('label','editorial-setting'),check=el('input'),title=el('input');check.type='checkbox';check.checked=!!old;title.value=old?.name||label;title.setAttribute('aria-label','Namn på '+label);title.hidden=!check.checked;check.onchange=()=>title.hidden=!check.checked;
   line.append(el('span','',label),check);root.append(line,title);choices.push({type,check,title});
  }
  root.append(hide);
  $('popupFooter').append(btn('Spara',()=>{
   const views=choices.filter(x=>x.check.checked).map(x=>({type:x.type,name:x.title.value.trim()||viewNames4[x.type]}));
   if(!name.value.trim()||!views.length){alert('Ange namn och välj minst en vy.');return;}
   const next={...l,name:name.value.trim(),groups:[...new Set([...(l.id==='Inköp'?['Matvaror']:[]),...group.value.split(/[\n,]+/).map(x=>x.trim()).filter(Boolean)])],views4:views,hidden:!hc.checked,section409:section.value,icon:chosenIcon(),icon423:chosenIcon()};
   closeModal();change(()=>{const i=data.lists.findIndex(x=>x.id===l.id);if(i<0)data.lists.push(next);else data.lists[i]=next;activeListTab4.delete(l.id);});
  },'primary-button'));
  if(existing)$('popupFooter').append(btn('Radera lista',()=>{
   if(!confirm('Radera listan? Uppgifter behålls men får ingen kategori. Listans egna samlingar och projekt sparas i säkerhetskopian.'))return;
   closeModal();change(()=>{data.lists=data.lists.filter(x=>x.id!==l.id);tasks().filter(t=>t.category===l.id).forEach(t=>{t.category='';t.group='';});listId=null;},'Lista borttagen');
  },'secondary-button'));
 });
}
editList=listViewEditor4;
const oldListDetail4=renderListDetail;
renderListDetail=function(){
 if(listId===OTHER_LIST){otherDetail423($('listDetailContent'));return;}
 const l=list(listId);
 if(!l){oldListDetail4();return;}
 $('health37')?.remove();
 listHeader4(listId);$('listFilters').replaceChildren();const root=$('listDetailContent');root.replaceChildren();
 const views=l.views4?.length?l.views4:defaultViews4(l);let tab=activeListTab4.get(l.id);
 if(!views.some(v=>v.type===tab))tab=views[0].type;
 tabs4($('listFilters'),views.map(v=>[v.type,v.name]),tab,value=>{activeListTab4.set(l.id,value);render();});
 if(l.id==='Födelsedagar'&&tab==='people'){peopleView4(root);return;}
 if(l.id==='Inköp'&&tab==='people'){peopleView4(root,true);return;}
 if(l.id==='Mat'&&tab==='collection'){
  recipesView423(root);return;
 }
 if(l.id==='Mat'&&tab==='check'){root.append(groceryCard());shoppingHistory(root);return;}
 if(tab==='todo'){
  listTodo4(root,l);
 }else if(tab==='habit')habitOverview4(root,habits4(l.id),l.id);
 else if(tab==='week')genericWeek4(root,l);
 else if(tab==='project')projectView4(root,l);
 else if(tab==='people')genericPeople4(root,l);
 else genericRecords4(root,l,tab);
};
renderListsHome=function(){
 const grid=$('categoryGrid');grid.replaceChildren();grid.classList.add('grouped-lists409');
 const visibleLists=data.lists.filter(l=>!l.hidden&&l.id!=='Julklappar');
 for(const [key,title] of listSections409){
  const entries=visibleLists.filter(l=>listSection409(l)===key);
  if(key==='personal')entries.push(otherList423());
  if(!entries.length)continue;
  const section=el('section','list-section409');section.dataset.listSection409=key;
  const header=el('div','list-section-heading409');header.append(el('h3','',title),headerPlus415(()=>editList(null,key),'Ny lista · '+title));section.append(header);
  const cards=el('div','editorial-list-grid');
  for(const l of entries){
   const c=categoryCard(l);if(l.id!==OTHER_LIST)c.dataset.dragListId=l.id;
   c.querySelector('.editorial-description')?.remove();const symbol=el('span','list-icon420');symbol.append(icon(listIcon423(l)));c.prepend(symbol);
   cards.append(c);
  }
  section.append(cards);grid.append(section);
 }
 if(!visibleLists.length)grid.append(btn('+ Ny lista',()=>editList(),'list-add381 new-list409'));
 $('calendarLists').hidden=true;$('allTasksButton').hidden=true;for(const h of $('listsHome').querySelectorAll(':scope > h2'))h.hidden=true;
};
/* Settings and global search. */
let settingsSection4='';
const settingsOld4=settingsRender;
function settingsChoice4(root,label,get,set,values){
 const line=el('label','editorial-setting');line.append(el('span','',label));
 const field=el('select');for(const opt of values){const [value,name]=Array.isArray(opt)?opt:[opt,opt];const o=el('option','',name);o.value=value;field.append(o);}field.value=get();
 field.onchange=()=>{set(field.value);save();applyEditorial();render();};line.append(field);root.append(line);
}
function settingsBool4(root,label,key){
 const line=el('label','editorial-setting'),x=el('input');x.type='checkbox';x.classList.add('switch420');x.checked=!!prefs()[key];x.onchange=()=>{prefs()[key]=x.checked;save();applyEditorial();render();};line.append(el('span','',label),x);root.append(line);
}
function settingsAppearance4(root){
 const p=prefs(),a=p.appearance4;
 const section=editorialCard('Färgtema'),grid=el('div','editorial-list-grid');
 for(const [id,colors] of Object.entries(themes4)){
  const name=({'Soft Taupe':'Taupe',Monochrome:'Svartvit',Lavender:'Lavendel',Sage:'Salvia',Slate:'Blågrå'})[id]||id;
  const b=btn('',()=>{p.theme=id;save();applyEditorial();render();},'theme-choice');const sw=el('span','theme-swatches');
  colors.forEach(color=>{const dot=el('span');dot.style.background=color;sw.append(dot);});b.append(sw,el('span','',name+(p.theme===id?' ✓':'')));section.append();
  grid.append(b);
 }
 section.append(grid);root.append(section);
 const c=editorialCard('Utseende');
 for(const [label,key,opts] of [['Läge','mode',['Ljust','Mörkt','System']],['Material','material',['Glas','Klassiskt']],['Bakgrund','background',['Tonad','Enfärgad']],['Typsnitt','font',['Cormorant Garamond',['Libre Baskerville','Klassisk serif'],'Modern']],['Textstorlek','size',['Liten','Standard','Stor']]])settingsChoice4(c,label,()=>a[key],v=>a[key]=v,opts);
 if(a.material==='Glas'){
  const l=el('label','editorial-setting'),input=el('input');input.type='range';input.min='0';input.max='90';input.value=a.transparency;input.setAttribute('aria-label','Genomskinlighet');input.oninput=()=>{a.transparency=Number(input.value);applyEditorial();save();};l.append(el('span','','Genomskinlighet'),input);c.append(l);
 }
 settingsBool4(c,'Animationer','animations');root.append(c);
}
function settingsDashboard4(root){
 const p=prefs(),c=editorialCard('Visa på dashboarden');
 const titles={'Dagens uppgifter':'Att göra','Månadskalender':'Kalender'};
 for(const key of widgetNames4){
  const line=el('label','editorial-setting switch-row420'),x=el('input');x.type='checkbox';x.className='switch420';x.checked=p.widgets4.includes(key);x.onchange=()=>{p.widgets4=x.checked?[...new Set([...p.widgets4,key])]:p.widgets4.filter(k=>k!==key);save();render();};line.append(el('span','',titles[key]||key),x);c.append(line);
 }
 root.append(c);const options=editorialCard('Alternativ');
 settingsChoice4(options,'Födelsedagar visas',()=>String(p.birthdayDays4),v=>p.birthdayDays4=Number(v),[['7','1 vecka innan'],['14','2 veckor innan'],['21','3 veckor innan'],['30','1 månad innan']]);
 settingsBool4(options,'Dölj tomma block','hideEmpty4');root.append(options);
}
function completedSettings420(root){
 const c=editorialCard('Visa avklarade uppgifter');
 for(const [name,key] of [['Dashboard','showCompletedDashboard387'],['Dagsvy','showCompletedDay387'],['Veckovy','showCompletedWeek387'],['Månadsvy','showCompletedMonth387'],['Utan datum','showCompletedDrafts387'],['Listor','showCompletedLists387']])settingsBool4(c,name,key);root.append(c);
}
function settingsPlanning4(root){
 const p=prefs();
 const r=editorialCard('Missade uppgifter');settingsChoice4(r,'Flytta automatiskt',()=>p.rollover4,v=>{p.rollover4=v;p.rollover=v!=='original';},[['today','Till idag / aktuell period'],['original','Behåll datum'],['undated','Till Utan datum']]);settingsBool4(r,'Ta bort tidigare klockslag','clearTime');root.append(r);
 const cal=editorialCard('Kalender');settingsBool4(cal,'Visa veckonummer','weekNumbers4');settingsBool4(cal,'Visa dagliga framsteg','dayProgress4');settingsBool4(cal,'Markera dagens datum','todayRing4');root.append(cal);
}
function settingsLists4(root){
 const c=editorialCard('Mina listor');
 for(const [key,title] of listSections409){
  const members=data.lists.filter(l=>l.id!=='Julklappar'&&listSection409(l)===key);
  if(!members.length)continue;
  c.append(el('h4','list-setting-heading409',title));
  for(const [i,l] of members.entries()){
   const r=el('div','editorial-setting');const name=btn(l.name+(l.hidden?' · Dold':''),()=>editList(l),'task-name-button');r.append(name);
   for(const n of [-1,1]){
    const b=btn(n<0?'↑':'↓',()=>{const a=data.lists.indexOf(l),j=data.lists.indexOf(members[i+n]);if(a>=0&&j>=0){[data.lists[a],data.lists[j]]=[data.lists[j],data.lists[a]];save();render();}},'editorial-link');b.disabled=i+n<0||i+n>=members.length;r.append(b);
   }c.append(r);
  }
 }
 c.append(btn('+ Ny lista',()=>editList(),'list-add381'));root.append(c);
}
settingsRender=function(){
 const root=$('settingsView');root.replaceChildren();
 const sections=[['Utseende','palette',settingsAppearance4],['Språk','message-square',languageSettings420],['Dashboard','layout-grid',settingsDashboard4],['Avklarade uppgifter','square-check',completedSettings420],['Planering','calendar-days',settingsPlanning4],['Listor','list',settingsLists4],['Steg och mående','heart',wellnessSettings420],['Notiser','bell',r=>{
  const c=editorialCard('Notiser');c.append(el('p','editorial-description','Notisscheman sparas här. Automatiska bakgrundsnotiser aktiveras i en senare version.'));
  for(const [i,n] of prefs().notifications.entries())c.append(btn(n.time+' · '+n.title,()=>notificationEditor(i),'editorial-link'));
  c.append(btn('+ Lägg till notis',()=>notificationEditor(-1),'list-add381'));r.append(c);
 }],['Automatisering','repeat',r=>{
  const c=editorialCard('Semesterläge');c.append(btn('Hantera semester',vacation35,'secondary-button'),el('p','editorial-description','Missade vanor förs inte över som nya uppgifter.'));r.append(c);
 }],['Säkerhetskopiering','download',r=>{
  const c=editorialCard('Data och lagring');c.append(btn('Exportera säkerhetskopia',exportEditorial,'secondary-button'),btn('Importera säkerhetskopia',()=>$('backupImport').click(),'secondary-button'));
  c.append(btn('Papperskorg',()=>manage34('trash'),'secondary-button'));r.append(c);
 }],['Om appen','info',r=>{
  const c=editorialCard('Min planering');c.append(el('p','','Version 4.2.7 · testversion'),el('p','editorial-description','Alla funktioner är öppna under testperioden.'));
  if(typeof getComputedStyle==='function'){
   const html=document.documentElement.dataset.release420||'äldre',css=getComputedStyle(document.documentElement).getPropertyValue('--app-release420').trim().replace(/["']/g,'')||'äldre';
   const same=html==='4.2.7'&&css==='4.2.7';
   c.append(el('p','editorial-description version-check418',same?'Alla tre kodfiler är uppdaterade.':'Filerna har olika versioner (HTML: '+html+' · CSS: '+css+' · JS: 4.2.7). Uppdatera sidan eller kontrollera filerna på GitHub.'));
  }
  r.append(c);
 }]];
 if(settingsSection4){
  const section=sections.find(x=>x[0]===settingsSection4);if(section){section[2](root);return;}
 }
 const groups=[['Allmänt',['Utseende','Språk']],['Planering',['Dashboard','Avklarade uppgifter','Planering','Listor']],['Vanor',['Steg och mående']],['Övrigt',['Notiser','Automatisering','Säkerhetskopiering','Om appen']]];
 for(const [group,keys] of groups){
  const c=editorialCard(group);c.classList.add('settings-group420');
  for(const key of keys){
   const [title,symbol]=sections.find(x=>x[0]===key);
   const detail=title==='Utseende'?({'Soft Taupe':'Taupe',Monochrome:'Svartvit',Lavender:'Lavendel',Sage:'Salvia',Slate:'Blågrå'})[prefs().theme]||prefs().theme:title==='Språk'?(prefs().language420==='en'?'English':'Svenska'):title==='Steg och mående'?number420(prefs().stepGoal420):'';
   const b=btn('',()=>{settingsSection4=title;render();window.scrollTo(0,0);},'settings-nav4');
   b.append(icon(symbol),el('span','',title),el('small','settings-detail420',detail),icon('chevron-right'));c.append(b);
  }root.append(c);
 }
};
search34=function(){
 modal('Sök',()=>{
  const root=$('popupContent'),input=el('input'),results=el('div','search-results4');input.placeholder='Sök i din planering';input.type='search';root.append(input,results);
  function update(){
   results.replaceChildren();let q=input.value.trim().toLocaleLowerCase('sv');if(!q)return;
   function group(title,arr){if(!arr.length)return;results.append(el('h3','editorial-label',title));for(const [text,fn] of arr)results.append(btn(text,()=>{closeModal();fn();},'settings-nav4'));}
   const contains=(...v)=>v.join(' ').toLocaleLowerCase('sv').includes(q);
   group('Uppgifter',tasks().filter(t=>ordinary(t)&&!recurring4(t)&&!grocery4(t)&&contains(t.text,t.comment,list(t.category)?.name)).map(t=>[t.text,()=>edit(t)]));
   group('Vanor',tasks().filter(t=>recurring4(t)&&contains(t.text)).map(t=>[t.text,()=>trackerDetail4(t)]));
   group('Listor',[...data.lists.filter(l=>!l.hidden),otherList423()].filter(l=>contains(l.name)).map(l=>[l.name,()=>openList(l.id)]));
   group('Recept',specialData().recipes.filter(r=>contains(r.name,r.notes,recipeGroup423(r),...r.ingredients)).map(r=>[r.name,()=>{activeListTab4.set('Mat','collection');recipeOpen.add(r.id);openList('Mat');}]));
   group('Personer och presenter',people4().flatMap(p=>[[p.name,()=>{openGifts38.add(giftKey38('birthday',p.id));openList('Födelsedagar');}],...gifts38('birthday',p.id).map(g=>[g.text+' · '+p.name,()=>giftEditor38('birthday',p,g)])]).filter(x=>contains(x[0])));
   group('Projekt',data.lists.flatMap(l=>(data.projects4[l.id]||[]).filter(p=>contains(p.name)).map(p=>[p.name,()=>{activeListTab4.set(l.id,'project');openProject4.add(p.id);openList(l.id);}])));
   if(!results.children.length)results.append(el('p','empty37','Inga träffar'));
  }
  input.oninput=update;input.focus({preventScroll:true});
 });
};
const previousRender4=render;
render=function(){
 if(page==='routines'){page='habits';}
 previousRender4();
 const drafting=page==='planning'&&view==='drafts';
 $('routinesNav').classList.toggle('active',drafting);$('planningNav').classList.toggle('active',page==='planning'&&!drafting);
 $('draftsTab').hidden=true;
 $('bulkEditButton').hidden=true;$('bulkCompleteButton').hidden=true;$('globalAddButton').hidden=true;
 $('showCompletedButton').hidden=true;
 // A single, centred navigation strip for all three planning views.
 const planningNav=$('planningView').querySelector(':scope > nav');
 planningNav.hidden=drafting;
 const header=document.querySelector('.app-header'),actions=header.querySelector('.header-actions'),search=$('search34');
 header.classList.toggle('planning-header4',page==='planning'&&!drafting);
 if(search){search.onclick=search34;actions.prepend(search);}
 if(page==='planning')$('appTitle').textContent=drafting?'Utan datum':'';
 header.classList.toggle('undated-header401',drafting||page==='habits'||(page==='lists'&&listId===null));
 header.classList.toggle('dashboard-header417',page==='dashboard');
 let dashSubtitle=$('dashboardSubtitle417');
 if(page==='dashboard'){
  $('appTitle').textContent=greeting420();
  if(!dashSubtitle){dashSubtitle=el('small','dashboard-subtitle417');dashSubtitle.id='dashboardSubtitle417';header.querySelector('.header-title').append(dashSubtitle);}
  dashSubtitle.textContent=fmt(today(),{weekday:'long',day:'numeric',month:'short'}).replace('.','');
 }else dashSubtitle?.remove();
 if(page==='settings')$('appTitle').textContent=settingsSection4||'Inställningar';
 $('settingsButton').hidden=page==='settings';headerMore383.hidden=page!=='dashboard';
 if(page==='settings'){$('pageBackButton').hidden=false;$('pageBackButton').onclick=()=>{if(settingsSection4){settingsSection4='';render();window.scrollTo(0,0);}else navigateTo('dashboard');};}
 else $('pageBackButton').onclick=()=>{listId=null;filter='';render();};
 if(page==='planning'&&!drafting&&search){
   // Move the search into the tab row, outside the three equal-width tabs.
   planningNav.append(search);
 }
 if(page==='planning'&&view==='week'){
   const v=$('weekView');v.querySelector('.period-title')?.classList.add('underlined-period4');
 }
 document.documentElement.dataset.todayRing4=prefs().todayRing4?'on':'off';
 icons();
};
$('listsNav').dataset.dropType='list-picker413';
for(const [id,type] of [['dashboardNav','dashboard-day416'],['planningNav','date-picker416'],['routinesNav','undated-nav416'],['listsNav','list-picker413']])Object.assign($(id).dataset,{dropType:type,navDrop416:'true'});
$('routinesNav').onclick=()=>{view='drafts';navigateTo('planning');};
$('planningNav').onclick=()=>{if(view==='drafts')view='day';navigateTo('planning');};
$('settingsButton').onclick=()=>{settingsSection4='';navigateTo('settings');};
$('addHabit382').onclick=()=>taskEntry4({habit:true});
$('addRoutine382').onclick=()=>taskEntry4({habit:true});
/* 4.2.7 – wellness log (local, no simulated health sync). Shared across all views. */
function number420(n){return Number(n).toLocaleString(prefs().language420==='en'?'en-GB':'sv-SE');}
function greeting420(){
 const h=new Date().getHours();
 return h>=5&&h<11?'God morgon':h>=11&&h<18?'God eftermiddag':'God kväll';
}
function openPlanning420(v,d){
 view=v;navigateTo('planning');anchor=d;selected=d;render();
}
function moodOptions420(){return [['happy','Glad','☺'],['calm','Lugn','◡'],['neutral','Neutral','―'],['tired','Trött','﹏'],['stressed','Stressad','∿'],['sad','Ledsen','⌢']];}
function moodFace420(id){
 const v=moodOptions420().find(x=>x[0]===id);const face=el('span','mood-face420 mood-'+id+'420');face.setAttribute('aria-hidden','true');
 face.append(el('span','mood-eyes420'),el('span','mood-mouth420'));return face;
}
function wellnessData420(){migrateWellness420();return data.wellness420;}
function ring420(percent,large=false){
 const r=el('div','well-ring420'+(large?' daily-ring420':''));r.style.setProperty('--well-percent420',Math.max(0,Math.min(100,percent))+'%');
 r.setAttribute('role','img');r.setAttribute('aria-label',percent+'%');r.append(el('span','',percent+'%'));return r;
}
function openWellStats420(type){
 closeModal();statistics4=true;statsHabit417=type==='steps'?'__steps420':'__mood420';statsRange4='week';statsDate4=today();navigateTo('habits');
}
function wellnessHeader420(card,title,type,arrow){
 const h=card.querySelector('h3');h.replaceChildren(btn(title,()=>openWellStats420(type),'card-link420'));
 if(arrow){const b=btn('',()=>openWellStats420(type),'well-stat-arrow420');b.setAttribute('aria-label',title+' · Statistik');b.append(icon('chevron-right'));const header=el('div','well-head420');card.insertBefore(header,h);header.append(h,b);}
}
function stepCard420(arrow=true){
 const w=wellnessData420(),n=Object.hasOwn(w.steps,today())?Math.max(0,Number(w.steps[today()])||0):null,goal=prefs().stepGoal420;
 const c=editorialCard('Steg');c.classList.add('well-card420');wellnessHeader420(c,'Steg','steps',arrow);
 const b=btn('',()=>stepEditor420(),'well-step-content420');b.setAttribute('aria-label','Registrera steg');const txt=el('div','well-step-text420');txt.append(el('strong','',n===null?'–':number420(n)),el('small','', 'av '+number420(goal)+' steg'));
 b.append(txt,ring420(n===null?0:Math.round(n/goal*100)));c.append(b);return c;
}
function moodCard420(arrow=true){
 const w=wellnessData420(),chosen=(Array.isArray(w.moods[today()])?w.moods[today()]:[]).filter(id=>moodOptions420().some(m=>m[0]===id));
 const c=editorialCard('Mående');c.classList.add('well-card420');wellnessHeader420(c,'Mående','mood',arrow);
 const b=btn('',()=>moodEditor420(),'well-mood-content420');b.setAttribute('aria-label',chosen.length?'Ändra måendet: '+chosen.map(id=>moodOptions420().find(v=>v[0]===id)[1]).join(', '):'Logga måendet');
 const group=el('div','well-mood-faces420');if(chosen.length){chosen.slice(0,3).forEach(id=>group.append(moodFace420(id)));if(chosen.length>3)group.append(el('small','','+'+(chosen.length-3)));}else{group.append(moodFace420('happy'),el('small','','Hur mår du?'));}
 b.append(group,icon('plus'));c.append(b);return c;
}
function wellnessPair420(){const grid=el('div','well-pair420');grid.append(stepCard420(),moodCard420());return grid;}
function stepEditor420(day=today()){
 modal('Registrera steg',()=>{
  const root=$('popupContent'),d=specialField(root,'Datum',day,'date');d.max=today();
  const input=specialField(root,'Antal steg',Object.hasOwn(wellnessData420().steps,day)?String(wellnessData420().steps[day]):'','number');
  input.min='0';input.max='1000000';input.step='1';input.inputMode='numeric';
  const reset=()=>{input.value=Object.hasOwn(wellnessData420().steps,d.value)?String(wellnessData420().steps[d.value]):'';};d.onchange=reset;
  const submit=()=>{const n=Number(input.value);if(!d.value||d.value>today()||!input.value.trim()||!Number.isInteger(n)||n<0||n>1000000){alert(prefs().language420==='en'?'Enter a valid step count and date.':'Ange ett giltigt antal steg och datum.');return;}closeModal();change(()=>wellnessData420().steps[d.value]=n);};
  input.onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();submit();}};
  root.append(el('p','editorial-description','Registrera manuellt. Apple Hälsa är inte anslutet i webbappen.'));
  $('popupFooter').append(btn('Spara',submit,'primary-button'),btn('Ta bort registrering',()=>{if(d.value){closeModal();change(()=>delete wellnessData420().steps[d.value]);}},'secondary-button'));
  input.focus({preventScroll:true});
 });
}
function moodEditor420(day=today()){
 modal('Hur mår du idag?',()=>{
  const root=$('popupContent'),d=specialField(root,'Datum',day,'date');d.max=today();
  let selected=new Set(Array.isArray(wellnessData420().moods[day])?wellnessData420().moods[day]:[]);
  root.append(el('p','well-mood-tip420','Välj en eller flera känslor.'));
  const grid=el('div','mood-grid420');root.append(grid);
  const draw=()=>{grid.replaceChildren();for(const [id,title] of moodOptions420()){
    const b=btn('',()=>{selected.has(id)?selected.delete(id):selected.add(id);draw();localize420(grid);},'mood-option420');b.dataset.moodId420=id;b.setAttribute('aria-pressed',String(selected.has(id)));b.append(moodFace420(id),el('span','',title));grid.append(b);
  }};
  d.onchange=()=>{selected=new Set(Array.isArray(wellnessData420().moods[d.value])?wellnessData420().moods[d.value]:[]);draw();localize420(grid);};draw();
  $('popupFooter').append(btn('Spara',()=>{if(!d.value||d.value>today())return;closeModal();change(()=>{const w=wellnessData420();if(selected.size)w.moods[d.value]=[...selected];else delete w.moods[d.value];});},'primary-button'));
 });
}
function wellnessRanges420(a,b){
 if(statsRange4==='week')return dateArray(a,b).map((d,i)=>[d,d,(prefs().language420==='en'?['M','T','W','T','F','S','S']:['M','T','O','T','F','L','S'])[i]]);
 if(statsRange4==='month'){const r=[];for(let s=week(a)[0];s<=b;s=add(s,7))r.push([s<a?a:s,add(s,6)>b?b:add(s,6),'V'+isoWeekNumber(s)]);return r;}
 return Array.from({length:12},(_,i)=>{const d=date(new Date(parse(a).getFullYear(),i,1));return [...month(d),fmt(d,{month:'short'}).replace('.','')];});
}
function wellnessStats420(root,kind){
 const [a,b]=statsPeriod4(statsDate4),w=wellnessData420(),all=dateArray(a,b).filter(d=>d<=today()),ranges=wellnessRanges420(a,b);
 if(kind==='__steps420'){
  const known=all.filter(d=>Object.hasOwn(w.steps,d)),goal=prefs().stepGoal420,avg=known.length?Math.round(known.reduce((sum,d)=>sum+(Number(w.steps[d])||0),0)/known.length):0;
  const achieved=known.filter(d=>Number(w.steps[d])>=goal).length;
  const summary=editorialCard('Genomsnitt per dag'),top=el('div','stats-summary4');top.append(el('strong','stat-number4',known.length?number420(avg):'–'),el('span','editorial-description','steg'));summary.append(top,progressBar4(achieved,known.length),el('p','editorial-description',achieved+' av '+known.length+' registrerade dagar nådde målet'));root.append(summary);
  const chart=editorialCard('Steg över tid'),g=el('div','stats-bars4 well-stats-bars420'+(statsRange4==='year'?' stats-year404':''));
  for(const [x,y,label] of ranges){
   const dates=known.filter(d=>d>=x&&d<=y),value=dates.length?Math.round(dates.reduce((n,d)=>n+(Number(w.steps[d])||0),0)/dates.length):0;
   const cell=el('div','stats-bar4'),track=el('div','stats-bar-track4'),fill=el('span');
   const pct=Math.min(100,100*value/goal);fill.style.height=pct+'%';track.append(fill);
   cell.setAttribute('title',dates.length?number420(value)+' steg':'Ingen registrering');
   cell.append(el('small','stats-count404',dates.length?(statsRange4==='year'?Math.round(pct)+'%':number420(value)):'–'),track,el('small','',label));g.append(cell);
  }
  chart.append(g,el('p','editorial-description','Full stapel = stegmålet uppnått. Tomma dagar saknar registrering.'));root.append(chart);
  root.append(btn('Registrera steg',()=>stepEditor420(statsRange4==='week'&&a<=today()&&b<today()?b:today()),'secondary-button'));
 }else{
  const known=all.filter(d=>Array.isArray(w.moods[d])&&w.moods[d].length),summary=editorialCard('Mående över tid');
  const top=el('div','stats-summary4');top.append(el('strong','stat-number4',String(known.length)),el('span','editorial-description','registrerade dagar'));summary.append(top);
  const history=el('div','mood-history420');const shown=statsRange4==='week'?dateArray(a,b):known;
  for(const d of shown){const item=el('button','mood-history-day420');item.type='button';item.disabled=d>today();item.onclick=()=>moodEditor420(d);item.append(el('small','',statsRange4==='week'?fmt(d,{weekday:'short'}).replace('.',''):short(d)));
   const faces=el('div','well-mood-faces420');for(const id of w.moods[d]||[])if(moodOptions420().some(m=>m[0]===id))faces.append(moodFace420(id));if(!faces.childElementCount)faces.append(el('small','','–'));item.append(faces);history.append(item);}
  if(shown.length)summary.append(history);root.append(summary);
  const dist=editorialCard('Dagar per känsla');for(const [id,title] of moodOptions420()){
   const n=known.filter(d=>w.moods[d].includes(id)).length,line=el('div','mood-dist420');line.append(moodFace420(id),el('span','',title),el('span','',String(n)));dist.append(line,progressBar4(n,known.length));
  }
  root.append(dist,btn('Logga måendet',()=>moodEditor420(),'secondary-button'));
 }
}
function languageSettings420(root){
 const c=editorialCard('Språk / Language');
 for(const [id,title] of [['sv','Svenska'],['en','English']]){
  const b=btn('',()=>{prefs().language420=id;save();render();},'settings-nav4');
  b.append(el('span','',title));if(prefs().language420===id)b.append(icon('check'));c.append(b);
 }root.append(c);
}
function wellnessSettings420(root){
 const c=editorialCard('Stegmål'),line=el('label','editorial-setting'),x=el('input','step-goal-input420');x.type='number';x.min='1';x.max='100000';x.step='1';x.inputMode='numeric';x.value=String(prefs().stepGoal420);
 x.onchange=()=>{const n=Number(x.value);if(!Number.isInteger(n)||n<1||n>100000){x.value=prefs().stepGoal420;return;}prefs().stepGoal420=n;save();render();};
 line.append(el('span','','Steg per dag'),x);c.append(line);root.append(c);
 const source=editorialCard('Stegdata');source.append(el('p','','Apple Hälsa'),el('p','editorial-description','Inte ansluten i webbappen. Steg registreras manuellt.'));root.append(source);
}

initialized401=true;applyEditorial();save();render();
// The earlier DOMContentLoaded startup also uses this final renderer.

// Keyboard-safe popup bounds on iOS, including the home-screen web app.
function fitPopup401() {
 const viewport=window.visualViewport;
 if(!viewport)return;
 const root=document.documentElement;
 root.style.setProperty('--visual-height401',Math.round(viewport.height)+'px');
 root.style.setProperty('--visual-top401',Math.round(viewport.offsetTop||0)+'px');
}
window.visualViewport?.addEventListener('resize',fitPopup401,{passive:true});
window.visualViewport?.addEventListener('scroll',fitPopup401,{passive:true});
fitPopup401();


// 4.0.5 – sliding tab underline, including list and statistics tabs rebuilt on render.
function visibleTabStrips405(){
 return Array.from(document.querySelectorAll('.view-tabs')).filter(n=>!n.hidden&&n.getBoundingClientRect?.().width>0);
}
function tabSnapshot405(){
 const result=new Map();
 for(const n of visibleTabStrips405()){
  const line=n.querySelector('.tab-indicator405');
  if(!line||!n.dataset.slideKey405)continue;
  const r=line.getBoundingClientRect(),base=n.getBoundingClientRect();
  result.set(n.dataset.slideKey405,{left:r.left-base.left,width:r.width});
 }
 return result;
}
function syncTabStrips405(previous=new Map()){
 const scope=page==='lists'?'lists:'+String(listId||'home'):page;
 const seen=new Map();
 const motion=prefs().animations!==false&&!matchMedia('(prefers-reduced-motion: reduce)').matches;
 for(const n of visibleTabStrips405()){
  const tabs=Array.from(n.children).filter(b=>b.classList.contains('view-tab')&&!b.hidden&&b.getBoundingClientRect().width>0);
  const selected=tabs.find(b=>b.classList.contains('active'));
  if(tabs.length<2||!selected){n.classList.remove('slide-tabs405');n.querySelector('.tab-indicator405')?.remove();continue;}
  const group=scope+'|'+tabs.map(b=>b.textContent.trim()).join('|'),i=seen.get(group)||0;
  seen.set(group,i+1);const key=group+'|'+i;n.dataset.slideKey405=key;
  let line=n.querySelector('.tab-indicator405');
  if(!line){line=el('span','tab-indicator405');line.setAttribute('aria-hidden','true');n.append(line);}
  n.classList.add('slide-tabs405');
  const r=selected.getBoundingClientRect(),base=n.getBoundingClientRect();
  const next={left:r.left-base.left,width:r.width},from=previous.get(key);
  const position=p=>{line.style.transform='translateX('+p.left+'px)';line.style.width=p.width+'px';};
  // Set the old visible position even if a list/statistics render recreated the tab strip.
  // Flush layout before enabling CSS transitions; Safari otherwise coalesces both positions.
  line.style.transition='none';
  if(motion&&from&&(Math.abs(from.left-next.left)>.5||Math.abs(from.width-next.width)>.5)){
   position(from);line.getBoundingClientRect();
   line.style.transition='transform 380ms cubic-bezier(.22,.7,.2,1), width 380ms cubic-bezier(.22,.7,.2,1)';
  }
  position(next);
 }
}
const render405=render;
render=function(){
 const before=tabSnapshot405();
 render405();syncTabStrips405(before);
};
window.addEventListener('resize',()=>syncTabStrips405(),{passive:true});
syncTabStrips405();

/* 4.2.7 – presentation language. Stored task and list data remain unchanged. */
const labels420={"Nästa veckan":"Next week","Nästa månaden":"Next month","Den här veckan":"This week","Den här månaden":"This month","Välj själv":"Choose your own","Startar":"Starts","Klicka för att visa":"Click to view","Kommande":"Upcoming","Visa":"Show","Dölj":"Hide","Vecka 1":"Week 1","Återställ":"Restore","Lägg till ny lista":"Add new list","Allmänt":"General","Utseende":"Appearance","Avklarade uppgifter":"Completed tasks","Steg och mående":"Steps and mood","Visa på dashboarden":"Show on dashboard","Visa i förväg":"Show in advance","Stegdata":"Step data","Inte ansluten i webbappen":"Not connected in the web app","MIN PLANERING":"MY PLANNER","Vilken kategori?":"Which category?","Vilken underkategori?":"Which subcategory?","Ingen underkategori":"No subcategory","Utan kategori":"No category","När ska det göras?":"When should it be done?","Imorgon":"Tomorrow","Specifikt datum":"Specific date","Datumintervall":"Date range","Återkommande":"Recurring","Välj datum":"Choose date","Välj datumintervall":"Choose date range","Vilken tid?":"What time?","Klockslag (valfritt)":"Time (optional)","Ingen tid":"No time","Hur ofta?":"How often?","Varje dag":"Every day","Varje år":"Every year","Annat intervall":"Other interval","Vilket intervall?":"Which interval?","Hur många tillfällen?":"How many times?","När börjar vanan?":"When does the habit start?","Från idag":"From today","Nästa vecka":"Next week","Nästa månad":"Next month","Välj startdatum":"Choose start date","Startdatum":"Start date","Redigera uppgift":"Edit task","Uppgift":"Task","Kategori":"Category","Underkategori":"Subcategory","Upprepning":"Recurrence","Tid":"Time","Spara ändringar":"Save changes","Ta bort uppgift":"Delete task","Ta bort uppgiften?":"Delete task?","Ta bort":"Delete","Fortsätt":"Continue","Klar":"Done","Vad vill du göra regelbundet?":"What would you like to do regularly?","Hur mår du?":"How are you?","Välj en eller flera känslor.":"Choose one or more feelings.","Spara":"Save","Dagar per känsla":"Days per mood","Steg":"Steps","Mående":"Mood","Hur mår du idag?":"How are you feeling today?","Ändra":"Edit","Logga måendet":"Log mood","Ta bort registrering":"Remove entry","Genomsnitt per dag":"Daily average","Steg över tid":"Steps over time","Mående över tid":"Mood over time","Fördelning":"Breakdown","Stegmål":"Step goal","Steg per dag":"Steps per day","steg":"steps","Välj statistik":"Choose statistics","Stegstatistik":"Step statistics","Måendestatistik":"Mood statistics","Stäng":"Close","God morgon":"Good morning","God eftermiddag":"Good afternoon","God kväll":"Good evening","Att göra":"To-do","Inköp":"Shopping","Dagens framsteg":"Daily progress","Veckans vanor":"Weekly habits","Veckans framsteg":"Weekly progress","Utan datum":"Undated","Planering":"Planning","Listor":"Lists","Vanor":"Habits","Översikt":"Overview","Statistik":"Statistics","Dagligen":"Daily","Varje vecka":"Weekly","Varannan vecka":"Every other week","Varje månad":"Monthly","Hantera":"Manage","Pausade":"Paused","Arkiv":"Archive","Inga vanor":"No habits","Måluppfyllelse":"Goal completion","Registreringar över tid":"Registrations over time","Per vana":"By habit","Alla vanor":"All habits","Välj vana":"Select habit","Vecka":"Week","Månad":"Month","År":"Year","Idag":"Today","Denna veckan":"This week","Denna månaden":"This month","Inställningar":"Settings","Färgtema":"Theme","Språk / Language":"Language / Språk","Visa avklarade uppgifter":"Show completed tasks","Dagsvy":"Day view","Veckovy":"Week view","Månadsvy":"Month view","Mina listor":"My lists","Speciallistor":"Special lists","Hem":"Home","Jobb":"Work","Hälsa":"Health","Skönhet":"Beauty","Mat":"Food","Födelsedagar":"Birthdays","Sök":"Search","Sök uppgift":"Search tasks","Stäng sök":"Close search","Lägg till":"Add","Vad vill du göra?":"What would you like to do?","Skriv en uppgift…":"Enter a task…","Separera flera uppgifter med kommatecken":"Separate tasks with commas","Avbryt":"Cancel","Tillbaka":"Back","Till listor":"Back to lists","Nästa period":"Next period","Föregående period":"Previous period","Föregående månad":"Previous month","Huvudmeny":"Main navigation","Meny":"Menu","Startar 1 jan":"Starts 1 Jan","Grafit":"Graphite","Lavendel":"Lavender","Salvia":"Sage","Blågrå":"Blue-grey","Kalender, svep åt sidan för att byta månad":"Calendar, swipe to change month","Språk":"Language","Svenska":"Swedish","English":"English","Dagens uppgifter":"Today's tasks","Månadskalender":"Monthly calendar","Kalender":"Calendar","Födelsedagar visas":"Show birthdays","Dölj avklarade uppgifter":"Hide completed tasks","Dölj tomma block":"Hide empty cards","Alternativ":"Options","Övrigt":"Other","Övriga inköp":"Other purchases","Övriga vanor":"Other habits","Övriga listor":"Other lists","Ny lista":"New list","Ny uppgift":"New task","Alla uppgifter":"All tasks","Lägg till uppgift":"Add task","Lägg till vana":"Add habit","Lägg till inköp":"Add purchase","Lägg till uppgift utan datum":"Add undated task","Lägg till uppgift för vald dag":"Add task for selected day","Skriv en vana…":"Enter a habit…","Separera flera vanor med kommatecken":"Separate multiple habits with commas","Valfritt datum":"Choose a date","Inget datum":"No date","Återkommande vana":"Recurring habit","Gör till återkommande vana":"Make recurring","Hur vill du planera?":"How would you like to schedule it?","Flexibelt under perioden":"Flexible during the period","Specifika veckodagar":"Specific weekdays","Välj veckodagar":"Choose weekdays","Hur många år mellan tillfällena?":"How many years between occurrences?","Antal år":"Number of years","Annat antal":"Other amount","Annat årsintervall":"Other yearly interval","Varje kvartal":"Every quarter","Varje halvår":"Every six months","Vartannat år":"Every other year","Vart tredje år":"Every three years","Vart fjärde år":"Every four years","Vart femte år":"Every five years","Vart sjätte år":"Every six years","Från":"From","Till":"To","Denna vecka":"This week","Denna månad":"This month","Detta år":"This year","Detta året":"This year","Nästa år":"Next year","Lägg till födelsedag":"Add birthday","Födelsedag idag":"Birthday today","Nästa födelsedag":"Next birthday","Inga kommande födelsedagar":"No upcoming birthdays","Presenter":"Gifts","Lägg till present":"Add gift","Presentidé":"Gift idea","Inköpslista":"Groceries","Matinköp":"Groceries","Matvaror":"Groceries","Veckans mat":"Weekly meals","Veckomeny":"Meal plan","Veckoplanering":"Weekly planner","Recept":"Recipes","Ingredienser":"Ingredients","Lägg till recept":"Add recipe","Nytt recept":"New recipe","Planera inköp":"Plan shopping","Lägg till matvara":"Add grocery item","Handla":"Shop","Välj måltid":"Choose meal","Projekt":"Projects","Platser":"Places","Resor":"Trips","Samling":"Collection","Checklista":"Checklist","Personer":"People","Länk":"Link","Anteckning":"Note","Anteckningar":"Notes","Namn":"Name","Grupp":"Group","Välj vyer":"Choose views","Grupp i listöversikten":"List section","Underkategorier – en per rad":"Subcategories – one per line","Redigera lista":"Edit list","Dölj lista":"Hide list","Listinställningar":"List settings","Dold":"Hidden","Lägg till underkategori":"Add subcategory","Redigera":"Edit","Redigera namn":"Edit name","Ändra frekvens och start":"Change frequency and start","Redigera vana":"Edit habit","Historik":"History","Registrera":"Log","Visa statistik":"View statistics","Senaste veckorna":"Recent weeks","Pausa":"Pause","Återaktivera":"Resume","Arkivera":"Archive","Återställ från arkiv":"Restore from archive","Registrera steg":"Log steps","Antal steg":"Step count","Glad":"Happy","Lugn":"Calm","Neutral":"Neutral","Trött":"Tired","Stressad":"Stressed","Ledsen":"Sad","registrerade dagar":"logged days","Inte ansluten i webbappen. Steg registreras manuellt.":"Not connected in the web app. Steps are logged manually.","Registrera manuellt. Apple Hälsa är inte anslutet i webbappen.":"Log manually. Apple Health is not connected in the web app.","Full stapel = stegmålet uppnått. Tomma dagar saknar registrering.":"Full bar = step goal reached. Empty days have no entry.","Full stapel = uppnått mål. Flexibla tillfällen utan planerad dag räknas vid periodens slut.":"Full bar = goal met. Flexible occurrences without a scheduled day count at the end of the period.","Inget mål i den valda perioden":"No goal in the selected period","Ej startad":"Not started","Vilken vana vill du se statistik för?":"Which habit would you like to view?","Missade uppgifter":"Missed tasks","Flytta automatiskt":"Automatically move","Till idag / aktuell period":"To today / current period","Behåll datum":"Keep date","Till Utan datum":"To No date","Ta bort tidigare klockslag":"Remove previous time","Visa veckonummer":"Show week numbers","Visa dagliga framsteg":"Show daily progress","Markera dagens datum":"Highlight today","Läge":"Mode","Material":"Material","Bakgrund":"Background","Typsnitt":"Font","Textstorlek":"Text size","Ljust":"Light","Mörkt":"Dark","System":"System","Glas":"Glass","Klassiskt":"Classic","Tonad":"Tinted","Enfärgad":"Solid","Klassisk serif":"Classic serif","Modern":"Modern","Liten":"Small","Standard":"Standard","Stor":"Large","Genomskinlighet":"Transparency","Animationer":"Animations","Svartvit":"Monochrome","Notiser":"Notifications","Automatisering":"Automation","Semesterläge":"Vacation mode","Hantera semester":"Manage vacation","Missade vanor förs inte över som nya uppgifter.":"Missed habits are not carried forward as new tasks.","Notisscheman sparas här. Automatiska bakgrundsnotiser aktiveras i en senare version.":"Notification schedules are saved here. Automatic background notifications are planned for a later version.","Lägg till notis":"Add notification","Säkerhetskopiering":"Backup","Data och lagring":"Data and storage","Exportera säkerhetskopia":"Export backup","Importera säkerhetskopia":"Import backup","Papperskorg":"Trash","Om appen":"About the app","Min planering":"My planner","Alla funktioner är öppna under testperioden.":"All features are available during the test period.","Alla tre kodfiler är uppdaterade.":"All three app files are up to date.","Sök i din planering":"Search your planner","Inga träffar":"No results","Personer och presenter":"People and gifts","Inga uppgifter":"No tasks","Klart!":"All done!","Fler alternativ":"More options","Bocka av flera uppgifter":"Complete several tasks","Redigera uppgifter":"Edit tasks","Öppna länk":"Open link","Visa på karta":"View map","Hem & vardag":"Home & everyday","Personligt":"Personal","Arbete & ekonomi":"Work & finance","Projekt & upplevelser":"Projects & experiences","Städning":"Cleaning","Ekonomi":"Finances","Organisering":"Organising","Inredning":"Interiors","Underhåll":"Maintenance","Arbetsuppgifter":"Work tasks","Administration":"Administration","Karriär":"Career","Kompetensutveckling":"Professional development","Träning":"Exercise","Vård":"Care","Välmående":"Wellbeing","Hudvård":"Skincare","Hårvård":"Haircare","Kläder":"Clothes","Adress":"Address","Besökta":"Visited","Att besöka":"To visit","Datum":"Date","Uppgiftens namn":"Task name","Stäng sökning":"Close search","Tidsintervall":"Time range","Välj kategori":"Choose category","Tidpunkt":"Time","Ta bort uppgiften":"Delete task","Ta bort vana":"Delete habit","1 vecka innan":"1 week before","2 veckor innan":"2 weeks before","3 veckor innan":"3 weeks before","1 månad innan":"1 month before","Version 4.2.7 · testversion":"Version 4.2.7 · test version"};
Object.assign(labels420,{'Symbol':'Icon','Böcker':'Books','Studier':'Studies','Kaffe':'Coffee','Djur':'Pets','Musik':'Music','Blommor':'Flowers','Bil':'Car','Foto':'Photography','Teknik':'Technology','Favoriter':'Favourites','Lista':'List','Nuvarande symbol':'Current icon','Receptkategori':'Recipe category','Ny kategori':'New category','Namn på ny kategori':'New category name','Frukost':'Breakfast','Lunch & middag':'Lunch & dinner','Mellanmål':'Light meals','Snacks':'Snacks','Dessert & bakning':'Desserts & baking','Dryck':'Drinks','Lägg till uppgift utan kategori':'Add uncategorised task','Lägg till recept':'Add recipe','Spara recept':'Save recipe','Beskrivning':'Description','Portioner':'Servings','Tillagningstid':'Cooking time','Ingredienser – en per rad':'Ingredients – one per line','Tillagningsanteckningar':'Cooking notes','Receptlänk':'Recipe link','Redigera recept':'Edit recipe','Ta bort recept':'Delete recipe','Visa recept ⌄':'Show recipe ⌄','Dölj recept ⌃':'Hide recipe ⌃','Originalrecept':'Original recipe','Markera alla':'Select all','Inga anteckningar':'No notes'});
Object.assign(labels420,{'Ändra planerade dagar':'Change scheduled days','Behåll startdatum':'Keep start date','Bestämda dagar i perioden':'Scheduled days in the period','När i perioden?':'When in the period?','Månad i perioden':'Month in the period','Välj tidpunkt':'Choose timing','Veckodag i månaden':'Weekday in the month','Datum i månaden':'Date in the month','Vilken vecka i månaden?':'Which week of the month?','Veckodag':'Weekday','Första':'First','Andra':'Second','Tredje':'Third','Fjärde':'Fourth','Sista':'Last','Sista dagen':'Last day','Nästa tillfälle':'Next occurrence','Datum som saknas i en kortare månad blir månadens sista dag.':'Dates missing in shorter months become the last day of the month.'});
for(const [sv,en] of [['söndagen','Sunday'],['måndagen','Monday'],['tisdagen','Tuesday'],['onsdagen','Wednesday'],['torsdagen','Thursday'],['fredagen','Friday'],['lördagen','Saturday']])for(const [ord,eng] of [['Första','First'],['Andra','Second'],['Tredje','Third'],['Fjärde','Fourth'],['Sista','Last']])labels420[ord+' '+sv]=eng+' '+en;
Object.assign(labels420,{'Månadens vanor':'Monthly habits'});
const translatedText420=new WeakMap(),translatedAttr420=new WeakMap();
function uiText420(original){
 const leading=original.match(/^\s*/)[0],trailing=original.match(/\s*$/)[0];let t=original.trim();if(!t)return original;
 const direct=labels420[t]||labels420[t[0].toUpperCase()+t.slice(1)];
 if(direct)return leading+direct+trailing;
 if(t.startsWith('+ ')){const suffix=uiText420(t.slice(2));return leading+'+ '+suffix+trailing;}
 if(t.includes(' · ')){
  const pieces=t.split(' · '),mapped=pieces.map(uiText420);if(mapped.some((v,i)=>v!==pieces[i]))return leading+mapped.join(' · ')+trailing;
 }
 const rules=[
 [/^Vecka (\d+)$/,'Week $1'],[/^V\. ?(\d+)$/,'W. $1'],[/^V(\d+)$/,'W$1'],[/^Om (\d+) dagar?$/,'In $1 days'],[/^(\d+) år$/,'$1 years'],[/^(\d+) dagar$/,'$1 days'],[/^(\d+) tillfällen$/,'$1 occurrences'],[/^1 tillfälle$/,'1 occurrence'],[/^([\d.,\s]+) steg$/,'$1 steps'],[/^av ([\d.,\s]+) steg$/,'of $1 steps'],[/^([\d.,\s]+) av ([\d.,\s]+) tillfällen$/,'$1 of $2 occurrences'],[/^([\d.,\s]+) av ([\d.,\s]+) registrerade dagar nådde målet$/,'$1 of $2 logged days met the goal'],[/^([+-]?\d+) procentenheter$/,'$1 percentage points'],[/^(\d+) genomförda$/,'$1 completed'],[/^(\d+) kvar av mål$/,'$1 remaining'],[/^Nästa tillfälle (\d+)$/,'Next occurrence $1'],[/^Välj (\d+)–(\d+) tillfällen$/,'Choose $1–$2 occurrences'],[/^Var (\d+):e år$/,'Every $1 years'],[/^Visa statistik för (.+)$/,'View statistics for $1'],[/^Lägg till uppgift för (.+)$/,'Add task for $1'],[/^Bocka av (.+)$/,'Complete $1'],[/^Registrera (.+)$/,'Log $1'],[/^Ändra måendet: (.+)$/,'Edit mood: $1']
 ];
 for(const [re,sub] of [...rules,[/^Tillfälle (\d+) av (\d+)$/,'Occurrence $1 of $2'],[/^Månad (\d+)$/,'Month $1'],[/^Den (\d+):e$/,'Day $1']])if(re.test(t))return leading+t.replace(re,sub)+trailing;
 const dateWords={måndag:'Monday',tisdag:'Tuesday',onsdag:'Wednesday',torsdag:'Thursday',fredag:'Friday',lördag:'Saturday',söndag:'Sunday',mån:'Mon',tis:'Tue',ons:'Wed',tors:'Thu',tor:'Thu',fre:'Fri',lör:'Sat',sön:'Sun',januari:'January',februari:'February',mars:'March',april:'April',maj:'May',juni:'June',juli:'July',augusti:'August',september:'September',oktober:'October',november:'November',december:'December',jan:'Jan',feb:'Feb',mar:'Mar',apr:'Apr',jun:'Jun',jul:'Jul',aug:'Aug',sep:'Sep',okt:'Oct',nov:'Nov',dec:'Dec'};
 if(/^([A-Za-zÅÄÖåäö]+\.?)( \d+)?$/.test(t)&&dateWords[t.toLowerCase().replace(/\.$/,'')])return leading+dateWords[t.toLowerCase().replace(/\.$/,'')]+trailing;
 if(/\d/.test(t)&&/(måndag|tisdag|onsdag|torsdag|fredag|lördag|söndag|januari|februari|mars|april|maj|juni|juli|augusti|september|oktober|november|december|jan\.?|feb\.?|okt\.?|dec\.?)/i.test(t)){
  t=t.replace(/\b([A-Za-zÅÄÖåäö]+)\.?/g,(m,w)=>dateWords[w.toLowerCase()]||m);return leading+t+trailing;
 }
 return original;
}
function restoreLocale420(root=document){
 if(!root.querySelectorAll||!document.createTreeWalker)return;
 const walker=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);let node;
 while(node=walker.nextNode()){const previous=translatedText420.get(node);if(previous&&node.nodeValue===previous.translated){node.nodeValue=previous.original;}translatedText420.delete(node);}
 for(const n of root.querySelectorAll('[aria-label],[placeholder],[title]')){const originals=translatedAttr420.get(n);if(originals){for(const [attr,p] of Object.entries(originals))if(n.getAttribute(attr)===p.translated)n.setAttribute(attr,p.original);translatedAttr420.delete(n);}}
}
function localize420(root=document){
 if(!document.createTreeWalker||!root.querySelectorAll||prefs().language420!=='en')return;
 document.documentElement.lang='en';
 const taskNames=new Set(tasks().map(t=>t.text));
 // Do not translate personal task titles, recipient names or text fields.
 const skip=n=>n?.closest?.('script,style,textarea,.task-name-button,.habit-title4,.stats-habit-link417,.record-row4 .task-name-button,.gift38-row .task-name-button');
 const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);let n;
 while(n=w.nextNode()){
  if(skip(n.parentElement)||!n.nodeValue.trim()||taskNames.has(n.nodeValue.trim())&&n.parentElement?.classList.contains('popup-title'))continue;
  const old=translatedText420.get(n);if(old&&n.nodeValue===old.translated)continue;
  const original=n.nodeValue;
  const opt=n.parentElement?.closest?.('option');if(opt&&(!opt.hasAttribute('value'))){opt.value=opt.textContent;}
  const translated=uiText420(original);if(original!==translated){translatedText420.set(n,{original,translated});n.nodeValue=translated;}
 }
 for(const node of root.querySelectorAll('[aria-label],[placeholder],[title]')){
  const originals=translatedAttr420.get(node)||{};
  for(const attr of ['aria-label','placeholder','title'])if(node.hasAttribute(attr)){
   const original=node.getAttribute(attr),p=originals[attr];if(p&&original===p.translated)continue;
   const translated=uiText420(original);if(original!==translated){originals[attr]={original,translated};node.setAttribute(attr,translated);}
  }translatedAttr420.set(node,originals);
 }
 // The calendar has fixed Swedish one-letter labels. Position, not initial, defines each day.
 for(const group of root.querySelectorAll('.dashboard-calendar-grid,.month-weekdays')){
  const cells=Array.from(group.children).filter(x=>x.textContent.trim().length===1&&!x.classList.contains('dashboard-date'));
  cells.slice(0,7).forEach((cell,i)=>{const text=cell.firstChild;if(text?.nodeType===3){const original=text.nodeValue,translated=['M','T','W','T','F','S','S'][i];if(original!==translated){translatedText420.set(text,{original,translated});text.nodeValue=translated;}}});
 }
}
const renderLocalized420=render;render=function(){
 restoreLocale420();document.documentElement.lang=prefs().language420==='en'?'en':'sv';
 renderLocalized420();localize420();
};
const modalLocalized420=modal;modal=function(...args){
 restoreLocale420($('popupOverlay'));modalLocalized420(...args);localize420($('popupOverlay'));
};
render();
