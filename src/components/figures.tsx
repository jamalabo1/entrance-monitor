import React from "react";

/*
 * Figures for the Entrance Monitor case study. Inline SVG drawn from the
 * page's data, coloured through the design tokens in global.css.
 */

type Bar = {
    label: string;
    value: number;
    detail?: string;
};

/**
 * One series, vertical bars. The tallest bar carries its value; every bar
 * shows its value on hover, and the numbers are also listed under the chart.
 */
export function ColumnChart({bars, unit, caption, width = 780, height = 200}: {
    bars: readonly Bar[]; unit: string; caption: string; width?: number; height?: number;
}) {
    const top = 22;
    const bottom = 26;
    const plot = height - top - bottom;
    const max = Math.max(...bars.map((bar) => bar.value), 1);
    const slot = width / bars.length;
    const barWidth = Math.min(36, slot - 6);

    return (
        <figure className="cs-chart">
            <svg viewBox={`0 0 ${width} ${height}`} role="img" aria-label={caption}>
                <line className="cs-axis" x1={0} x2={width} y1={top + plot} y2={top + plot}/>
                {bars.map((bar, index) => {
                    const h = (bar.value / max) * plot;
                    const x = index * slot + (slot - barWidth) / 2;
                    const y = top + plot - h;
                    const peak = bar.value === max;
                    return (
                        <g className="cs-bar" key={bar.label}>
                            <title>{`${bar.label}: ${bar.value} ${unit}`}</title>
                            <rect className="cs-hit" x={index * slot} y={0} width={slot} height={top + plot}/>
                            {h > 0 ? (
                                <path
                                    className={peak ? "cs-mark cs-mark-peak" : "cs-mark"}
                                    d={roundedTop(x, y, barWidth, h, Math.min(4, h))}
                                />
                            ) : null}
                            <text
                                className={peak ? "cs-value cs-value-peak" : "cs-value"}
                                x={x + barWidth / 2}
                                y={y - 6}
                                textAnchor="middle"
                            >
                                {bar.value}
                            </text>
                            <text className="cs-tick" x={x + barWidth / 2} y={height - 8} textAnchor="middle">
                                {bar.label}
                            </text>
                        </g>
                    );
                })}
            </svg>
            <figcaption>{caption}</figcaption>
        </figure>
    );
}

/** One series, horizontal bars with every value labelled (few bars, values matter). */
export function BarList({bars, unit, caption, scaleMax}: {
    bars: readonly Bar[]; unit: string; caption: string; scaleMax?: number;
}) {
    // scaleMax lets charts that sit side by side share one scale.
    const max = scaleMax ?? Math.max(...bars.map((bar) => bar.value), 1);
    return (
        <figure className="cs-chart">
            <ul className="cs-barlist" aria-label={caption}>
                {bars.map((bar) => (
                    <li key={bar.label} title={`${bar.label}: ${bar.value}${unit}`}>
                        <span className="cs-barlist-label">{bar.label}</span>
                        <span className="cs-barlist-track">
                            <span className="cs-barlist-fill" style={{width: `${(bar.value / max) * 100}%`}}/>
                        </span>
                        <span className="cs-barlist-value">
                            {bar.value}{unit}
                            {bar.detail ? <small>{bar.detail}</small> : null}
                        </span>
                    </li>
                ))}
            </ul>
            <figcaption>{caption}</figcaption>
        </figure>
    );
}

function roundedTop(x: number, y: number, w: number, h: number, r: number) {
    return `M${x},${y + h} V${y + r} Q${x},${y} ${x + r},${y} H${x + w - r} Q${x + w},${y} ${x + w},${y + r} V${y + h} Z`;
}

function Node({x, y, w, h = 44, title, sub, kind = "stage"}: {
    x: number; y: number; w: number; h?: number; title: string; sub?: string; kind?: "stage" | "daemon" | "tap" | "device";
}) {
    return (
        <g className={`cs-node cs-node-${kind}`}>
            <rect x={x} y={y} width={w} height={h} rx={6}/>
            <text className="cs-node-title" x={x + w / 2} y={sub ? y + 19 : y + h / 2 + 4} textAnchor="middle">{title}</text>
            {sub ? <text className="cs-node-sub" x={x + w / 2} y={y + 34} textAnchor="middle">{sub}</text> : null}
        </g>
    );
}

