import * as React from "react";
import type {FC} from "react";
import type {HeadFC} from "gatsby";
import {ArchitectureDiagram, BarList, ColumnChart, PlanFigure} from "../components/figures";
import study from "../../data/entrance-monitor.json";

const SectionHeading: FC<{title: string}> = ({title}) => (
    <div className="section-heading">
        <h2>{title}</h2>
    </div>
);

const counts = (items: readonly {label: string; count: number}[]) =>
    items.map((item) => ({label: item.label, value: item.count}));

const EntranceMonitorPage: FC = () => {
    const {results} = study;

    return (
        <main className="cs-document">
            <article className="cs-sheet">
                <header className="cs-hero">
                    <span className="micro-label">Case study</span>
                    <h1>{study.title}</h1>
                    <p className="cs-tagline">{study.tagline}</p>
                    <p className="cs-lead">{study.summary}</p>
                    {study.history.map((paragraph) => (
                        <p className="cs-lead" key={paragraph}>{paragraph}</p>
                    ))}
                    <dl className="cs-facts">
                        {study.facts.map((fact) => (
                            <div key={fact.label}>
                                <dt>{fact.label}</dt>
                                <dd>{fact.value}</dd>
                            </div>
                        ))}
                    </dl>
                </header>

                <section className="cs-kpis" aria-label="Production figures">
                    {study.kpis.map((kpi) => (
                        <div className="cs-kpi" key={kpi.label}>
                            <strong>{kpi.value}</strong>
                            <span>{kpi.label}</span>
                            <small>{kpi.note}</small>
                        </div>
                    ))}
                </section>

                <section className="cs-section">
                    <SectionHeading title="The problem"/>
                    {study.problem.paragraphs.map((paragraph) => (
                        <p className="cs-text" key={paragraph}>{paragraph}</p>
                    ))}
                    <ul className="cs-constraints">
                        {study.problem.constraints.map((constraint) => (
                            <li key={constraint}>{constraint}</li>
                        ))}
                    </ul>
                </section>

                <section className="cs-section">
                    <SectionHeading title="Architecture"/>
                    <p className="cs-text">{study.architecture.intro}</p>
                    <ArchitectureDiagram/>
                    <ul className="cs-notes">
                        {study.architecture.notes.map((note) => (
                            <li key={note}>{note}</li>
                        ))}
                    </ul>
                </section>

                <section className="cs-section">
                    <SectionHeading title="Design decisions"/>
                    <div className="cs-dives">
                        {study.deep_dives.map((dive, index) => (
                            <article className="cs-dive" key={dive.title}>
                                <h3>{dive.title}</h3>
                                <p className="cs-dive-decision"><b>Decision.</b> {dive.decision}</p>
                                <p className="cs-dive-why"><b>Why.</b> {dive.why}</p>
                                {index === 1 ? <PlanFigure/> : null}
                                <ul className="cs-dive-points">
                                    {dive.points.map((point) => (
                                        <li key={point}>{point}</li>
                                    ))}
                                </ul>
                                {dive.tradeoff ? (
                                    <p className="cs-dive-tradeoff"><b>Trade-off.</b> {dive.tradeoff}</p>
                                ) : null}
                            </article>
                        ))}
                    </div>
                </section>

                <section className="cs-section">
                    <SectionHeading title="How the design changed"/>
                    <p className="cs-text">
                        Most of the work was replacing a reasonable first answer with a better one once it could be
                        measured. Each row is a decision that was made, used, and then reversed.
                    </p>
                    <ol className="cs-evolution">
                        {study.evolution.map((step) => (
                            <li key={step.after}>
                                <div className="cs-evolution-change">
                                    <span className="cs-before">{step.before}</span>
                                    <span className="cs-arrow" aria-hidden="true">→</span>
                                    <span className="cs-after">{step.after}</span>
                                </div>
                                <p>{step.why}</p>
                            </li>
                        ))}
                    </ol>
                </section>

                <section className="cs-section">
                    <SectionHeading title="Measured in production"/>
                    <p className="cs-text">{results.intro}</p>
                    <div className="cs-stats">
                        {results.stats.map((stat) => (
                            <div key={stat.label}>
                                <strong>{stat.value}</strong>
                                <span>{stat.label}</span>
                            </div>
                        ))}
                    </div>
                    <div className="cs-chart-grid">
                        <ColumnChart bars={counts(results.durations)} unit="episodes" width={380} height={180}
                                     caption="Blockage episodes by duration. Stops under 30 s are not counted as blocking."/>
                        <ColumnChart bars={counts(results.hours)} unit="episodes" width={380} height={180}
                                     caption="Blockages by the hour they began (local time); the evening peak is at 18:00."/>
                    </div>
                    <ColumnChart bars={counts(results.days)} unit="episodes" height={160}
                                 caption="Blockage episodes per day, over eight days of footage."/>
                </section>

                <section className="cs-section">
                    <SectionHeading title="Throughput"/>
                    <BarList bars={results.runs.map((run) => ({
                        label: run.label,
                        value: run.speedup,
                        detail: `${run.footage} in ${run.wall}`,
                    }))} unit="×" caption={results.runs_note}/>
                </section>

                <section className="cs-section">
                    <SectionHeading title="Things that went wrong"/>
                    <div className="cs-stories">
                        {study.stories.map((story) => (
                            <article key={story.title}>
                                <h3>{story.title}</h3>
                                <p>{story.body}</p>
                                {story.tradeoff ? (
                                    <p className="cs-story-tradeoff"><b>Trade-off.</b> {story.tradeoff}</p>
                                ) : null}
                            </article>
                        ))}
                    </div>
                </section>

                <section className="cs-section">
                    <SectionHeading title="Roadmap"/>
                    <div className="cs-dives">
                        {study.roadmap.map((item) => (
                            <article className="cs-dive" key={item.title}>
                                <h3>{item.title}</h3>
                                <p>{item.body}</p>
                                {item.points && item.points.length > 0 ? (
                                    <ul className="cs-dive-points">
                                        {item.points.map((point) => (
                                            <li key={point}>{point}</li>
                                        ))}
                                    </ul>
                                ) : null}
                            </article>
                        ))}
                    </div>
                </section>
            </article>
        </main>
    );
};

export default EntranceMonitorPage;

// Google Analytics measurement ID, injected at build time (the GOOGLE_ANALYTICS_ID
// repository variable). When it is unset, no tracking script is emitted.
const analyticsId = process.env.GATSBY_GOOGLE_ANALYTICS_ID;

export const Head: HeadFC = () => (
    <>
        <title>Entrance Monitor | Jamal Abo Mokh</title>
        <meta
            name="description"
            content="Case study: a production CCTV system that decides when a vehicle blocks a private entrance. Started in 2022 and rebuilt in 2026: shared-memory IPC, reachability on a graph, sampled analysis and a cost-aware GCP deployment."
        />
        {analyticsId && (
            <>
                <script async src={`https://www.googletagmanager.com/gtag/js?id=${analyticsId}`}/>
                <script
                    dangerouslySetInnerHTML={{
                        __html: `window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${analyticsId}');`,
                    }}
                />
            </>
        )}
    </>
);
