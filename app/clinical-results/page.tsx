import type { Metadata } from "next";
import { ProductName } from "../components/ProductName";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "인체적용시험 결과 | QT easycare · AINFBIO",
  description: "민감성 피부 여성 24명을 대상으로 진행한 QT easycare 인체적용시험의 피부 붉은기, 피부탄력, 탄성복원력 및 항산화 관련 지표 결과.",
  alternates: { canonical: "https://www.ainfbio.co.kr/clinical-results" },
  openGraph: {
    title: "QT easycare 인체적용시험 결과 | AINFBIO",
    description: "피부의 변화, 수치로 확인하다. 전문 시험기관에서 평가한 QT easycare의 인체적용시험 결과.",
    url: "https://www.ainfbio.co.kr/clinical-results",
  },
};

const evaluations = [
  {
    title: "피부탄력 개선", method: "Cutometer · R2", rate: "+16.023%", direction: "증가율",
    before: 0.546, after: 0.631, description: "피부탄력을 나타내는 지표 R2의 증가가 확인되었습니다.", unit: "A.U.",
  },
  {
    title: "피부 탄성복원력 개선", method: "Cutometer · R8", rate: "+25.574%", direction: "증가율",
    before: 0.155, after: 0.194, description: "피부 탄성복원력 관련 지표 R8의 증가가 확인되었습니다.", unit: "A.U.",
  },
  {
    title: "피부 항산화 지표 개선", method: "카보닐화 단백질 · CP", rate: "−66.394%", direction: "감소율",
    before: 0.101, after: 0.027, description: "단백질 산화 관련 측정 지표인 CP가 감소했습니다.", unit: "보고서 측정값",
  },
];

const skinMeasures = [
  ["R2", "0.546", "0.631", "+16.023%"],
  ["R5", "0.496", "0.561", "+13.621%"],
  ["R7", "0.344", "0.410", "+19.283%"],
  ["R8", "0.155", "0.194", "+25.574%"],
];

const study = [
  ["시험기관", "㈜엘리드"],
  ["시험 기간", "2026.06.17 – 2026.07.15"],
  ["시험 대상", "민감성 피부 여성 24명 (32~63세)"],
  ["사용 방법", "4주간 1일 2회, 아침·저녁"],
  ["시험 부위", "볼: 탄력·항산화 / 전완부: 피부 붉은기"],
  ["측정 시점", "탄력·항산화: 사용 전 및 4주 후 / 붉은기: 물리적 자극 전·직후 및 제품 적용 직후"],
  ["연구번호", "EL-260526338"],
];

type BarProps = { label: string; value: number; max: number; accent?: boolean };

function Bar({ label, value, max, accent = false }: BarProps) {
  return (
    <div className={styles.barRow}>
      <div className={styles.barLabel}><span>{label}</span><strong>{value.toFixed(3)}</strong></div>
      <div className={styles.barTrack} aria-hidden="true"><div className={accent ? styles.barAccent : styles.barMuted} style={{ width: `${value / max * 100}%` }} /></div>
    </div>
  );
}