export function ArchitectureDiagram() {
    const stage = {w: 125, y: 124};
    const xs = [196, 341, 486, 631];
    const mid = (i: number) => xs[i] + stage.w / 2;
    // Statistics taps the bus beside each stage whose topic it records.
    const statsTaps = [mid(0) + 14, mid(2), mid(3) - 14];
    return (
        <figure className="cs-figure cs-figure-arch">
            <svg viewBox="0 0 820 340" role="img"
                 aria-label="On-prem, the camera feeds an Android phone under Termux that restreams it with mediamtx and drives the speaker. Over WireGuard the stream reaches the stream obtainer, object detector, blockage and aggregator stages in one process; detector and blockage call Python daemons over shared memory. Observer subscribes to every topic; statistics subscribes to the stream obtainer, blockage, aggregator and audio controller; the audio controller sends alerts back to the phone through forwarder_rev.">
                <defs>
                    <marker id="cs-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
                        <path d="M0,0 L10,5 L0,10 z" className="cs-arrowhead"/>
                    </marker>
                </defs>

                <rect className="cs-region" x={8} y={56} width={124} height={272} rx={8}/>
                <text className="cs-region-label" x={18} y={74}>ON-PREM · NAT</text>
                <Node x={20} y={84} w={100} h={36} title="Camera" kind="device"/>
                <Node x={20} y={134} w={100} title="Phone · Termux" sub="mediamtx" kind="device"/>
                <Node x={20} y={240} w={70} h={40} title="Speaker" kind="device"/>
                <line className="cs-link" x1={70} x2={70} y1={120} y2={132} markerEnd="url(#cs-arrow)"/>
                <line className="cs-link" x1={55} x2={55} y1={178} y2={238} markerEnd="url(#cs-arrow)"/>

                <rect className="cs-tunnel" x={142} y={56} width={30} height={272} rx={4}/>
                <text className="cs-tunnel-label" transform="translate(162 236) rotate(-90)" textAnchor="middle">WireGuard</text>

                <rect className="cs-region" x={182} y={8} width={630} height={324} rx={8}/>
                <text className="cs-region-label" x={196} y={28}>GCP · SPOT L4 VM · ONE PROCESS</text>

                <Node x={xs[1]} y={40} w={stage.w} title="Python daemon" sub="YOLO11-seg" kind="daemon"/>
                <Node x={xs[2]} y={40} w={stage.w} title="Python daemon" sub="reach planner" kind="daemon"/>

                <Node x={xs[0]} y={stage.y} w={stage.w} title="Stream obtainer"/>
                <Node x={xs[1]} y={stage.y} w={stage.w} title="Object detector"/>
                <Node x={xs[2]} y={stage.y} w={stage.w} title="Blockage"/>
                <Node x={xs[3]} y={stage.y} w={stage.w} title="Aggregator"/>

                {[1, 2].map((i) => (
                    <g key={i}>
                        <line className="cs-link cs-link-shm" x1={xs[i] + stage.w / 2} x2={xs[i] + stage.w / 2} y1={86} y2={122}
                              markerStart="url(#cs-arrow)" markerEnd="url(#cs-arrow)"/>
                        <text className="cs-link-label" x={xs[i] + stage.w / 2 + 8} y={108}>shm</text>
                    </g>
                ))}
                {[0, 1, 2].map((i) => (
                    <line key={i} className="cs-link" x1={xs[i] + stage.w} x2={xs[i + 1] - 2} y1={146} y2={146} markerEnd="url(#cs-arrow)"/>
                ))}
                <line className="cs-link" x1={120} x2={xs[0] - 2} y1={152} y2={152} markerEnd="url(#cs-arrow)"/>
                <text className="cs-link-label" x={157} y={144} textAnchor="middle">RTSP</text>

                <line className="cs-bus" x1={196} x2={756} y1={206} y2={206}/>
                <text className="cs-link-label" x={(mid(1) + mid(2)) / 2} y={200} textAnchor="middle">message bus</text>
                {xs.map((x) => (
                    <line key={x} className="cs-link cs-link-tap" x1={x + stage.w / 2} x2={x + stage.w / 2} y1={168} y2={206}/>
                ))}

                <Node x={xs[0]} y={238} w={stage.w} title="Observer" sub="live dashboard" kind="tap"/>
                <Node x={xs[2]} y={238} w={stage.w} title="Statistics" sub="episodes · clips" kind="tap"/>
                <Node x={xs[3]} y={238} w={stage.w} title="Audio controller" sub="lease · timeline"/>
                {[0, 3].map((i) => (
                    <line key={i} className="cs-link cs-link-tap" x1={mid(i)} x2={mid(i)} y1={206} y2={236}
                          markerEnd="url(#cs-arrow)"/>
                ))}
                <polyline className="cs-link cs-link-tap"
                          points={`${statsTaps[0]},206 ${statsTaps[0]},222 ${statsTaps[2]},222 ${statsTaps[2]},206`}/>
                <line className="cs-link cs-link-tap" x1={statsTaps[1]} x2={statsTaps[1]} y1={206} y2={236}
                      markerEnd="url(#cs-arrow)"/>
                <line className="cs-link cs-link-tap" x1={xs[3]} x2={xs[2] + stage.w + 2} y1={260} y2={260}
                      markerEnd="url(#cs-arrow)"/>
                {statsTaps.map((x) => (
                    <circle key={x} className="cs-tap-dot" cx={x} cy={206} r={3.5}/>
                ))}

                <polyline className="cs-link" points={`${mid(3)},282 ${mid(3)},314 110,314 110,180`}
                          markerEnd="url(#cs-arrow)"/>
                <text className="cs-link-label" x={(mid(0) + mid(2)) / 2} y={308} textAnchor="middle">alerts · forwarder_rev</text>
            </svg>
            <figcaption>
                Solid arrows carry frames and alerts; dashed lines are subscriptions. Observer taps every topic;
                statistics records the stream, blockage verdicts, decisions and the audio controller's status. In live
                mode the on-prem end is a repurposed Android phone under Termux: mediamtx restreams the camera, and a
                receiver on the phone dials out to forwarder_rev on the VM, both over WireGuard. A separate small VM
                serves the statistics while the GPU VM is stopped.
            </figcaption>
        </figure>
    );
}

