// Content for the PJM case study. Figures come from the project's dashboard (src/app.py) and its saved results.
// Image keys are under src/assets/pjm, e.g. "pjm/cf_aep".
import type { Chapter } from "./atlas";

export const zones = [
  { code: "AEP", name: "AEP", region: "Ohio and West Virginia", role: "Comparison", gap: 13.1, cv: 61, color: "#f47230" },
  { code: "DOM", name: "Dominion", region: "Virginia and northeast North Carolina", role: "Primary case", gap: 6.7, cv: 56, color: "#257de0" },
  { code: "CE", name: "ComEd", region: "Illinois", role: "Comparison", gap: 4.0, cv: 69, color: "#6a4ce2" },
  { code: "DAY", name: "Dayton", region: "Ohio", role: "Comparison", gap: 3.8, cv: 66, color: "#00b894" },
  { code: "PN", name: "Penelec", region: "Pennsylvania", role: "Control", gap: 1.2, cv: 56, color: "#008a17" },
];

export const pipeline = [
  { t: "Collect", d: "Hourly EIA-930 demand for five zones, 2019 to 2026, with zone codes checked against the live API." },
  { t: "Clean", d: "A rolling-median spike detector, gap filling where safe, and a script that proves only the intended rows changed." },
  { t: "Weather", d: "NOAA daily weather for each zone, turned into heating and cooling degree days." },
  { t: "Features", d: "Lags, rolling means, calendar and holiday flags, and weather spread from daily to hourly, each checked by hand." },
  { t: "Counterfactual", d: "A linear model of trend, weather and calendar, trained only on data before 2023 and run forward to 2026." },
  { t: "Forecast", d: "LightGBM with five-fold time-series cross-validation, then a PyTorch LSTM in a fair comparison." },
  { t: "Explain", d: "SHAP values, spot-checked against the model's own predictions, to see what the forecaster leans on." },
];

export const methods = [
  { t: "Counterfactual regression", m: "Main evidence", d: "Trained only on data before 2023 and run forward. AEP's gap grew from 2.7% in 2024 to 17.5% in 2026. Dominion's stayed near zero through 2024, then reached 8.6% in 2026." },
  { t: "LightGBM forecast error", m: "Supports AEP", d: "Error rose 66% for AEP in the latest test fold, a sign its recent demand really is different. Dominion rose 21%, close to ComEd's 17%, so it adds little there." },
  { t: "SHAP attribution", m: "Not evidence of growth", d: "Shows what the forecaster relies on, mainly demand an hour earlier. It can't show growth in the test period, because a tree model treats every date after its training data the same." },
];

export const limits = [
  { t: "No count of actual datacenters", d: "The structural growth is inferred by ruling out weather and the calendar. It isn't checked against PJM's interconnection queue or capacity data." },
  { t: "The past is assumed to stay the past", d: "Ordinary economic or population growth would also show up as a gap here, and this data alone can't fully separate it from datacenter load." },
  { t: "A small gap everywhere", d: "ComEd, Dayton and Penelec still run slightly above their baselines, which suggests some RTO-wide growth under the zone-specific effect." },
  { t: "The gap depends on where training ends", d: "Training on data before 2022 instead of 2023 moves AEP from 13.1% to 19.0%, Dominion from 6.7% to 11.7%, and Penelec, the control, from 1.2% to 9.1%." },
  { t: "Growth before 2023 is hidden", d: "Dominion was already growing from 2019 to 2022, and the model treats that as normal trend. So 6.7% is growth beyond that trend, not Dominion's total datacenter growth." },
];

export const next = [
  "Match PJM interconnection queue data against each zone's gap",
  "Add uncertainty ranges that include the choice of model and training cutoff, not only sampling noise",
  "Wait for a longer post-2023 window, which is still shorter than the training period",
  "Run the LSTM fairness comparison on all five zones, not just two",
];

export const built = [
  "Fifteen numbered pipeline scripts, each with its own checks, from the EIA-930 pull through SHAP, plus separate scripts that verify the cleaning, weather gaps and residual spikes.",
  "A rolling-median spike detector instead of one fixed threshold. It caught a Dominion reading off by about a billion megawatt hours.",
  "The counterfactual is a linear regression on purpose: trees can't extrapolate a trend beyond their training range, so they would flatten out after 2022.",
  "Lag features are left out of the counterfactual, so the model can't use the new growth to predict the new growth.",
  "Time-series cross-validation that always trains on the past and tests on what comes next, never a random split.",
  "A Streamlit dashboard with its own design layer, tested page by page and zone by zone with Streamlit's testing tool before it reached a browser.",
];

