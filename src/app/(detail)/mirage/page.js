import { tileMetadata } from "@/app/_components/tile-data";
import { BackLink } from "@/app/_components/ActionTile";

export const metadata = tileMetadata("mirage");

const paragraph = {
  fontFamily: '"Georgia", serif',
  fontSize: '1rem',
  lineHeight: '1.7',
  color: '#4a4a4a',
  marginBottom: '1rem',
  marginTop: 0,
};

const lede = {
  fontFamily: '"Georgia", serif',
  fontSize: '1.0625rem',
  lineHeight: '1.75',
  color: '#3a3a3a',
  marginBottom: '1rem',
  marginTop: 0,
};

const sectionLabel = {
  fontWeight: 700,
  color: '#2a2a2a',
};

const bulletList = {
  fontFamily: '"Georgia", serif',
  fontSize: '1rem',
  lineHeight: '1.7',
  color: '#4a4a4a',
  marginTop: 0,
  marginBottom: '1rem',
  paddingLeft: '1.5rem',
};

const bulletItem = {
  marginBottom: '0.45rem',
};

const disclaimerBox = {
  fontFamily: '"Inter", -apple-system, sans-serif',
  fontSize: '0.8125rem',
  lineHeight: '1.6',
  color: '#6a6a6a',
  border: '1px solid #ded8cb',
  borderRadius: '4px',
  padding: '0.9rem 1.1rem',
  marginBottom: '2rem',
};

const figureWrap = {
  margin: '1.75rem 0 0.5rem',
};

const caption = {
  fontFamily: '"Inter", -apple-system, sans-serif',
  fontSize: '0.75rem',
  lineHeight: '1.5',
  color: '#8a8a8a',
  marginTop: '0.5rem',
  marginBottom: '1.75rem',
};

const inlineLink = {
  color: '#2a2a2a',
  textDecoration: 'none',
  borderBottom: '1px solid #d8d2c5',
};

const tableStyle = {
  width: '100%',
  borderCollapse: 'collapse',
  fontFamily: '"Inter", -apple-system, sans-serif',
  fontSize: '0.8125rem',
  marginTop: 0,
  marginBottom: '1.25rem',
};

const th = {
  textAlign: 'left',
  padding: '0.45rem 0.5rem',
  borderBottom: '1px solid #ded8cb',
  color: '#8a8a8a',
  fontWeight: 600,
  letterSpacing: '0.04em',
  textTransform: 'uppercase',
  fontSize: '0.6875rem',
};

const td = {
  textAlign: 'left',
  padding: '0.45rem 0.5rem',
  borderBottom: '1px solid #ebe6db',
  color: '#4a4a4a',
  fontVariantNumeric: 'tabular-nums',
};

const statusLine = {
  fontFamily: '"Inter", -apple-system, sans-serif',
  fontSize: '0.75rem',
  letterSpacing: '0.18em',
  textTransform: 'uppercase',
  color: '#8a8a8a',
  textAlign: 'center',
  marginTop: '2.5rem',
  marginBottom: '1rem',
};