/**
 * The site in metres, y towards the street: the parked car's pose at the
 * origin in a narrow corridor (|x| ≤ 1), the apron in front of it (|x| ≤ 6,
 * 1 ≤ y ≤ 5), and a one-way street (5 < y < 8) whose traffic runs to +x, so
 * the only exit is at the right. Vertices sit on the 1 m lattice. The moves
 * out of the source are the edges a turning circle allows; a vehicle on the
 * street is a known contact line plus an unknown outline, and an edge that
 * crosses it is cut. Each scenario is one slide.
 */
type Pt = [number, number];

const px = (x: number) => 280 + 20 * x;
const py = (y: number) => 212 - 20 * y;
const pt = ([x, y]: Pt) => `${px(x)},${py(y)}`;
const points = (list: Pt[]) => list.map(pt).join(" ");

const siteOutline: Pt[] = [
    [-1, -4], [-1, 1], [-6, 1], [-6, 5], [-12.5, 5], [-12.5, 8],
    [12.5, 8], [12.5, 5], [6, 5], [6, 1], [1, 1], [1, -4],
];
const lattice = (x0: number, x1: number, y0: number, y1: number): Pt[] =>
    Array.from({length: x1 - x0 + 1}, (_, i) => x0 + i).flatMap((x) =>
        Array.from({length: y1 - y0 + 1}, (_, j): Pt => [x, y0 + j]));
