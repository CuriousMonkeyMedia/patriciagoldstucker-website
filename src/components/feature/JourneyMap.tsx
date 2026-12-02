import { useState } from 'react';

type Pt = [number, number]; // [lon, lat]

const W = 420;
const H = 754;
const px = (lon: number) => (lon + 108) * 5.6;
const py = (lat: number) => (58 - lat) * 6.5;
const path = (pts: Pt[]) =>
  `M${pts.map(([lon, lat]) => `${px(lon).toFixed(1)} ${py(lat).toFixed(1)}`).join('L')}Z`;

// Stylised outlines (hand-simplified), one colour zone per part of the story.
const CANADA: Pt[] = [[-112,49],[-95,49],[-92,48.3],[-89.6,48],[-88.3,48.8],[-86,48.7],[-84.8,47.2],[-84.6,46.5],[-83.5,46],[-81.5,46],[-80.5,45.5],[-81.6,45.2],[-81.5,44.2],[-81.8,43.3],[-82.5,42.5],[-83,42.1],[-81.5,42.6],[-80,42.7],[-79,42.9],[-79.1,43.3],[-79.8,43.3],[-79.3,43.7],[-77.5,44],[-76.3,44.2],[-75,45],[-71.5,45],[-70.8,45.4],[-70.3,45.9],[-70,46.7],[-69.2,47.4],[-68.3,47.3],[-67.8,47],[-67.8,45.7],[-67.2,45.2],[-66,45.2],[-64.8,45.7],[-64.5,45.3],[-66.2,44.2],[-65.5,43.5],[-63.5,44.6],[-61,45.3],[-60,46],[-60.5,47],[-61.5,45.8],[-64,46.2],[-65,47.2],[-64.6,48],[-66.3,48.1],[-64.3,48.8],[-66.5,49.2],[-69,48.3],[-70.8,46.9],[-71.2,46.9],[-69.5,48.3],[-67.3,49.4],[-66.5,50.2],[-62,50.3],[-58.5,51.4],[-55.8,52.4],[-56,53.7],[-58,54.8],[-60.3,55.8],[-61.8,57.5],[-64.5,60],[-78,60],[-78.5,58.6],[-76.7,57.2],[-76.6,56],[-78.5,54.8],[-79.5,54.6],[-79,52.5],[-79,51.5],[-80.5,51.3],[-82.2,52.9],[-82.3,55.1],[-85,55.3],[-88,56.5],[-92.5,57],[-94.5,58.8],[-94.5,60],[-112,60]];
const NEWFOUNDLAND: Pt[] = [[-59.3,47.7],[-58.3,49],[-57.3,50.7],[-55.6,51.5],[-56.8,49.8],[-55,49.4],[-53.6,49],[-53,47.8],[-53.6,46.7],[-55.8,46.9]];
const NORTHEAST: Pt[] = [[-79.8,42.2],[-79,42.8],[-79.1,43.3],[-76.8,43.3],[-76.2,44],[-75,45],[-71.5,45],[-70.8,45.4],[-70.3,45.9],[-70,46.7],[-69.2,47.4],[-68.3,47.3],[-67.8,47],[-67.8,45.7],[-67,44.8],[-68.8,44.3],[-70.2,43.6],[-70.8,42.8],[-71,42.3],[-70.6,41.9],[-70,42],[-70,41.7],[-71.3,41.5],[-73.6,41],[-72,41],[-74,40.6],[-74.7,41.4],[-75.4,42],[-79.8,42]];
const MIDATLANTIC: Pt[] = [[-80.5,42],[-79.8,42.2],[-79.8,42],[-75.4,42],[-74.7,41.4],[-74,40.6],[-74.1,39.7],[-74.9,38.9],[-75.5,39.4],[-75.1,38.4],[-75.9,37.1],[-76.3,37.4],[-75.9,36.55],[-81.7,36.6],[-83.6,36.6],[-82,37.5],[-82.6,38.2],[-80.6,40]];
const SOUTHEAST: Pt[] = [[-75.9,36.55],[-75.5,35.3],[-76.6,34.6],[-78,33.9],[-79.2,33.2],[-81,32],[-81.4,30.7],[-81,29.2],[-80.5,28.3],[-80,26.8],[-80.2,25.5],[-81.1,25.1],[-81.8,26.1],[-82.7,27.7],[-82.7,29],[-84,30.1],[-85.3,29.7],[-87.5,30.3],[-87.6,31],[-85,31],[-85.2,32.9],[-85.6,35],[-84.3,35],[-81.7,36.6]];
const REST_US: Pt[] = [[-112,49],[-95,49],[-92,48.3],[-89.6,48],[-91.5,47],[-92,46.7],[-90.5,46.8],[-88,47.3],[-87.3,46.5],[-84.7,46.5],[-84,46],[-84.8,45.8],[-83.4,45.2],[-83.4,44.2],[-82.6,43.9],[-82.4,43],[-83.2,42],[-82.7,41.5],[-81.5,41.5],[-80.5,42],[-80.6,40],[-82.6,38.2],[-82,37.5],[-83.6,36.6],[-81.7,36.6],[-84.3,35],[-85.6,35],[-85.2,32.9],[-85,31],[-87.6,31],[-87.5,30.3],[-89.5,30.2],[-89.2,29.1],[-91.5,29.5],[-94,29.6],[-95.8,28.6],[-97.3,27.3],[-97.2,25.9],[-99.2,26.5],[-100.5,28.5],[-102.7,29.7],[-104.5,29.6],[-106.5,31.8],[-112,31.4]];
const LAKE: Pt[] = [[-87.6,41.7],[-86.5,41.9],[-86.3,43.5],[-86,45],[-85,45.8],[-87,45.7],[-88,44.6],[-87.8,43]];
const MEXICO_CA: Pt[] = [[-112,31.4],[-106.5,31.8],[-104.5,29.6],[-102.7,29.7],[-100.5,28.5],[-99.2,26.5],[-97.2,25.9],[-97.8,22.5],[-97.2,20.6],[-96.1,19.2],[-94.5,18.2],[-92,18.6],[-90.7,19.4],[-90.4,20.8],[-88,21.6],[-86.8,21.2],[-87.5,19.5],[-88.2,18.3],[-88.7,15.8],[-86,15.9],[-83.3,15],[-83.7,11.5],[-82,9],[-79.8,9.4],[-77.4,8.6],[-77.9,7.3],[-79.5,8.9],[-80.4,7.4],[-82.9,8.2],[-85.7,10],[-87.5,12.9],[-91.5,14],[-94.5,16.2],[-98.5,16.3],[-102,18],[-105.5,20.3],[-105.6,22.6],[-108.8,25.6],[-111,28],[-112,29.5]];
const CUBA: Pt[] = [[-84.9,21.9],[-82.5,23.1],[-79.5,22.8],[-75.6,21],[-74.2,20.2],[-77.5,19.9],[-78,20.7],[-82,22.3]];
const HISPANIOLA: Pt[] = [[-74.4,18.4],[-73,19.9],[-70,19.8],[-68.4,18.6],[-71.5,17.9]];
const SOUTH_AMERICA: Pt[] = [[-77.4,8.6],[-76,9.3],[-74.8,11],[-72,12.1],[-71.3,11],[-70,12],[-68,10.7],[-64,10.5],[-61.9,10.7],[-60.5,8.5],[-57.5,6.3],[-54,5.9],[-51.5,4.2],[-50,1.8],[-50,0],[-48,-0.7],[-44.5,-2.4],[-41,-2.9],[-37.5,-4.6],[-35.3,-5.3],[-34.8,-7.5],[-36.5,-10.7],[-38.5,-13],[-39,-17],[-40.8,-21.5],[-42,-22.9],[-45,-23.5],[-48,-25.5],[-48.7,-28.3],[-51.5,-31.5],[-53.5,-34],[-56,-34.8],[-58.3,-34],[-57,-36.3],[-58,-38.2],[-62,-39],[-62.2,-40.8],[-65,-41],[-63.7,-42.5],[-65.3,-44.5],[-67.4,-46],[-65.8,-47.8],[-69,-50.8],[-68.4,-52.4],[-65.2,-54.7],[-68.5,-55.4],[-72,-53.8],[-75,-51],[-75.4,-47],[-73,-43],[-73.7,-39],[-72.8,-36],[-71.5,-32],[-70.5,-26],[-70.3,-18.3],[-73,-16.5],[-76.2,-14],[-77.5,-11.5],[-79.5,-7.5],[-81.2,-5.5],[-80.3,-3.3],[-80.8,-1.5],[-80,0.8],[-78.6,2],[-77.2,3.8],[-77.5,6.5],[-77.9,7.3]];