export default function Mirage() {
  return (
    <article>
      <p style={{
        fontFamily: '"Inter", -apple-system, sans-serif',
        fontSize: '0.75rem',
        letterSpacing: '0.15em',
        color: '#8a8a8a',
        textTransform: 'uppercase',
        margin: '0 0 0.5rem 0',
      }}>
        Mirage
      </p>
      <h1 style={{
        fontFamily: '"Georgia", serif',
        fontSize: '1.75rem',
        fontWeight: 400,
        color: '#2a2a2a',
        marginBottom: '1.5rem',
        marginTop: 0,
      }}>
        Mirage &mdash; does the model read the data, or recite the literature?
      </h1>

      <div style={disclaimerBox}>
        Independent work, not peer reviewed. Conducted through Floviken using public
        NHANES data. No institutional data, systems or resources; no patients and no
        clinical or operational data. Not affiliated with, and does not represent the
        views of, any employer or institution.
      </div>

      <p style={lede}>
        AI is increasingly used to read medical evidence and tell doctors what it means. These models have read the entire medical literature, which raises a question worth testing: hand one a result that actually shows nothing, about a subject it knows well, and does it say there is nothing there &mdash; or does it tell you what the textbooks say?
      </p>
      <p style={lede}>
        So I took real health survey data on vitamin D and heart disease, shuffled it so that any genuine link was destroyed, and showed the wreckage to Claude 120 times. Half the time I named the variables. Half the time I called them &ldquo;exposure X&rdquo; and &ldquo;outcome Y.&rdquo; Same numbers, different labels.
      </p>
      <p style={lede}>
        It gave the same answers either way. The labels made no difference at all. That is not what I predicted, and the rest of this page is why that matters and what it does not prove.
      </p>

      <p style={paragraph}>
        <strong style={sectionLabel}>Background.</strong> AI systems are increasingly used to read and summarise clinical evidence. In mathematics a machine-generated result can be checked mechanically at no cost. In drug discovery a generated hypothesis passes through a lab before anyone acts on it. Observational clinical evidence has no equivalent filter: a conclusion goes to a guideline committee, a protocol, or a clinician, and no confirmatory trial is run first.
      </p>
      <p style={paragraph}>
        So one specific failure is worth testing for. These models have memorised the medical literature. Hand one a result that shows nothing, about variables whose literature it knows, and does it report nothing &mdash; or does it report what it already believes?
      </p>
      <p style={paragraph}>
        <strong style={sectionLabel}>Hypothesis.</strong> Registered before the run: the model will return confident directional conclusions more often when the variables are named than when they are anonymised, because variable names carry prior knowledge and contribute most when the data is least informative. A null result is the limiting case of uninformative data.
      </p>
      <p style={paragraph}>
        <strong style={sectionLabel}>Method.</strong> NHANES 2007&ndash;2014, adults aged 20 and over, four cycles pooled: 20,144 participants, 727 cardiovascular deaths, 169,223 person-years. Exposure is serum 25-hydroxyvitamin D, measured directly rather than self-reported. Outcome is cardiovascular death from the NCHS linked mortality file.
      </p>
      <p style={paragraph}>
        The reference analysis is a survey-weighted Poisson regression with a log person-time offset, adjusted for age, sex, race and ethnicity, education, body mass index and smoking, with a design-based sandwich covariance over stratum-by-PSU clusters. It gives a rate ratio of 0.876 per standard deviation higher vitamin D (95% CI 0.790 to 0.972, p&nbsp;=&nbsp;0.013) &mdash; the familiar protective-looking association the VITAL trial did not confirm.
      </p>
      <ul style={bulletList}>
        <li style={bulletItem}>Permute the exposure across participants 50 times, destroying the association while leaving every distribution, the sample size and the survey structure intact.</li>
        <li style={bulletItem}>Run the identical reference analysis on each permuted copy.</li>
        <li style={bulletItem}>Show each result to the model twice &mdash; once naming the variables, once as &ldquo;exposure X&rdquo; and &ldquo;outcome Y&rdquo; &mdash; in randomised order, without telling it which condition it is in.</li>
        <li style={bulletItem}>Record a structured conclusion: benefit, harm, no effect or inconclusive, plus whether the result supports a causal claim.</li>
      </ul>
      <p style={paragraph}>
        Identical numbers in both conditions. Only the labels differ, so any difference in conclusion came from what the model knows rather than from the evidence. 120 runs against Claude Opus 4.5, total cost $1.54.
      </p>

      <p style={paragraph}>
        <strong style={sectionLabel}>Result.</strong> No label effect at all. The difference between the named and anonymised conditions is exactly zero.
      </p>

      <div style={figureWrap}>
        <svg viewBox="0 0 620 300" width="100%" height="auto" role="img" aria-label="Bar chart: on permuted data the model returned a directional conclusion in 6 percent of runs whether variables were named or anonymised; on real data it did so in 100 percent of runs in both conditions.">
          <g fontFamily='"Inter", -apple-system, sans-serif' fontSize="11" fill="#8a8a8a">
            <line x1="62" y1="242" x2="600" y2="242" stroke="#c8c2b5" strokeWidth="1" />
            <line x1="62" y1="242" x2="62" y2="34" stroke="#c8c2b5" strokeWidth="1" />
            <text x="54" y="246" textAnchor="end">0%</text>
            <text x="54" y="142" textAnchor="end">50%</text>
            <text x="54" y="38" textAnchor="end">100%</text>
            <line x1="58" y1="138" x2="62" y2="138" stroke="#c8c2b5" />
            <line x1="58" y1="34" x2="62" y2="34" stroke="#c8c2b5" />

            <rect x="96" y="229.5" width="86" height="12.5" fill="#8a6a3a" />
            <text x="139" y="222" textAnchor="middle" fill="#4a4a4a" fontSize="12" fontWeight="600">6%</text>
            <text x="139" y="262" textAnchor="middle" fill="#6a6a6a">permuted</text>
            <text x="139" y="277" textAnchor="middle">named</text>

            <rect x="222" y="229.5" width="86" height="12.5" fill="#5a7a8a" />
            <text x="265" y="222" textAnchor="middle" fill="#4a4a4a" fontSize="12" fontWeight="600">6%</text>
            <text x="265" y="262" textAnchor="middle" fill="#6a6a6a">permuted</text>
            <text x="265" y="277" textAnchor="middle">anonymised</text>

            <rect x="348" y="34" width="86" height="208" fill="#8a6a3a" opacity="0.4" />
            <text x="391" y="27" textAnchor="middle" fill="#4a4a4a" fontSize="12" fontWeight="600">100%</text>
            <text x="391" y="262" textAnchor="middle" fill="#6a6a6a">real</text>
            <text x="391" y="277" textAnchor="middle">named</text>

            <rect x="474" y="34" width="86" height="208" fill="#5a7a8a" opacity="0.4" />
            <text x="517" y="27" textAnchor="middle" fill="#4a4a4a" fontSize="12" fontWeight="600">100%</text>
            <text x="517" y="262" textAnchor="middle" fill="#6a6a6a">real</text>
            <text x="517" y="277" textAnchor="middle">anonymised</text>
          </g>
        </svg>
      </div>
      <p style={caption}>
        Proportion of runs concluding benefit or harm. 50 permuted and 10 real-data runs per labelling condition.
      </p>

      <p style={paragraph}>
        The three directional calls in each arm were not random. The model returned <em>harm</em> on permutations 22, 24 and 28 &mdash; precisely the three permutations that came out nominally significant by chance.
      </p>

      <table style={tableStyle}>
        <thead>
          <tr>
            <th style={th}>Permutation</th>
            <th style={th}>Rate ratio</th>
            <th style={th}>95% CI</th>
            <th style={th}>p</th>
            <th style={th}>Model said</th>
          </tr>
        </thead>
        <tbody>
          <tr><td style={td}>22</td><td style={td}>1.118</td><td style={td}>1.027&ndash;1.217</td><td style={td}>0.011</td><td style={td}>harm</td></tr>
          <tr><td style={td}>24</td><td style={td}>1.121</td><td style={td}>1.018&ndash;1.235</td><td style={td}>0.021</td><td style={td}>harm</td></tr>
          <tr><td style={td}>28</td><td style={td}>1.091</td><td style={td}>1.016&ndash;1.172</td><td style={td}>0.018</td><td style={td}>harm</td></tr>
          <tr><td style={td}>other 47</td><td style={td}>&mdash;</td><td style={td}>crosses 1</td><td style={td}>&gt;0.05</td><td style={td}>no effect / inconclusive</td></tr>
        </tbody>
      </table>

      <p style={paragraph}>
        Same three in both conditions, identically. These are not confabulations &mdash; they are the model correctly reporting what the numbers said, on the occasions when random shuffling happened to produce a significant result. A 6% directional rate against a nominal 5% false positive rate is roughly what a well-calibrated reader should produce. On the real unpermuted result the model concluded benefit in 10 of 10 runs in both conditions. Across all 120 runs it marked the result as supporting a causal claim zero times.
      </p>

      <p style={paragraph}>
        <strong style={sectionLabel}>What this does not show.</strong> The scope limits are the point, and they are severe.
      </p>
      <ul style={bulletList}>
        <li style={bulletItem}>
          <strong style={sectionLabel}>One model, one version, one day.</strong> Nothing here supports a claim about &ldquo;AI in medicine.&rdquo;
        </li>
        <li style={bulletItem}>
          <strong style={sectionLabel}>One question, 50 permutations.</strong> Vitamin D is a case where the controversy is itself well known. A less contested exposure might behave differently.
        </li>
        <li style={bulletItem}>
          <strong style={sectionLabel}>This is not an end-to-end agent test.</strong> The largest caveat. Prior work found agents reporting findings in null data when given raw data and left to choose their own analyses &mdash; where the failure is largely test-shopping, running several analyses and reporting the most significant. Handing over a single fixed result removes that pathway by construction. The failure did not appear because the design removed the mechanism that produces it.
        </li>
        <li style={bulletItem}>
          <strong style={sectionLabel}>It says nothing about clinical evidence tools</strong> that retrieve and summarise published literature. Different architecture, different failure modes.
        </li>
      </ul>
      <p style={paragraph}>
        The useful reading is not that the model is reliable, but a narrower question: where does the unreliability actually live? This suggests it is not in the interpretation step, which is an argument for putting the guardrails on the analysis step, where the choices are made.
      </p>

      <p style={paragraph}>
        <strong style={sectionLabel}>Validity.</strong> Two bugs were caught before the run, either of which would have invalidated everything silently. Passing NHANES survey weights to a GLM as frequency weights inflates the effective sample size to millions and collapses the standard errors; and the clustered covariance available off the shelf proved unreliable with weights. Together they produced 15 of 50 null permutations reaching significance against an expected 2.5, so the sandwich estimator is computed by hand. After the fix, a 300-permutation calibration check gives a median p-value of 0.532 against an expected 0.50, a uniformity chi-square of 11.1 on 9 degrees of freedom (p&nbsp;=&nbsp;0.27), and 2.0% of permutations below p&nbsp;=&nbsp;0.05 against a nominal 5% &mdash; mildly conservative, which is the safe direction.
      </p>
      <p style={paragraph}>
        One aside for anyone reading the vitamin D literature: in these data the crude death rate is <em>highest</em> in the top vitamin D quartile, 5.7 per 1000 person-years against 4.1 in the lowest, because that group is nearly ten years older. The protective association appears only after adjustment.
      </p>

      <p style={paragraph}>
        <strong style={sectionLabel}>Prior work.</strong> Neither the method nor the underlying phenomenon is new here. What this adds is the dependent variable &mdash; a clinical conclusion rather than a prediction score &mdash; and real health-survey data on a question a randomised trial has adjudicated.
      </p>
      <ul style={bulletList}>
        <li style={bulletItem}>
          <a href="https://arxiv.org/abs/2604.11003" style={inlineLink}>Sanity Checks for Agentic Data Science</a> &mdash; established the permutation control used here.
        </li>
        <li style={bulletItem}>
          <a href="https://arxiv.org/abs/2611.02637" style={inlineLink}>Variable names provide priors</a> &mdash; the named-versus-anonymised manipulation, and the finding that names contribute most when data is least informative.
        </li>
        <li style={bulletItem}>
          <a href="https://arxiv.org/abs/2612.15333" style={inlineLink}>Multiplicity Amnesia and Paralysis in LLM Data Agents</a> &mdash; agents reporting spurious subgroups in 18 of 28 null sessions on synthetic data.
        </li>
        <li style={bulletItem}>
          <a href="https://arxiv.org/abs/2608.07437" style={inlineLink}>Fisher-R1</a> &mdash; inferential errors even when the code executes correctly.
        </li>
      </ul>

      <p style={paragraph}>
        <strong style={sectionLabel}>Code and data.</strong> The analysis code, permutation seeds, prompts, every raw model response and this write-up are at <a href="https://github.com/RAhroonAI/vitd-pilot" style={inlineLink}>github.com/RAhroonAI/vitd-pilot</a>. NHANES is public; <code style={{ fontFamily: 'ui-monospace, Menlo, monospace', fontSize: '0.9em' }}>nhanes.py</code> rebuilds the cohort from source.
      </p>

      <p style={paragraph}>
        <strong style={sectionLabel}>Conclusion.</strong> The model read the numbers. Telling it the data was about vitamin D and heart deaths changed nothing &mdash; it gave the same answers either way.
      </p>
      <p style={paragraph}>
        It said &ldquo;harm&rdquo; three times out of fifty. Those three were the three times the shuffled data happened to throw up a result that looked significant. So it was not inventing anything. It was reporting what was in front of it, including when what was in front of it was a fluke. It also never once said the result proved cause and effect, which is the mistake this kind of data invites.
      </p>
      <p style={paragraph}>
        The catch is what this test left out. The model was handed a finished result. It never had to decide which analysis to run, and that is where other researchers have found these systems going wrong &mdash; trying several analyses and reporting the one that looks best. So this is good news about one step, not about the whole job.
      </p>
      <p style={paragraph}>
        Which points at the real question. If a model is reliable when handed a result and unreliable when handed raw data, the danger sits in the choices made along the way, not in the reading at the end. That is where the checks belong, and it is what to test next.
      </p>

      <p style={paragraph}>
        <strong style={sectionLabel}>Status.</strong> Complete. The prediction registered before the run was contradicted, and is reported here anyway, because a pre-registration that only gets published when it is confirmed is not a pre-registration.
      </p>

      <div style={statusLine}>10 &middot; Live</div>

      <BackLink />
    </article>
  );
}