const siteVertices = [...lattice(-1, 1, -3, 0), ...lattice(-5, 5, 1, 5), ...lattice(-12, 11, 6, 7)];
const exitVertices: Pt[] = [[12, 6], [12, 7]];
const source: Pt = [0, 0];
const sink: Pt = [12, 9.8];
const moves: Pt[] = [[-1, 1], [0, 1], [1, 1]];
const notAMove: Pt = [-5, 1];
const moveCurve = ([x, y]: Pt) => `M${pt(source)} C${pt([0, .55])} ${pt([x, .45])} ${pt([x, y])}`;
// The moves out of the source again, magnified in the empty corner beside the corridor.
const inset = {x: 318, y: 198};
const ix = (x: number) => inset.x + 105 + 36 * x;
const iy = (y: number) => inset.y + 70 - 36 * y;

type Vehicle = {outline: Pt[]; near: [Pt, Pt]; heading: Pt[]};

/** A car of 4.6 × 1.9 m centred at (cx, cy), heading `deg` from +x; its near side faces the camera. */
function vehicle(cx: number, cy: number, deg: number): Vehicle {
    const a = deg * Math.PI / 180;
    const u: Pt = [Math.cos(a), Math.sin(a)];
    const r: Pt = [Math.sin(a), -Math.cos(a)];
    const at = (l: number, w: number): Pt => [cx + l * u[0] + w * r[0], cy + l * u[1] + w * r[1]];
    const rearNear = at(-2.3, .95), frontNear = at(2.3, .95);
    return {
        outline: [rearNear, frontNear, at(2.3, -.95), at(-2.3, -.95)],
        near: [rearNear, frontNear],
        heading: [at(1.1, .5), at(1.8, 0), at(1.1, -.5)],
    };
}

function inside([x, y]: Pt, polygon: Pt[]) {
    let hit = false;
    for (let i = 0, j = polygon.length - 1; i < polygon.length; j = i++) {
        const [xi, yi] = polygon[i], [xj, yj] = polygon[j];
        if ((yi > y) !== (yj > y) && x < (xj - xi) * (y - yi) / (yj - yi) + xi) hit = !hit;
    }
    return hit;
}

/** Grows an outline about its centre so vertices just beside a body are hidden too. */
const grown = (polygon: Pt[]): Pt[] => {
    const cx = polygon.reduce((s, p) => s + p[0], 0) / polygon.length;
    const cy = polygon.reduce((s, p) => s + p[1], 0) / polygon.length;
    return polygon.map(([x, y]) => [cx + (x - cx) * 1.15, cy + (y - cy) * 1.3]);
};

type Scenario = {
    tab: string;
    verdict: string;
    blocked: boolean;
    vehicles: Vehicle[];
    route: string;
    reachesExit: boolean;
    cut?: {from: Pt; to: Pt; ghost: string; label: string};
    span?: [number, number];
    caption: string;
};

const scenarios: Scenario[] = [
    {
        tab: "One car across the mouth",
        verdict: "Blocked",
        blocked: true,
        vehicles: [vehicle(2.2, 6.4, -10)],
        route: `M${pt(source)} C${pt([0, 2.4])} ${pt([-2.6, 2.4])} ${pt([-2.6, 4.4])}`
            + ` C${pt([-2.6, 6])} ${pt([-2.4, 6.6])} ${pt([-1.5, 6.6])}`,
        reachesExit: false,
        cut: {
            from: [-1.5, 6.6], to: [.6, 6.6],
            ghost: `M${pt([.6, 6.6])} L${pt([11.6, 6.6])}`,
            label: "edge cut by the car",
        },
        caption: "A car came from the left and pulled in across the right half of the mouth. From (0, 0) the parked "
            + "car has three moves, to (x, 1) with |x| ≤ 1; a jump to (−5, 1) is not a move any turning circle "
            + "allows. The path reaches the street left of the car, but the traffic runs right and every edge "
            + "forward crosses the car's body, so it is cut. No path reaches the sink.",
    },
    {
        tab: "Two parallel cars",
        verdict: "Not blocked",
        blocked: false,
        vehicles: [vehicle(-4.5, 6.15, 0), vehicle(3.3, 3.95, 0)],
        route: `M${pt(source)} L${pt([0, 1])} C${pt([0, 2.5])} ${pt([-.6, 2.5])} ${pt([-.6, 4])}`
            + ` C${pt([-.6, 5.8])} ${pt([.2, 6.6])} ${pt([1.6, 6.6])} L${pt([11.6, 6.6])}`,
        reachesExit: true,
        span: [-2.2, 1],
        caption: "One car parked at the curb left of the mouth, another inside the apron on the right, both parallel "
            + "to the street. Both sit inside the entrance polygon, so a pixel-overlap rule calls it blocked, and a "
            + "free-span rule sees only 3.2 m on the mouth line and has to guess whether a car can turn through "
            + "it. The graph does not guess: a path runs between them and right into the street.",
    },
];

