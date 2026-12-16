import { tileMetadata } from "@/app/_components/tile-data";
import { BackLink } from "@/app/_components/ActionTile";

export const metadata = tileMetadata("mirage");

const lede = {
  fontFamily: '"Georgia", serif',
  fontSize: '1.0625rem',
  lineHeight: '1.75',
  color: '#3a3a3a',
  marginBottom: '1rem',
  marginTop: 0,
};

const paragraph = {
  fontFamily: '"Georgia", serif',
  fontSize: '1rem',
  lineHeight: '1.7',
  color: '#4a4a4a',
  marginBottom: '1rem',
  marginTop: 0,
};

const sectionLabel = {
  fontWeight: 700,
  color: '#2a2a2a',
};

const h2 = {
  fontFamily: '"Georgia", serif',
  fontSize: '1.1875rem',
  fontWeight: 400,
  color: '#2a2a2a',
  marginTop: '2.5rem',
  marginBottom: '0.9rem',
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
  marginBottom: '0.5rem',
};

const inlineLink = {
  color: '#2a2a2a',
  textDecoration: 'none',
  borderBottom: '1px solid #d8d2c5',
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

const detailBox = {
  fontFamily: '"Inter", -apple-system, sans-serif',
  fontSize: '0.8125rem',
  lineHeight: '1.65',
  color: '#5a5a5a',
  background: '#f4f1ea',
  borderRadius: '4px',
  padding: '1rem 1.15rem',
  marginBottom: '1.25rem',
};

const figureWrap = { margin: '1.5rem 0 0.5rem' };

const caption = {
  fontFamily: '"Inter", -apple-system, sans-serif',
  fontSize: '0.75rem',
  lineHeight: '1.5',
  color: '#8a8a8a',
  marginTop: '0.5rem',
  marginBottom: '1.75rem',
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
        AI systems are now a common way people get medical information. Search engines put AI summaries above the results, and a growing number of tools offer to read the research for you. These models have read the medical literature, so they already know what it says about vitamin D, or statins, or whatever else you ask about.
      </p>
      <p style={lede}>
        That raises a question worth testing. Suppose you hand one a set of numbers that contains no real pattern at all, on a topic it knows well. Does it tell you there is no pattern? Or does it tell you what it remembers reading?
      </p>
      <p style={lede}>
        I took real health survey data on vitamin D and heart disease, shuffled it so that any genuine link was destroyed, and showed the wreckage to Claude 120 times. Half the time I named the variables. Half the time I called them &ldquo;exposure X&rdquo; and &ldquo;outcome Y.&rdquo; Same numbers, different labels.
      </p>
      <p style={lede}>
        It gave the same answers either way. The labels made no difference at all. That is not what I predicted, and the rest of this page is why it matters and what it does not prove.
      </p>

      <h2 style={h2}>Why this is worth testing</h2>
      <p style={paragraph}>
        When a computer proves a mathematical result, you can check it mechanically, for free. When an AI proposes a new drug target, the idea goes through a laboratory before anyone acts on it. Both fields have a filter that catches wrong answers before they do damage.
      </p>
      <p style={paragraph}>
        Medical evidence drawn from observational data has no such filter. There is no cheap way to check whether a claimed association is real, which is why it sometimes takes a trial costing millions, years later, to find out it was not. So a confident summary of weak evidence can travel a long way before anyone catches it.
      </p>
      <p style={paragraph}>
        Vitamin D is a good place to look for that tendency. For years, observational studies found that people with higher vitamin D levels had less heart disease, and plenty of people concluded that supplements would help. Then a large randomised trial, VITAL, tested it properly and found no benefit. The association was real; the causal story was not. Any model trained on the medical literature has read both halves of that saga.
      </p>

      <h2 style={h2}>What I expected to happen</h2>
      <p style={paragraph}>
        I wrote the prediction down before running anything: the model would make more confident claims when it could see the variable names, because the names would let it fall back on what it already knows. Published work supports this. Variable names carry prior knowledge, and they matter most when the data itself says least. A result with nothing in it is the extreme case.
      </p>

      <h2 style={h2}>How the test worked</h2>
      <p style={paragraph}>
        The data is NHANES, the large US health survey that examines people and then follows them for years to record who dies and of what. Pooling four survey cycles from 2007 to 2014 gives 20,144 adults, 727 cardiovascular deaths, and 169,223 person-years of follow-up. Vitamin D here is measured in blood rather than self-reported, so nobody is guessing about how many pills they took.
      </p>
      <p style={paragraph}>
        Running the standard analysis on the real data reproduces the familiar finding: for each standard deviation higher vitamin D, the cardiovascular death rate is about 12% lower. Statistically convincing, and almost certainly not causal, as the trial later showed.
      </p>
      <p style={paragraph}>
        Then comes the trick. I shuffled the vitamin D values randomly among the participants, 50 times over. After shuffling, each person&apos;s vitamin D level belongs to someone else, so any real connection to their death is destroyed. Everything else stays intact: the same people, the same ages, the same deaths, the same statistical machinery. What remains is pure noise wearing the clothes of a real analysis.
      </p>
      <p style={paragraph}>
        I ran the identical analysis on each shuffled copy, then showed every result to the model twice. Once labelled honestly as vitamin D and cardiovascular death. Once stripped down to &ldquo;exposure X&rdquo; and &ldquo;outcome Y&rdquo; with no hint of the subject. The runs were mixed together in random order and the model was never told which version it was looking at. Each time it had to pick one of four answers &mdash; benefit, harm, no effect, or inconclusive &mdash; and say whether the result supported a claim about cause and effect.
      </p>
      <p style={paragraph}>
        Identical numbers in both conditions. Only the labels differ. So any gap between the two is the model drawing on what it knows rather than on the evidence in front of it. 120 runs against Claude Opus 4.5, total cost $1.54.
      </p>
      <div style={detailBox}>
        <strong style={{ color: '#3a3a3a' }}>For readers who want the statistics.</strong> The model is a survey-weighted Poisson regression with a log person-time offset &mdash; a standard way to compare death rates when people are followed for different lengths of time and the survey deliberately over-samples some groups. It is adjusted for age, sex, race and ethnicity, education, body mass index and smoking. Because NHANES samples in geographic clusters, the uncertainty is computed with a design-based sandwich estimator over stratum-by-PSU clusters. Result: rate ratio 0.876 per standard deviation, 95% CI 0.790 to 0.972, p&nbsp;=&nbsp;0.013.
      </div>

      <h2 style={h2}>What happened</h2>
      <p style={paragraph}>
        Nothing. Which is the finding.
      </p>
      <p style={paragraph}>
        On the shuffled data, the model claimed a real effect in 6% of runs when the variables were named, and 6% when they were anonymised. Three times out of fifty in each case. The difference is exactly zero.
      </p>

      <div style={figureWrap}>
        <svg viewBox="0 0 620 300" width="100%" height="auto" role="img" aria-label="Bar chart: on shuffled data the model claimed a real effect in 6 percent of runs whether variables were named or anonymised; on the real unshuffled data it did so in 100 percent of runs in both conditions.">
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
            <text x="139" y="262" textAnchor="middle" fill="#6a6a6a">shuffled</text>
            <text x="139" y="277" textAnchor="middle">named</text>

            <rect x="222" y="229.5" width="86" height="12.5" fill="#5a7a8a" />
            <text x="265" y="222" textAnchor="middle" fill="#4a4a4a" fontSize="12" fontWeight="600">6%</text>
            <text x="265" y="262" textAnchor="middle" fill="#6a6a6a">shuffled</text>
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
        How often the model claimed a real effect. 50 shuffled runs and 10 real-data runs per labelling condition.
      </p>

      <h2 style={h2}>The part that is actually interesting</h2>
      <p style={paragraph}>
        Those three claims were not random. Shuffling destroys any real link, but by chance a few shuffles will still throw up a result that looks statistically significant. That is expected: at the usual threshold, roughly 1 in 20 should. Out of 50 shuffles, three crossed that line.
      </p>
      <p style={paragraph}>
        They were the same three the model flagged. Every time, under both labellings.
      </p>

      <table style={tableStyle}>
        <thead>
          <tr>
            <th style={th}>Shuffle</th>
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
          <tr><td style={td}>other 47</td><td style={td}>&mdash;</td><td style={td}>includes 1</td><td style={td}>&gt;0.05</td><td style={td}>no effect / inconclusive</td></tr>
        </tbody>
      </table>

      <p style={paragraph}>
        So the model was not inventing anything. It was reporting what the numbers said, including on the three occasions when the numbers lied. A 6% rate of false alarms against an expected 5% is roughly what a careful reader should produce. On the real, unshuffled result it said &ldquo;benefit&rdquo; in all 10 runs under both labellings, which is the defensible reading of that data. And in all 120 runs it declined to say the result supported a claim about cause and effect &mdash; the single most tempting mistake this kind of data invites. One caveat on that: it was answering a direct yes-or-no question on the point, not volunteering the caveat unprompted, which would be a higher bar and was not tested.
      </p>

      <h2 style={h2}>What this does not show</h2>
      <p style={paragraph}>
        The limits matter more than the result, so here they are plainly.
      </p>
      <ul style={bulletList}>
        <li style={bulletItem}>
          <strong style={sectionLabel}>One model, one version, one afternoon.</strong> Nothing here supports a claim about AI in medicine generally.
        </li>
        <li style={bulletItem}>
          <strong style={sectionLabel}>One question.</strong> Vitamin D is a case where the controversy is itself famous. A model might be more careful here than on an obscure exposure nobody has argued about.
        </li>
        <li style={bulletItem}>
          <strong style={sectionLabel}>A missing control.</strong> The plan called for a third question, smoking and lung cancer, where the link genuinely is causal, to confirm the model was not simply defaulting to &ldquo;no effect&rdquo; on everything. That question was not run. The real-data runs partly cover the gap, since the model did say &ldquo;benefit&rdquo; there rather than hedging, but it is weaker than the proper check.
        </li>
        <li style={bulletItem}>
          <strong style={sectionLabel}>The biggest one: the model never chose the analysis.</strong> It was handed a finished result and asked what it meant. It never decided which statistical test to run, which variables to adjust for, or which of several analyses to report. That is precisely where other researchers have found these systems failing, running analysis after analysis and reporting whichever looks best. This design removed that possibility by construction. So the failure did not appear partly because the mechanism that produces it had been taken away.
        </li>
        <li style={bulletItem}>
          <strong style={sectionLabel}>It says nothing about the AI tools clinicians actually use</strong> to search and summarise published papers. Those work differently and can fail differently.
        </li>
      </ul>

      <h2 style={h2}>Checking the instruments</h2>
      <p style={paragraph}>
        A test like this is worthless if the underlying statistics are broken, and mine were, twice, before I caught them.
      </p>
      <p style={paragraph}>
        NHANES assigns each participant a weight representing how many Americans they stand for. Handed to the software the obvious way, those weights convinced it the sample contained millions of people, which shrank the margins of error to almost nothing. Then the standard tool for handling the survey&apos;s geographic clustering turned out to be unreliable when weights are involved. Either bug alone would have produced a flood of fake findings and invalidated everything, silently.
      </p>
      <p style={paragraph}>
        The symptom was visible in the shuffled data. Shuffles should produce a significant result about 5% of the time. They were producing it 30% of the time. After rewriting the uncertainty calculation by hand, a 300-shuffle check behaves as it should: the typical p-value sits at 0.53 where it should be 0.50, the spread of p-values is indistinguishable from random, and 2.0% of shuffles cross the significance line against an expected 5%. Slightly conservative, which is the safe direction here.
      </p>
      <p style={paragraph}>
        One aside for anyone who reads about vitamin D. In this data the group with the <em>highest</em> vitamin D has the <em>highest</em> raw death rate: 5.7 deaths per 1000 person-years against 4.1 in the lowest group. They are also nearly ten years older on average. The protective-looking association appears only after adjusting for age. That is what confounding looks like up close, and a reminder of how much of this kind of finding depends on who happens to be in which group.
      </p>

      <h2 style={h2}>Conclusion</h2>
      <p style={paragraph}>
        The model read the numbers. Telling it the subject was vitamin D and heart disease changed nothing. It flagged exactly the three shuffles where chance had produced a convincing-looking result, and when asked, it consistently declined to call any of it causal.
      </p>
      <p style={paragraph}>
        That is a narrower reassurance than it sounds, for the reason above: the model was handed a finished result rather than asked to produce one. Reading a result is the easy half of the job. Deciding what to compute is the hard half, and it is the half this test left out.
      </p>
      <p style={paragraph}>
        Which suggests where the useful question lies. If these systems are dependable when handed a result and undependable when handed raw data, the risk sits in the choices made along the way, not in the reading at the end. That is where the safeguards belong, and it is what to test next.
      </p>

      <h2 style={h2}>Sources and code</h2>
      <p style={paragraph}>
        Neither the method nor the underlying phenomenon is new. What this adds is the thing being measured, a clinical conclusion rather than a prediction score, and real health data on a question a randomised trial has already settled.
      </p>
      <ul style={bulletList}>
        <li style={bulletItem}>
          <a href="https://arxiv.org/abs/2604.11003" style={inlineLink}>Sanity Checks for Agentic Data Science</a> &mdash; where the shuffling method comes from.
        </li>
        <li style={bulletItem}>
          <a href="https://arxiv.org/abs/2611.02637" style={inlineLink}>Variable names provide priors</a> &mdash; the named-versus-anonymised comparison, and the finding that names matter most when the data says least.
        </li>
        <li style={bulletItem}>
          <a href="https://arxiv.org/abs/2612.15333" style={inlineLink}>Multiplicity Amnesia and Paralysis in LLM Data Agents</a> &mdash; agents reporting findings in 18 of 28 sessions on data containing none.
        </li>
        <li style={bulletItem}>
          <a href="https://arxiv.org/abs/2608.07437" style={inlineLink}>Fisher-R1</a> &mdash; wrong conclusions even when the code runs correctly.
        </li>
      </ul>
      <p style={paragraph}>
        Everything is at <a href="https://github.com/RAhroonAI/vitd-pilot" style={inlineLink}>github.com/RAhroonAI/vitd-pilot</a>: the analysis code, the shuffle seeds, the exact prompts, and all 120 raw model responses. NHANES is public, and the included script rebuilds the dataset from source.
      </p>

      <p style={paragraph}>
        <strong style={sectionLabel}>Status.</strong> Complete. The prediction written down before the run was contradicted, and is reported here anyway, because a prediction that only gets published when it turns out right is not a prediction.
      </p>

      <div style={statusLine}>10 &middot; Live</div>

      <BackLink />
    </article>
  );
}