export const chapters: Chapter[] = [
  {
    title: "Overview",
    intro: "The dashboard opens on the answer and the numbers behind it, then shows how the project got there.",
    steps: [
      {
        title: "The finding comes first",
        body: [
          "The overview leads with the result in plain words: since 2025, demand in AEP, and less so Dominion, has run above its pre-2023 pattern.",
          "Beside it sit four figures: five zones tracked, hourly data from 2019 to 2026, Dominion running 6.7% above its counterfactual since January 2025, and the best forecast beating a naive baseline by 69%.",
        ],
        uses: [
          "AEP, not Dominion, has the largest gap, even though Dominion was the original focus",
          "Penelec, the control zone with little datacenter activity, averages close to zero",
        ],
        usesLabel: "What to notice",
        img: "pjm/ov_lead",
        alt: "The overview's lead: the core finding beside four stat cards",
      },
      {
        title: "Every zone on one scale",
        body: [
          "Five rings compare each zone's average gap since 2025 against the same full scale of 15%, so the sizes can be read against each other at a glance.",
          "They run from AEP at +13.1% down to Penelec at +1.2%, with each ring labeled by the zone's role in the study: primary case, comparison or control.",
        ],
        img: "pjm/ov_rings",
        alt: "Ring charts of the gap since 2025: AEP +13.1%, DOM +6.7%, CE +4.0%, DAY +3.8%, PN +1.2%",
      },
      {
        title: "The pipeline and the five zones",
        body: [
          "A seven-step strip lays out the project from data collection to SHAP, and a card for each zone draws its long-term STL trend from 2019 to 2026 as a small line.",
          "Dominion's line climbs the most steadily. Penelec's barely moves.",
        ],
        img: "pjm/ov_steps",
        img2: "pjm/ov_zones",
        stack: true,
        alt: "The seven-step project pipeline",
        alt2: "Five zone cards, each with a trend sparkline",
      },
    ],
  },
  {
    title: "Demand",
    intro: "The raw material: hourly electricity demand for each zone, after a full cleaning pass.",
    steps: [
      {
        title: "Hourly demand, cleaned and verified",
        body: [
          "Pick any zones and a date range to plot daily average demand. Each line is one zone, averaged to one point a day so the trend is readable through the hourly noise.",
          "Before this, the hourly pull from EIA's Form 930 went through cleaning. A spike detector compared each reading with a rolling median of its neighbors and caught a Dominion value off by about a billion megawatt hours. Ten of the twelve flagged gaps lined up with Daylight Saving Time changes, so they were explained rather than patched over.",
          "One assumed zone code, COMED, turned out to be wrong. The real code is CE, which was found by checking the codes against the live API.",
        ],
        uses: [
          "Dominion (blue) sits far above Penelec (green) and keeps climbing, while AEP (orange) swings hardest with the seasons",
        ],
        usesLabel: "What to notice",
        img: "pjm/demand",
        alt: "Zone picker and date slider beside daily demand lines for DOM, AEP and PN from 2019 to 2026",
      },
    ],
  },
  {
    title: "Seasons and weather",
    intro: "Before looking for structural growth, the project separates out what the seasons and temperature already explain.",
    steps: [
      {
        title: "The long-term trend",
        body: [
          "STL decomposition splits each zone's demand into a slow trend, a repeating yearly season and a residual. The trend is where demand is really headed once summer and winter swings are taken out.",
          "Dominion's trend climbs steadily from 2019 and steepens after 2023.",
        ],
        img: "pjm/w_trend",
        alt: "Dominion's STL trend rising from 2019 to 2026",
      },
      {
        title: "Season and residual",
        body: [
          "The seasonal piece shows the twice-yearly peaks of a grid that heats in winter and cools in summer. The residual is what's left after both.",
          "The largest residual spikes were checked against the record and matched real cold snaps, Winter Storm Elliott in December 2022 and Winter Storm Fern in January 2026, not data errors.",
        ],
        img: "pjm/w_stl",
        alt: "Seasonal and residual components for Dominion",
      },
      {
        title: "How closely demand tracks temperature",
        body: [
          "Each dot is one day: demand against heating degree days and cooling degree days, a long-standing way utilities turn temperature into expected load.",
          "Degree days explain most of the day-to-day swing, with R-squared from about 0.58 to 0.79 depending on the zone. That leaves room for the structural signal the project is looking for.",
          "Finding the weather stations took a detour: the API search missed Washington Dulles and Chicago O'Hare, and a direct lookup confirmed both exist.",
        ],
        img: "pjm/w_hddcdd",
        alt: "Scatter plots of Dominion's daily demand against heating and cooling degree days",
      },
    ],
  },
  {
    title: "The counterfactual",
    intro: "The core result. A deliberately simple model, trained only on data before 2023, predicts what demand would be today if nothing structural had changed.",
    steps: [
      {
        title: "Actual demand against what weather and the calendar predict",
        body: [
          "The model uses only trend, weather and calendar features, fit on 2019 to 2022, then run forward with the real weather and calendar of 2023 to 2026. The shaded years are ones it never saw.",
          "It's a linear regression on purpose. A tree model can't extrapolate a trend beyond its training range and would flatten out after 2022. It also leaves out recent demand, so it can't use the new growth to predict the new growth.",
          "For Dominion, the two lines track closely through 2022 and stay close through 2024. The gap was -0.5% in 2023 and 1.0% in 2024, then opened to 5.5% in 2025 and 8.6% so far in 2026.",
        ],
        img: "pjm/cf_dom",
        alt: "Dominion's actual demand against the counterfactual, 30-day average, with the 2023 training cutoff marked",
      },
      {
        title: "AEP runs furthest above its baseline",
        body: [
          "AEP's actual demand has run 13.1% above its counterfactual since 2025, nearly double Dominion's 6.7%.",
          "That was a surprise partway through, since Dominion was the original focus. PJM's 2026 long-term forecast also expects fast growth in AEP: 5.3% a year in summer peak over ten years, against 3.6% for PJM as a whole. That forecast looks ahead, so it's context rather than a check on this gap.",
        ],
        img: "pjm/cf_aep",
        alt: "AEP's actual demand pulling well above its counterfactual after 2023",
      },
      {
        title: "The control zone averages near zero",
        body: [
          "Penelec, in Pennsylvania, has very little documented datacenter activity. Its actual demand averages 1.2% above the counterfactual since 2025, though single months range from about 5% below to 7% above.",
          "The control is useful but not perfect. Ending the training data a year earlier raises its gap to 9.1%, so part of any zone's gap comes from the choice of cutoff.",
        ],
        img: "pjm/cf_pn",
        alt: "Penelec's actual demand staying close to its counterfactual after 2023",
      },
      {
        title: "Every zone's gap, ranked",
        body: [
          "A bar for each zone gives the average gap since 2025: AEP +13.1%, Dominion +6.7%, ComEd +4.0%, Dayton +3.8% and Penelec +1.2%.",
          "A rough 95% range is 11.1 to 15.0% for AEP, 5.6 to 7.9% for Dominion and -0.3 to 2.6% for Penelec. Those ranges cover sampling noise only. Moving the training cutoff a year earlier shifts the numbers more than that, though AEP stays the largest.",
        ],
        img: "pjm/cf_gaps",
        alt: "AEP's +13.1% card beside a ranked bar chart of all five zones' gaps",
      },
    ],
  },
  {
    title: "Forecasting models",
    intro: "A different kind of model: a full forecaster that sees everything, including recent demand.",
    steps: [
      {
        title: "LightGBM beats a strong naive baseline",
        body: [
          "LightGBM uses every feature, lags included, and is scored with five-fold time-series cross-validation: each fold trains only on the past and tests on what comes right after.",
          "It's compared with a naive forecast that repeats the same hour last week, a strong baseline because demand repeats weekly. LightGBM's error is 56% to 69% lower, depending on the zone. It sees demand up to the previous hour and the weather that actually happened, so this is hour-ahead prediction, not a day-ahead forecast.",
          "In the most recent fold, error rose 66% for AEP, which supports the counterfactual there. Dominion rose 21%, but ComEd rose 17%, so it isn't separate confirmation for Dominion.",
        ],
        img: "pjm/m_cv",
        alt: "Improvement tiles for each zone above grouped bars of LightGBM and naive baseline error",
      },
      {
        title: "A fair fight with an LSTM",
        body: [
          "A first comparison had a PyTorch LSTM beating LightGBM by close to five times. It got a second look instead of a headline.",
          "The LSTM could see 168 individual hours of history while LightGBM saw three summaries. With the same 168 raw hours, LightGBM's error for Dominion fell from 686 to 177 MWh against the LSTM's 140, a gap of 21%. For AEP the gap was 6%.",
          "Most of the apparent architecture advantage came from how much information each model could see.",
        ],
        img: "pjm/m_lstm",
        alt: "Dominion's error by model: LightGBM with 3 summary lags 686 MWh, LightGBM with 168 raw lags 177 MWh, LSTM 140 MWh",
      },
    ],
  },
  {
    title: "Explaining the model",
    intro: "SHAP shows what each prediction leaned on. The values were spot-checked on one prediction per zone before plotting.",
    steps: [
      {
        title: "Demand an hour ago dominates",
        body: [
          "Each dot in the summary is one real prediction, placed by how much a feature pushed it up or down and colored by that feature's value.",
          "Demand one hour earlier is the strongest predictor in every zone, usually 20 to 30 times more influential than whatever ranks second.",
        ],
        img: "pjm/shap_summary",
        alt: "SHAP summary plot for Dominion with demand_lag_1h at the top",
      },
      {
        title: "The ranking, in one bar chart",
        body: ["The same picture as average impact per feature: the one-hour lag, then the hour of the day, then a long tail of other lags, the time trend and the weather."],
        img: "pjm/shap_importance",
        narrow: true,
        alt: "Feature importance bars for Dominion with demand_lag_1h far ahead",
      },
      {
        title: "A pattern that isn't growth",
        body: [
          "The dependence plot for days since the start of the data spikes at Dominion's summer and winter peaks. I first read that as growth showing up when the grid is busiest.",
          "It isn't. Every date in the plot comes after the training data, and a tree model treats all such dates the same. Moving the date anywhere in this period changes the prediction by zero. The spikes come from high recent demand, so I removed this as evidence.",
        ],
        img: "pjm/shap_days",
        narrow: true,
        alt: "SHAP dependence of days_since_start for Dominion, with clusters at seasonal peaks",
      },
      {
        title: "Hot days bend the curve",
        body: [
          "Cooling degree days push predictions up faster at the extremes. A straight line can't represent that curvature, which is why the linear counterfactual was used only to extrapolate a trend, not to model this kind of detail.",
        ],
        img: "pjm/shap_cdd",
        narrow: true,
        alt: "SHAP dependence of cooling degree days for Dominion, curving upward on hotter days",
      },
    ],
  },
  {
    title: "Milestones and conclusion",
    intro: "The last two tabs document every stage, including the bugs found, and say how far the result can be trusted.",
    steps: [
      {
        title: "Every milestone, with what went wrong",
        body: [
          "A timeline walks through all eight milestones. Each opens to its key details: the wrong zone code, the billion-MWh spike, the weather rows that hadn't arrived yet and were silently crashing the model, and the reasoning behind each modeling choice.",
        ],
        img: "pjm/milestones",
        alt: "Milestone timeline with the first milestones' key details open",
      },
      {
        title: "What each method can support",
        body: [
          "An earlier version said three methods agreed. On a closer check they don't carry equal weight: the counterfactual is the main evidence, the forecaster's error supports it for AEP, and SHAP explains the forecaster without testing the growth claim.",
        ],
        img: "pjm/c_converge",
        img2: "pjm/c_trio",
        stack: true,
        alt: "The three methods, labeled by what each one supports",
        alt2: "Cards for the counterfactual, the LightGBM error and the SHAP attribution",
      },
      {
        title: "What it can't tell us",
        body: [
          "The conclusion lists its own limits as plainly as its findings, and what would make the result stronger.",
        ],
        img: "pjm/c_limits",
        img2: "pjm/c_stronger",
        stack: true,
        alt: "Cards listing what the project can't tell us",
        alt2: "Cards listing what would make the analysis stronger",
      },
    ],
  },
];