type Zone = 'canada' | 'northeast' | 'midatlantic' | 'southeast' | 'south';

const ZONES: { id: Zone; fill: string; shapes: Pt[][] }[] = [
  { id: 'canada', fill: '#E5B567', shapes: [CANADA, NEWFOUNDLAND] },
  { id: 'northeast', fill: '#B45309', shapes: [NORTHEAST] },
  { id: 'midatlantic', fill: '#D08A3A', shapes: [MIDATLANTIC] },
  { id: 'southeast', fill: '#92400E', shapes: [SOUTHEAST] },
  { id: 'south', fill: '#C2703D', shapes: [SOUTH_AMERICA] },
];

// Place names and wording come from the original site.
const STOPS: { city: string; text: string; zone: Zone; at: Pt; label: [number, number]; anchor: 'start' | 'end' }[] = [
  { city: 'Montreal', text: 'Where the love of novels began', zone: 'canada', at: [-73.57, 45.5], label: [158, 70], anchor: 'end' },
  { city: 'South America', text: 'Cultural richness and discovery', zone: 'south', at: [-55.49, -8.78], label: [283, 462], anchor: 'start' },
  { city: 'Miami', text: 'Vibrant multicultural experiences', zone: 'southeast', at: [-80.19, 25.76], label: [195, 200], anchor: 'start' },
  { city: 'Washington DC', text: 'Building connections and business', zone: 'midatlantic', at: [-77.04, 38.91], label: [252, 151], anchor: 'start' },
  { city: 'New York', text: 'The pulse of creativity', zone: 'northeast', at: [-74.01, 40.71], label: [252, 130], anchor: 'start' },
  { city: 'Boston', text: 'Home and inspiration', zone: 'northeast', at: [-71.06, 42.36], label: [252, 109], anchor: 'start' },
];

