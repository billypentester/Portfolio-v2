// Vector paths of the BP mark. Keep in sync with public/images/logo.svg and favicon.svg.
// Cyan runs slightly under blue where they meet, so it must be drawn first.
const CYAN_PATH =
  'M223.5 8.64A55 55 0 0 0 212.5 13.48L33 117.11A55 55 0 0 0 5.5 164.74L5.5 371.26A55 55 0 0 0 33 418.89L212.5 522.52A55 55 0 0 0 260 526.13L260 484.55L249.15 490.82A18.3 18.3 0 0 1 230.85 490.82L51.35 387.18A18.3 18.3 0 0 1 42.2 371.33L42.2 164.67A18.3 18.3 0 0 1 51.35 148.82L184.7 71.83L184.7 159.7A66 66 0 0 0 158 154.3L76.7 154.3L76.7 382.8L164.2 382.8A70 70 0 0 0 224.8 347.8L301 215.8L259 215.8L220.8 282.9A60 60 0 0 0 195 263.9A49.3 49.3 0 0 0 221.5 220.3L221.5 50.58L223.5 49.43ZM114 191.7L155.5 191.7A28.4 28.4 0 0 1 155.5 248.5L114 248.5ZM114 284.7L163.5 284.7A30.4 30.4 0 0 1 163.5 345.5L114 345.5Z'
const BLUE_PATH =
  'M221.5 9.31A55 55 0 0 1 267.5 13.48L447 117.11A55 55 0 0 1 474.5 164.74L474.5 371.26A55 55 0 0 1 447 418.89L267.5 522.52A55 55 0 0 1 258 526.86L258 320.1L336.2 320.1A30.2 30.2 0 0 0 366.4 289.9L366.4 221.9A30.2 30.2 0 0 0 336.2 191.7L258 191.7L258 154.3L338.5 154.3A64.8 64.8 0 0 1 403.3 219.1L403.3 292.7A64.8 64.8 0 0 1 338.5 357.5L295.2 357.5L295.2 464.23L428.65 387.18A18.3 18.3 0 0 0 437.8 371.33L437.8 164.67A18.3 18.3 0 0 0 428.65 148.82L249.15 45.18A18.3 18.3 0 0 0 230.85 45.18L221.5 50.58Z'

type LogoProps = Pick<React.SVGProps<SVGSVGElement>, 'className' | 'width' | 'height'>

// Decorative: always shown next to the name. Plain attributes only, so next/og can render it too.
export default function Logo(props: LogoProps) {
  return (
    <svg viewBox="0 0 480 536" aria-hidden="true" {...props}>
      <path fill="#00d3fb" d={CYAN_PATH} />
      <path fill="#1c4bd6" d={BLUE_PATH} />
    </svg>
  )
}
