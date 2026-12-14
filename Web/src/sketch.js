// The four silhouette studies share bone-colored contours and two pigments.
// All coordinates and line widths are in the 64-unit drawing space.
const plates = {
  legs: `
    <path fill="#8e643f" d="M31 50 Q45 41 52 46 L56 49 Q48 49 43 54 L31 55Z"/>
    <path fill="#357663" d="M9 12 C15 4 26 3 34 9 C41 15 45 22 41 26
      Q38 30 30 31 L19 36 Q23 43 33 50 L45 49 Q52 48 56 52 L59 55
      Q54 54 49 55 L34 58 Q28 59 25 54 L10 39 Q7 34 13 30 L18 25
      Q12 22 11 17"/>
    <path fill="#c58a54" stroke="none" d="M12 12 Q20 4 30 10 Q23 10 20 17 L17 21Z
      M13 39 L28 51 L32 56 Q28 56 25 52Z"/>
    <path stroke-width="1.7" d="M29 12 Q39 22 34 25 Q29 29 18 25 M13 35 Q16 31 21 29
      M30 50 L34 55 M39 51 L40 55 M46 51 Q50 51 51 55"/>
    <path fill="#c58a54" d="M30 57 Q37 54 43 55 Q48 56 49 60 L42 59 L34 59"/>
    <path stroke="#a5ccaa" stroke-width="1.6" d="M26 13 L22 18 M29 17 L26 21 M15 41 L20 45"/> `,
  fins: `
    <path fill="#357968" d="M7 47 Q12 15 52 5 Q43 16 50 21 Q46 28 54 32
      Q50 40 59 44 Q34 47 16 56 Q10 54 7 47Z"/>
    <path fill="#21594d" stroke="none" d="M13 47 Q26 28 45 25 L23 41 L52 34 L17 51Z"/>
    <path fill="#c88d57" d="M8 45 Q15 14 52 5 Q26 19 12 48"/>
    <path stroke-width="1.8" d="M12 47 Q25 24 49 21 M14 48 Q31 32 53 32
      M16 51 Q36 42 56 44"/>
    <path stroke="#9dd5b5" stroke-width="1.5" d="M31 25 L43 16 M33 32 L43 27 M32 41 L46 37"/>
    <path fill="#ba7e4c" d="M5 51 L9 44 Q17 46 20 54 L13 59"/>
    <path stroke-width="1.6" d="M10 49 L14 53"/> `,
  armor: `
    <path fill="#26564d" d="M6 32 Q6 18 20 11 Q32 6 45 10 Q56 16 58 30
      L54 45 Q49 53 34 58 Q19 55 11 48Z"/>
    <path fill="#3d806d" d="M7 29 L20 24 L30 39 L16 46 L8 41Z
      M43 21 L56 24 L57 36 L48 42 L36 35Z"/>
    <path fill="#b87b47" d="M14 18 Q16 11 24 7 Q36 4 44 11 L48 18
      L35 30 Q29 32 14 18Z"/>
    <path fill="#2c675a" d="M15 26 Q28 24 32 15 Q39 22 49 23
      L47 34 Q42 41 33 45 Q17 40 15 26Z"/>
    <path fill="#407c66" d="M17 42 Q28 40 33 31 Q39 37 50 37
      L47 49 Q41 56 34 58 Q21 54 17 42Z"/>
    <path stroke-width="1.7" d="M31 8 L32 12 M32 21 L33 28 M33 37 L34 53"/>
    <path stroke="#accdab" stroke-width="1.6" d="M21 28 Q25 33 29 34
      M39 29 L44 26 M24 44 L30 48 M39 44 L44 41"/>
    <path stroke="#dfab6e" stroke-width="2.2" d="M9 23 L13 19 M53 29 L52 34 M14 48 L18 51"/> `,
  wings: `
    <path fill="#357367" d="M5 50 Q10 31 21 16 Q27 7 37 10 Q50 13 60 25
      Q45 20 45 35 Q34 30 31 46 Q22 43 18 56 Q13 49 5 50Z"/>
    <path fill="#285345" stroke="none" d="M12 44 Q26 35 29 15 L30 42 Q24 40 18 51Z"/>
    <path fill="#b87b4b" d="M6 48 Q10 32 21 16 Q26 8 36 10 Q50 12 60 25
      Q42 13 30 14 Q22 16 17 30 L10 48Z"/>
    <path d="M26 12 Q26 6 32 5 L30 11 M29 14 Q43 21 45 35
      M29 14 Q34 29 31 46 M29 14 Q26 37 18 56"/>
    <path stroke="#99c8a6" stroke-width="1.5" d="M21 31 L25 22 M27 39 L29 31 M36 24 L40 30 M42 19 L47 21"/>
    <path fill="#d4a867" d="M24 15 Q26 10 30 12 Q33 16 28 18Z"/> `
}

export function sketch(trait) {
  if (!Object.hasOwn(plates,trait)) return ''
  return `<svg class="sketch" viewBox="0 0 64 64" aria-hidden="true" focusable="false">
    <g fill="none" stroke="#f5e4bd" stroke-width="2.35" stroke-linecap="round" stroke-linejoin="round">
      ${plates[trait]}
    </g>
  </svg>`
}