export default function JourneyMap() {
  const [active, setActive] = useState<number | null>(null);
  const zone = active === null ? null : STOPS[active].zone;

  return (
    <div className="grid items-center gap-10 lg:grid-cols-[6fr_5fr] lg:gap-16">
      <div className="journey-map mx-auto w-full max-w-[420px]" data-no-reveal>
        <svg viewBox={`0 0 ${W} ${H}`} className="block h-auto w-full" role="img" aria-label="Map of the Americas with coloured zones for Montreal, Boston, New York, Washington DC, Miami and South America">
          <g fill="#E3D5BC" stroke="#F5F1E8" strokeWidth="1.5" strokeLinejoin="round">
            {[REST_US, MEXICO_CA, CUBA, HISPANIOLA].map((s, i) => <path key={i} d={path(s)} />)}
          </g>
          {ZONES.map((z) => (
            <g
              key={z.id}
              fill={z.fill}
              stroke="#F5F1E8"
              strokeWidth="1.5"
              strokeLinejoin="round"
              className="journey-zone"
              style={{ opacity: zone === null ? 0.85 : zone === z.id ? 1 : 0.3 }}
            >
              {z.shapes.map((s, i) => <path key={i} d={path(s)} />)}
            </g>
          ))}
          <path d={path(LAKE)} fill="#F5F1E8" />
          {STOPS.map((s, i) => {
            const x = px(s.at[0]);
            const y = py(s.at[1]);
            const on = active === i;
            return (
              <g key={s.city} className="cursor-pointer" onClick={() => setActive(on ? null : i)}>
                {s.city !== 'South America' && <line x1={x} y1={y} x2={s.label[0] + (s.anchor === 'start' ? -5 : 5)} y2={s.label[1] - 5} stroke="#78350F" strokeWidth="0.9" />}
                <circle cx={x} cy={y} r={on ? 5.5 : 3.8} fill="#F5F1E8" stroke="#78350F" strokeWidth="1.8" />
                <text
                  x={s.label[0]}
                  y={s.label[1]}
                  textAnchor={s.anchor}
                  fontSize="15"
                  className="font-display"
                  fill="#2C1810"
                  stroke="#F5F1E8"
                  strokeWidth="3"
                  strokeLinejoin="round"
                  paintOrder="stroke"
                  fontWeight={on ? 700 : 400}
                >
                  {s.city}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      <ul className="divide-y divide-brown/10 border-y border-brown/10">
        {STOPS.map((s, i) => {
          const on = active === i;
          return (
            <li key={s.city}>
              <button
                type="button"
                aria-pressed={on}
                onClick={() => setActive(i)}
                onPointerEnter={(e) => e.pointerType === 'mouse' && setActive(i)}
                onPointerLeave={(e) => e.pointerType === 'mouse' && setActive(null)}
                className={`flex w-full items-center gap-4 px-3 py-4 text-left transition-colors duration-300 ${on ? 'bg-amber-100/60' : ''}`}
              >
                <span aria-hidden="true" className="h-4 w-4 shrink-0 rounded-full" style={{ background: ZONES.find((z) => z.id === s.zone)?.fill }} />
                <span>
                  <span className="block font-display text-xl leading-tight text-brown">{s.city}</span>
                  <span className="block text-ink/80">{s.text}</span>
                </span>
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