export default function ClinicalResults() {
  return (
    <main className={styles.page}>
      <section className={styles.hero}>
        <div className={`wrap ${styles.heroGrid}`}>
          <div className={styles.heroCopy}>
            <p className="eyebrow">QT easycare · Clinical Results</p>
            <h1>피부의 변화,<br />수치로 확인하다.</h1>
            <p className={styles.lead}>민감성 피부를 대상으로 진행한 큐티 이지케어 인체적용시험. 피부탄력과 탄성복원력, 항산화 지표 및 외부 자극에 의한 피부 붉은기 변화를 확인했습니다.</p>
            <dl className={styles.stats}>
              <div><dt>시험 대상</dt><dd>24명</dd><span>민감성 피부 여성</span></div>
              <div><dt>시험 기간</dt><dd>4주</dd><span>탄력 · 항산화 평가</span></div>
              <div><dt>시험기관</dt><dd>㈜엘리드</dd><span>인체적용시험 기관</span></div>
            </dl>
          </div>

          <article className={styles.rednessCard} aria-labelledby="redness-title">
            <p className={styles.kicker}>제품 적용 직후</p>
            <h2 id="redness-title">물리적 자극에 의한<br />피부 붉은기</h2>
            <p className={styles.heroNumber}>−7.580%</p>
            <p className={styles.qualifier}>제품 적용 부위의 손상 직후 대비 개인별 감소율 평균</p>
            <div className={styles.comparison}>
              <div className={styles.comparisonGroup}>
                <h3>제품 적용 부위</h3>
                <Bar label="손상 직후" value={25.580} max={30} />
                <Bar label="적용 직후" value={23.644} max={30} accent />
              </div>
              <div className={styles.comparisonGroup}>
                <h3>제품 미적용 부위</h3>
                <Bar label="손상 직후" value={25.585} max={30} />
                <Bar label="동일 시점" value={25.807} max={30} accent />
              </div>
              <div className={styles.axis} aria-hidden="true"><span>0</span><span>15</span><span>30</span></div>
            </div>
            <p className={styles.fine}>전완부 · Antera 3D® CS Average level · 평균 측정값<br />적용 부위 전후 및 적용 직후의 적용·미적용 부위 비교: p&lt;0.001</p>
          </article>
        </div>
      </section>

      <section className={`wrap ${styles.section}`} aria-labelledby="four-week-title">
        <div className={styles.sectionHead}>
          <div><p className="eyebrow">4-Week Results</p><h2 id="four-week-title">4주 사용 후 확인한 피부 변화</h2></div>
          <p>볼 부위에서 측정한 사용 전·4주 후 평균값입니다. 제시 지표의 전후 차이는 통계적으로 유의했습니다.</p>
        </div>
        <div className={styles.resultsGrid}>
          {evaluations.map((item) => (
            <article key={item.method} className={styles.resultCard}>
              <h3>{item.title}</h3>
              <p className={styles.method}>{item.method}</p>
              <p className={styles.resultNumber}>{item.rate}</p>
              <p className={styles.qualifier}>개인별 {item.direction} 평균 · 4주 후</p>
              <div className={styles.resultBars}>
                <Bar label="사용 전" value={item.before} max={Math.max(item.before, item.after) * 1.15} />
                <Bar label="4주 후" value={item.after} max={Math.max(item.before, item.after) * 1.15} accent />
              </div>
              <p className={styles.description}>{item.description}</p>
              <p className={styles.fine}>볼 부위 · 평균 측정값 ({item.unit}) · p&lt;0.001</p>
            </article>
          ))}
        </div>

        <details className={styles.detailTable}>
          <summary>피부탄력 관련 세부 측정 지표 보기</summary>
          <div className={styles.tableWrap}>
            <table>
              <thead><tr><th scope="col">지표</th><th scope="col">사용 전</th><th scope="col">4주 후</th><th scope="col">증가율 평균</th></tr></thead>
              <tbody>{skinMeasures.map(([index, before, after, rate]) => <tr key={index}><th scope="row">{index}</th><td>{before}</td><td>{after}</td><td>{rate}</td></tr>)}</tbody>
            </table>
            <p className={styles.fine}>평균 측정값(A.U.). 모든 지표 p&lt;0.001.</p>
          </div>
        </details>
        <p className={styles.fine}>증가·감소율은 개인별 변화율의 평균으로, 집단 평균값만으로 계산한 변화율과 다를 수 있습니다. 각 그래프는 해당 지표의 수치 비교를 위해 0부터 표시했습니다.</p>
      </section>

      <section className={styles.studySection} aria-labelledby="study-title">
        <div className={`wrap ${styles.studyGrid}`}>
          <div>
            <p className="eyebrow">Study Design</p>
            <h2 id="study-title">민감성 피부를 대상으로<br />진행한 인체적용시험</h2>
            <p className={styles.lead}>전문 인체적용시험 기관에서 큐티 이지케어 사용 전후를 평가했습니다. 피부 붉은기는 제품 미적용 부위와도 비교하였습니다.</p>
            <aside className={styles.safety}>
              <h3>민감성 피부 사용 적합성 평가</h3>
              <p>시험 기간 중 사용 중단이 요구되는 증상이나 특별한 이상반응이 관찰되지 않았습니다. 본 결과는 시험 대상 및 평가 기간에 한하며, 모든 사용자에게 자극이 없음을 의미하지 않습니다.</p>
            </aside>
          </div>
          <dl className={styles.studyFacts}>
            {study.map(([term, value]) => <div key={term}><dt>{term}</dt><dd>{value}</dd></div>)}
          </dl>
        </div>
        <div className={`wrap ${styles.source}`}>
          자료: ㈜엘리드 인체적용시험 보고서(2026.08.10), 요약 및 표 5·8·12·13. 통계적 유의성이 모든 개인의 동일한 개선을 보장하지 않으며, 사용 결과는 개인에 따라 다를 수 있습니다. 그래프는 보고서 평균 측정값으로 재구성하였습니다.
        </div>
      </section>

      <section className={`wrap ${styles.cta}`}>
        <div><h2><ProductName /></h2><p>제품 정보와 사용 방법을 확인해 보세요.</p></div>
        <div className={styles.ctaButtons}><a href="/product" className="button button-primary">제품 상세정보</a><a href="/#contact" className="button button-outline">제품·OEM 문의</a></div>
      </section>
    </main>
  );
}