function Swatch({children}: {children: React.ReactNode}) {
    return <svg className="cs-plan-swatch" viewBox="0 0 20 12" aria-hidden="true">{children}</svg>;
}

export function PlanFigure() {
    const [index, setIndex] = React.useState(0);
    const scenario = scenarios[index];
    const bodies = scenario.vehicles.map((v) => grown(v.outline));
    const vertices = siteVertices.filter((v) => !bodies.some((body) => inside(v, body)));

    return (
        <figure className="cs-figure cs-figure-plan">
            <div className="cs-plan-tabs" role="tablist" aria-label="Scenarios">
                {scenarios.map((s, i) => (
                    <button key={s.tab} type="button" role="tab" aria-selected={i === index}
                            className="cs-plan-tab" onClick={() => setIndex(i)}>
                        <span className="cs-plan-tab-index">{i + 1}</span> {s.tab}
                    </button>
                ))}
                <span className={`cs-plan-verdict ${scenario.blocked ? "is-blocked" : "is-clear"}`}>
                    {scenario.verdict}
                </span>
            </div>
            <svg viewBox="0 0 560 316" role="img"
                 aria-label={`Top-down plan of the site in metres, scenario ${index + 1}: ${scenario.tab}. ${scenario.verdict}. ${scenario.caption}`}>
                <defs>
                    <pattern id="cs-hatch" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
                        <line x1="0" y1="0" x2="0" y2="6" className="cs-hatch-line"/>
                    </pattern>
                    <marker id="cs-route-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                        <path d="M0,0 L10,5 L0,10 z" className="cs-route-arrowhead"/>
                    </marker>
                    <marker id="cs-flow-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="5" markerHeight="5" orient="auto">
                        <path d="M0,0 L10,5 L0,10 z" className="cs-plan-flow-head"/>
                    </marker>
                    <clipPath id="cs-plan-site">
                        <polygon points={points(siteOutline)}/>
                    </clipPath>
                </defs>

                <polygon className="cs-plan-street" points={points(siteOutline)}/>
                <g clipPath="url(#cs-plan-site)">
                    {Array.from({length: 25}, (_, i) => i - 12).map((x) => (
                        <line className="cs-plan-grid" key={`gx${x}`} x1={px(x)} y1={py(8)} x2={px(x)} y2={py(-4)}/>
                    ))}
                    {Array.from({length: 12}, (_, i) => i - 3).map((y) => (
                        <line className="cs-plan-grid" key={`gy${y}`} x1={px(-12.5)} y1={py(y)} x2={px(12.5)} y2={py(y)}/>
                    ))}
                </g>
                <rect className="cs-plan-exit" x={px(11.5)} y={py(8)} width={20} height={60}/>
                <polygon className="cs-plan-boundary" points={points(siteOutline)}/>
                <path className="cs-plan-flow" d={`M${pt([-12.2, 5.5])} H${px(-9.8)}`} markerEnd="url(#cs-flow-arrow)"/>

                <path className="cs-plan-sink-edge" d={`M${pt(exitVertices[0])} V${py(sink[1]) + 6}`}/>
                {vertices.map((v) => <circle className="cs-plan-vertex" key={pt(v)} cx={px(v[0])} cy={py(v[1])} r={1.8}/>)}
                {exitVertices.map((v) => (
                    <circle className="cs-plan-vertex-exit" key={pt(v)} cx={px(v[0])} cy={py(v[1])} r={2.8}/>
                ))}
                <circle className="cs-plan-terminal" cx={px(sink[0])} cy={py(sink[1])} r={6}/>
                <text className="cs-plan-note" x={px(sink[0]) - 10} y={py(sink[1]) + 4} textAnchor="end">sink</text>

                {scenario.vehicles.map((v) => (
                    <g key={pt(v.outline[0])}>
                        <polygon className="cs-plan-unknown" points={points(v.outline)}/>
                        <line className="cs-plan-known-line" x1={px(v.near[0][0])} y1={py(v.near[0][1])}
                              x2={px(v.near[1][0])} y2={py(v.near[1][1])}/>
                        <polyline className="cs-plan-heading" points={points(v.heading)}/>
                    </g>
                ))}

                <path className="cs-plan-sweep" d={scenario.route}/>
                <path className="cs-plan-route" d={scenario.route}
                      markerEnd={scenario.reachesExit ? "url(#cs-route-arrow)" : undefined}/>
                {scenario.cut && (
                    <g>
                        <path className="cs-plan-ghost" d={scenario.cut.ghost}/>
                        <line className="cs-plan-cut" x1={px(scenario.cut.from[0])} y1={py(scenario.cut.from[1])}
                              x2={px(scenario.cut.to[0])} y2={py(scenario.cut.to[1])}/>
                        <path className="cs-plan-cross"
                              d={`M${px(-.5) - 5},${py(6.6) - 5} l10,10 m0,-10 l-10,10`}/>
                        <text className="cs-plan-note cs-plan-note-alert" x={px(-.5)} y={py(8) - 5}
                              textAnchor="middle">{scenario.cut.label}</text>
                    </g>
                )}
                {scenario.span && (
                    <g>
                        <path className="cs-plan-span"
                              d={`M${pt([scenario.span[0], 4.75])} V${py(5.15)} M${pt([scenario.span[0], 4.95])}`
                                  + ` H${px(scenario.span[1])} M${pt([scenario.span[1], 4.75])} V${py(5.15)}`}/>
                        <text className="cs-plan-note" x={px(scenario.span[0]) - 4} y={py(4.4)}
                              textAnchor="end">free span 3.2 m</text>
                    </g>
                )}

                <rect className="cs-plan-ego" x={px(-.9)} y={py(1)} width={36} height={84} rx={5}/>
                {moves.map((m) => <path className="cs-plan-move" key={pt(m)} d={moveCurve(m)}/>)}
                <line className="cs-plan-cut" x1={px(0)} y1={py(0)} x2={px(notAMove[0])} y2={py(notAMove[1])}/>
                <path className="cs-plan-cross" d={`M${px(-2.5) - 4},${py(.5) - 4} l8,8 m0,-8 l-8,8`}/>
                {moves.map((m) => <circle className="cs-plan-vertex-move" key={pt(m)} cx={px(m[0])} cy={py(m[1])} r={2.6}/>)}
                <circle className="cs-plan-terminal" cx={px(0)} cy={py(0)} r={4.5}/>

                <text className="cs-plan-note cs-plan-note-alert" x={px(-1.6)} y={py(-.6)} textAnchor="end">
                    (−5, 1): not a physical move
                </text>
                <text className="cs-plan-note" x={px(-1.6)} y={py(-1.6)} textAnchor="end">source (0, 0)</text>
                <text className="cs-plan-label" x={px(-1.6)} y={py(-2.8)} textAnchor="end">
                    corridor <tspan className="cs-plan-math">|x| ≤ 1</tspan>
                </text>

                <g aria-hidden="true">
                    <rect className="cs-plan-inset" x={inset.x} y={inset.y} width={210} height={94} rx={4}/>
                    <text className="cs-plan-note" x={inset.x + 8} y={inset.y + 14}>
                        moves from (0, 0): (x, 1), |x| ≤ 1
                    </text>
                    <path className="cs-plan-boundary"
                          d={`M${ix(-2.6)},${iy(1)} H${ix(-1)} V${iy(-.6)} M${ix(2.6)},${iy(1)} H${ix(1)} V${iy(-.6)}`}/>
                    {[-2, 2].map((x) => (
                        <g key={x}>
                            <line className="cs-plan-cut" x1={ix(0)} y1={iy(0)} x2={ix(x)} y2={iy(1)}/>
                            <path className="cs-plan-cross" d={`M${ix(x / 2) - 4},${iy(.5) - 4} l8,8 m0,-8 l-8,8`}/>
                            <circle className="cs-plan-vertex" cx={ix(x)} cy={iy(1)} r={2.4}/>
                        </g>
                    ))}
                    {moves.map((m) => (
                        <g key={pt(m)}>
                            <path className="cs-plan-move"
                                  d={`M${ix(0)},${iy(0)} C${ix(0)},${iy(.55)} ${ix(m[0])},${iy(.45)} ${ix(m[0])},${iy(1)}`}/>
                            <circle className="cs-plan-vertex-move" cx={ix(m[0])} cy={iy(1)} r={3.2}/>
                        </g>
                    ))}
                    <circle className="cs-plan-terminal" cx={ix(0)} cy={iy(0)} r={5}/>
                    <text className="cs-plan-axis" x={ix(0)} y={iy(0) + 18} textAnchor="middle">(0, 0)</text>
                </g>
                <text className="cs-plan-label" x={px(6.4)} y={py(3) + 4}>
                    apron <tspan className="cs-plan-math">1 ≤ y ≤ 5</tspan>
                </text>
                <text className="cs-plan-label" x={px(-12.3)} y={py(8.3)}>
                    one-way street <tspan className="cs-plan-math">5 &lt; y &lt; 8</tspan>
                </text>
                <text className="cs-plan-label" x={px(-12.5)} y={py(4.3)}>
                    traffic in <tspan className="cs-plan-math">x → −∞</tspan>
                </text>
                <text className="cs-plan-label" x={px(12.5)} y={py(4.3)} textAnchor="end">
                    exit <tspan className="cs-plan-math">x → +∞</tspan>
                </text>
                <text className="cs-plan-axis" x={px(12.5) + 4} y={py(8) + 3}>y=8</text>
                <text className="cs-plan-axis" x={px(12.5) + 4} y={py(5) + 3}>y=5</text>
                <text className="cs-plan-axis" x={px(-1)} y={py(-4) + 13} textAnchor="middle">−1</text>
                <text className="cs-plan-axis" x={px(1)} y={py(-4) + 13} textAnchor="middle">1</text>
            </svg>
            <ul className="cs-plan-legend">
                <li><Swatch><circle className="cs-plan-terminal" cx={10} cy={6} r={4}/></Swatch>source, sink</li>
                <li><Swatch><circle className="cs-plan-vertex" cx={10} cy={6} r={2}/></Swatch>vertex: position × heading</li>
                <li><Swatch><path className="cs-plan-move" d="M2,10 C8,10 12,2 18,2"/></Swatch>available move</li>
                <li><Swatch><line className="cs-plan-cut" x1={2} y1={6} x2={18} y2={6}/></Swatch>no edge</li>
                <li><Swatch><circle className="cs-plan-vertex-exit" cx={10} cy={6} r={2.8}/></Swatch>exit vertex</li>
                <li><Swatch><line className="cs-plan-known-line" x1={2} y1={6} x2={18} y2={6}/></Swatch>known: contact line</li>
                <li><Swatch><rect className="cs-plan-unknown" x={2} y={1} width={16} height={10}/></Swatch>unknown: projected outline</li>
                <li><Swatch><path className="cs-plan-route" d="M2,6 H18"/></Swatch>path found</li>
            </ul>
            <figcaption aria-live="polite">{scenario.caption}</figcaption>
        </figure>
    );
}
