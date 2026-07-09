/* ============================================================
   DESIGN THINKING — INTERACTIVE SEMINAR
   Slide content + engine + interactivity (vanilla JS)
   ============================================================ */

/* Per-presenter accent themes */
const THEMES = {
  intro : {accent:'#7c5cff', accent2:'#22d3ee'},
  p1    : {accent:'#7c5cff', accent2:'#22d3ee'},   // violet / cyan
  p2    : {accent:'#f472b6', accent2:'#fb923c'},   // pink / orange
  p3    : {accent:'#34d399', accent2:'#a3e635'},   // green / lime
  p4    : {accent:'#f59e0b', accent2:'#f43f5e'},   // amber / rose
  end   : {accent:'#7c5cff', accent2:'#22d3ee'}
};

const PRESENTERS = {
  intro:{name:'Team Intro', topic:'Welcome'},
  p1:{name:'Presenter 1', topic:'Foundations of Design Thinking'},
  p2:{name:'Presenter 2', topic:'Empathize & Define'},
  p3:{name:'Presenter 3', topic:'Ideate · Prototype · Test'},
  p4:{name:'Presenter 4', topic:'Real World & Activity'},
  end:{name:'Team', topic:'Wrap-up'}
};

/* ---- Slide definitions: {theme, html, notes} ---- */
const SLIDES = [

/* ============ TITLE ============ */
{theme:'intro', notes:'Welcome everyone. Introduce the team of 4 presenters and set the tone: this is an interactive seminar, not a lecture. Encourage participation.', html:`
<div class="wrap fade-seq" style="text-align:center">
  <div class="kicker" style="justify-content:center"><span class="dot"></span> Interactive Seminar</div>
  <h1>Design Thinking</h1>
  <p class="lead" style="max-width:760px;margin:18px auto 0">Solving problems the <strong>human way</strong> — a hands-on journey through the mindset that powers Apple, Airbnb, IDEO &amp; more.</p>
  <div class="avatar-row">
    <div class="pcard"><div class="av" style="background:linear-gradient(135deg,#7c5cff,#22d3ee)">1</div><h3>Presenter 1</h3><p>Foundations</p></div>
    <div class="pcard"><div class="av" style="background:linear-gradient(135deg,#f472b6,#fb923c)">2</div><h3>Presenter 2</h3><p>Empathize &amp; Define</p></div>
    <div class="pcard"><div class="av" style="background:linear-gradient(135deg,#34d399,#a3e635)">3</div><h3>Presenter 3</h3><p>Ideate · Prototype · Test</p></div>
    <div class="pcard"><div class="av" style="background:linear-gradient(135deg,#f59e0b,#f43f5e)">4</div><h3>Presenter 4</h3><p>Real World &amp; Activity</p></div>
  </div>
  <p style="margin-top:26px;font-size:14px">Press <kbd>→</kbd> or <kbd>Space</kbd> to begin &nbsp;·&nbsp; <kbd>F</kbd> for fullscreen</p>
</div>`},

/* ============ AGENDA ============ */
{theme:'intro', notes:'Walk through the roadmap so the audience knows the structure. Each presenter owns one colored section. Mention there are 4 interactive activities they will do live.', html:`
<div class="wrap">
  <div class="kicker"><span class="dot"></span> Today's Roadmap</div>
  <h2>What we'll explore together</h2>
  <div class="grid g2 fade-seq" style="margin-top:10px">
    <div class="card"><span class="ic">🧭</span><h3>1 · Foundations</h3><p>What design thinking is, where it came from, and the mindset that makes it work. <span class="pill">Live poll</span></p></div>
    <div class="card"><span class="ic">❤️</span><h3>2 · Empathize &amp; Define</h3><p>Understanding real users and framing the right problem. <span class="pill">Empathy map + HMW builder</span></p></div>
    <div class="card"><span class="ic">💡</span><h3>3 · Ideate · Prototype · Test</h3><p>From wild ideas to tangible solutions, fast. <span class="pill">Crazy 8s timer</span></p></div>
    <div class="card"><span class="ic">🌍</span><h3>4 · Real World &amp; Activity</h3><p>Famous case studies + a live group challenge. <span class="pill">Quiz &amp; challenge</span></p></div>
  </div>
</div>`},

/* ============ P1 DIVIDER ============ */
{theme:'p1', notes:'Presenter 1 takes over here. Keep energy high — you set the foundation everyone else builds on.', html:`
<div class="wrap divider fade-seq">
  <div class="bignum">01</div>
  <div class="kicker"><span class="dot"></span> Presenter 1</div>
  <h1>The Foundations</h1>
  <p class="lead" style="max-width:640px;margin-top:14px">What <em>is</em> design thinking — and why has it become the world's favorite problem-solving toolkit?</p>
</div>`},

/* ============ P1: DEFINITION ============ */
{theme:'p1', notes:'Emphasize the two pillars: it is human-centered (starts with people, not technology) and it is a repeatable process. Ask: "How many of you have solved a problem by guessing what people want?"', html:`
<div class="wrap">
  <div class="kicker"><span class="dot"></span> Definition</div>
  <h2>So, what is Design Thinking?</h2>
  <div class="two">
    <div class="fade-seq">
      <p class="lead">A <strong>human-centered</strong> approach to innovation that puts <span class="grad">real people</span> at the heart of every solution.</p>
      <ul class="clean">
        <li>It starts with <strong>empathy</strong>, not assumptions</li>
        <li>It's a <strong>repeatable process</strong>, not a lucky guess</li>
        <li>It balances what's <strong>desirable, feasible &amp; viable</strong></li>
        <li>It welcomes <strong>failure</strong> as a way to learn faster</li>
      </ul>
    </div>
    <div class="card fade-seq" style="text-align:center">
      <h3 style="margin-bottom:16px">The sweet spot 🎯</h3>
      <div class="grid g3" style="gap:10px">
        <div class="pill" style="justify-content:center;padding:14px">❤️ Desirable<br><small style="color:var(--muted)">People</small></div>
        <div class="pill" style="justify-content:center;padding:14px">⚙️ Feasible<br><small style="color:var(--muted)">Tech</small></div>
        <div class="pill" style="justify-content:center;padding:14px">💰 Viable<br><small style="color:var(--muted)">Business</small></div>
      </div>
      <p style="margin-top:16px;font-size:14px">Innovation lives where all three overlap.</p>
    </div>
  </div>
</div>`},

/* ============ P1: ORIGIN ============ */
{theme:'p1', notes:'Quick history. IDEO (David Kelley) popularized it; Stanford d.school teaches it; Tim Brown wrote "Change by Design". Keep it to ~90 seconds.', html:`
<div class="wrap">
  <div class="kicker"><span class="dot"></span> A Quick History</div>
  <h2>Where did it come from?</h2>
  <div class="journey fade-seq" style="margin-top:12px">
    <div class="jstep"><div class="emoji">🏛️</div><div class="n">1960s–70s</div><h3>Roots</h3><p>Design + engineering scholars ask: can we make creativity a <em>method</em>?</p></div>
    <div class="jstep"><div class="emoji">🔧</div><div class="n">1991</div><h3>IDEO</h3><p>David Kelley's firm turns it into a business superpower.</p></div>
    <div class="jstep"><div class="emoji">🎓</div><div class="n">2005</div><h3>d.school</h3><p>Stanford launches the d.school — teaching it to everyone, not just designers.</p></div>
    <div class="jstep"><div class="emoji">📕</div><div class="n">2009</div><h3>Mainstream</h3><p>Tim Brown's <em>Change by Design</em> spreads it worldwide.</p></div>
  </div>
  <div class="card fade-seq" style="margin-top:18px;background:linear-gradient(160deg,rgba(124,92,255,.18),rgba(34,211,238,.12))">
    <p class="lead" style="color:#e8ebff">💬 <strong>Tim Brown, IDEO:</strong> Design thinking taps a capacity we <em>all</em> have but that traditional problem-solving overlooks — it's not just for "creative types."</p>
    <p style="font-size:13px;margin-top:8px">Idea paraphrased for compliance. Source: Tim Brown, <em>Change by Design</em>.</p>
  </div>
</div>`},

/* ============ P1: WHY IT MATTERS (stats) ============ */
{theme:'p1', notes:'Use these figures to prove business impact. Design-led companies outperform. Fixing problems early is dramatically cheaper. Keep it punchy.', html:`
<div class="wrap">
  <div class="kicker"><span class="dot"></span> Why It Matters</div>
  <h2>The business case, in numbers</h2>
  <div class="grid g3 fade-seq" style="margin-top:10px">
    <div class="card"><div class="stat grad">2×</div><p style="margin-top:8px">Design-driven companies tend to <strong>outgrow</strong> their industry peers.</p></div>
    <div class="card"><div class="stat grad">100×</div><p style="margin-top:8px">A bug caught in <strong>design</strong> can cost ~100× less than one caught after launch.</p></div>
    <div class="card"><div class="stat grad">#1</div><p style="margin-top:8px">"Creativity &amp; problem-solving" ranks among the <strong>top skills</strong> employers want.</p></div>
  </div>
  <p style="margin-top:18px;font-size:14px">Figures are widely-cited industry estimates, rephrased for licensing compliance. The point: <strong>empathy + iteration = fewer expensive mistakes.</strong></p>
</div>`},

/* ============ P1: MINDSETS ============ */
{theme:'p1', notes:'These mindsets matter more than the steps. Bias to action = build, do not just talk. Ask the room which mindset they find hardest.', html:`
<div class="wrap">
  <div class="kicker"><span class="dot"></span> The Mindset</div>
  <h2>4 mindsets that make it work</h2>
  <div class="grid g4 fade-seq" style="margin-top:10px">
    <div class="card"><span class="ic">🧍</span><h3>Human-centered</h3><p>Start with people and their real needs — always.</p></div>
    <div class="card"><span class="ic">🏃</span><h3>Bias to action</h3><p>Show, don't tell. Build something you can react to.</p></div>
    <div class="card"><span class="ic">🌫️</span><h3>Embrace ambiguity</h3><p>Get comfortable not knowing the answer yet.</p></div>
    <div class="card"><span class="ic">🔁</span><h3>Iterate</h3><p>Fail early, fail cheap, learn fast, repeat.</p></div>
  </div>
</div>`},

/* ============ P1: 5-STAGE OVERVIEW (flip cards) ============ */
{theme:'p1', notes:'Introduce the 5 stages as flip cards — INVITE a volunteer to click and flip them on screen. Stress it is non-linear: you loop back constantly.', html:`
<div class="wrap">
  <div class="kicker"><span class="dot"></span> The Process · Interactive</div>
  <h2>The 5 stages <span style="font-size:.5em;color:var(--muted)">— tap a card to flip 👆</span></h2>
  <div class="grid g5 fade-seq" style="margin-top:6px" id="flipRow">
    <div class="flip"><div class="flip-inner">
      <div class="flip-face flip-front"><span class="num">1</span><span class="ic">❤️</span><h3>Empathize</h3><p class="tap">tap to learn more</p></div>
      <div class="flip-face flip-back"><h3>Empathize</h3><p>Immerse yourself in users' lives. Observe, interview, feel their pain.</p></div>
    </div></div>
    <div class="flip"><div class="flip-inner">
      <div class="flip-face flip-front"><span class="num">2</span><span class="ic">🎯</span><h3>Define</h3><p class="tap">tap to learn more</p></div>
      <div class="flip-face flip-back"><h3>Define</h3><p>Synthesize findings into one clear, human problem statement.</p></div>
    </div></div>
    <div class="flip"><div class="flip-inner">
      <div class="flip-face flip-front"><span class="num">3</span><span class="ic">💡</span><h3>Ideate</h3><p class="tap">tap to learn more</p></div>
      <div class="flip-face flip-back"><h3>Ideate</h3><p>Generate many ideas without judgment. Quantity breeds quality.</p></div>
    </div></div>
    <div class="flip"><div class="flip-inner">
      <div class="flip-face flip-front"><span class="num">4</span><span class="ic">🧩</span><h3>Prototype</h3><p class="tap">tap to learn more</p></div>
      <div class="flip-face flip-back"><h3>Prototype</h3><p>Build quick, cheap, scrappy versions to make ideas tangible.</p></div>
    </div></div>
    <div class="flip"><div class="flip-inner">
      <div class="flip-face flip-front"><span class="num">5</span><span class="ic">🧪</span><h3>Test</h3><p class="tap">tap to learn more</p></div>
      <div class="flip-face flip-back"><h3>Test</h3><p>Put it in front of users, gather feedback, then loop back.</p></div>
    </div></div>
  </div>
  <p style="margin-top:18px;font-size:14px">⚠️ It's <strong>not</strong> a straight line — teams jump and loop between stages constantly.</p>
</div>`},

/* ============ P1: INTERACTIVE POLL ============ */
{theme:'p1', notes:'Run the live poll. Ask the audience to vote by a show of hands too, then click their top pick. Use it as a bridge: "Every one of these needs empathy first" — hand over to Presenter 2.', html:`
<div class="wrap">
  <div class="kicker"><span class="dot"></span> Your Turn · Live Poll</div>
  <h2>Which everyday problem annoys you most?</h2>
  <p class="lead">Tap your pick 👇 — we'll design-think one of these later.</p>
  <div class="poll" id="poll1" data-poll="1">
    <button data-w="42"><span class="em">🚌</span><span class="lbl">Unreliable public transport / commuting</span><span class="pct"></span></button>
    <button data-w="55"><span class="em">📚</span><span class="lbl">Boring or confusing classroom learning</span><span class="pct"></span></button>
    <button data-w="38"><span class="em">🍔</span><span class="lbl">Long cafeteria / canteen queues</span><span class="pct"></span></button>
    <button data-w="30"><span class="em">📱</span><span class="lbl">Apps that are frustrating to use</span><span class="pct"></span></button>
  </div>
  <p class="quizmsg" id="pollMsg"></p>
</div>`},

/* ============ P2 DIVIDER ============ */
{theme:'p2', notes:'Presenter 2 takes over. Shift the color/energy. Your section is about the HARDEST and most important part: understanding people and framing the right problem.', html:`
<div class="wrap divider fade-seq">
  <div class="bignum">02</div>
  <div class="kicker"><span class="dot"></span> Presenter 2</div>
  <h1>Empathize &amp; Define</h1>
  <p class="lead" style="max-width:660px;margin-top:14px">Falling in love with the <span class="grad">problem</span>, not your solution.</p>
</div>`},

/* ============ P2: EMPATHIZE ============ */
{theme:'p2', notes:'Empathy = seeing the world through the users eyes. Three tools: interview, observe, immerse. Warn against "leading" questions — ask "why" 5 times.', html:`
<div class="wrap">
  <div class="kicker"><span class="dot"></span> Stage 1 · Empathize</div>
  <h2>Get out of the building 🚪</h2>
  <p class="lead">You can't solve a problem you don't understand. Empathy means experiencing the world through your user's eyes.</p>
  <div class="grid g3 fade-seq" style="margin-top:16px">
    <div class="card"><span class="ic">🎤</span><h3>Interview</h3><p>Ask open questions. Dig with <strong>"why?"</strong> five times to reach the real motive.</p></div>
    <div class="card"><span class="ic">👀</span><h3>Observe</h3><p>Watch what people <em>do</em>, not just what they <em>say</em> — actions reveal truth.</p></div>
    <div class="card"><span class="ic">🤿</span><h3>Immerse</h3><p>Live the experience yourself. Ride the bus. Wait in the queue.</p></div>
  </div>
</div>`},

/* ============ P2: REAL EXAMPLE HOSPITAL ============ */
{theme:'p2', notes:'Real example: a hospital / ER team shadowed patients and discovered the terrifying part was not the treatment but the long, uncertain WAITING. Empathy revealed the real problem.', html:`
<div class="wrap">
  <div class="kicker"><span class="dot"></span> Real-World Example</div>
  <h2>Empathy in a hospital 🏥</h2>
  <div class="case">
    <div class="fade-seq">
      <p class="lead">A care team filmed the patient journey from the <strong>patient's</strong> point of view. The footage was mostly… <span class="grad">blank ceilings</span>.</p>
      <ul class="clean">
        <li>The scariest part wasn't the treatment — it was the <strong>anxious waiting &amp; not knowing</strong></li>
        <li>So they redesigned <strong>communication &amp; comfort</strong>, not just medicine</li>
        <li>Result: calmer patients, better experience, higher trust</li>
      </ul>
    </div>
    <div class="card fade-seq" style="text-align:center;background:linear-gradient(160deg,rgba(244,114,182,.2),rgba(251,146,60,.14))">
      <div class="casebadge">🛏️</div>
      <p class="lead" style="color:#ffe9f3;margin-top:8px">"We were treating the illness. Empathy showed us we also had to treat the <strong>fear</strong>."</p>
    </div>
  </div>
</div>`},

/* ============ P2: EMPATHY MAP (interactive) ============ */
{theme:'p2', notes:'Interactive: click each quadrant to reveal it. Then ask the audience to fill an empathy map for the poll problem they chose earlier. This is a great small-group micro-activity.', html:`
<div class="wrap">
  <div class="kicker"><span class="dot"></span> Tool · Interactive</div>
  <h2>The Empathy Map <span style="font-size:.5em;color:var(--muted)">— tap each quadrant 👆</span></h2>
  <p class="lead">A simple canvas to capture what a user experiences.</p>
  <div class="emap fade-seq" id="emap">
    <div class="equad"><h3>🗣️ Says</h3><span class="hintx">tap to reveal</span><div class="body"><p>Their actual quotes. <em>"I never know when the next bus is coming."</em></p></div></div>
    <div class="equad"><h3>🤔 Thinks</h3><span class="hintx">tap to reveal</span><div class="body"><p>Beliefs &amp; worries they may not voice. <em>"Am I going to be late again?"</em></p></div></div>
    <div class="equad"><h3>🏃 Does</h3><span class="hintx">tap to reveal</span><div class="body"><p>Observable actions. <em>Checks 3 different apps, leaves 20 min early "just in case."</em></p></div></div>
    <div class="equad"><h3>❤️ Feels</h3><span class="hintx">tap to reveal</span><div class="body"><p>Emotions. <em>Anxious, frustrated, powerless.</em></p></div></div>
  </div>
</div>`},

/* ============ P2: DEFINE ============ */
{theme:'p2', notes:'Define = synthesis. A good problem statement is human, specific, and solution-free. Contrast a bad vs good statement.', html:`
<div class="wrap">
  <div class="kicker"><span class="dot"></span> Stage 2 · Define</div>
  <h2>Frame the <span class="grad">right</span> problem</h2>
  <div class="two">
    <div class="fade-seq">
      <p class="lead">Turn a pile of research into one sharp, human problem statement — the <strong>Point of View (POV)</strong>.</p>
      <p style="margin-top:14px"><strong>Formula:</strong></p>
      <div class="card" style="margin-top:8px"><p style="color:#e8ebff"><span class="grad">[User]</span> needs a way to <span class="grad">[need]</span> because <span class="grad">[surprising insight]</span>.</p></div>
    </div>
    <div class="fade-seq">
      <div class="card" style="border-color:var(--bad)"><p>❌ <strong>Too broad:</strong> "We need a better bus app."</p></div>
      <div class="card" style="margin-top:12px;border-color:var(--good)"><p>✅ <strong>Sharp POV:</strong> "A student commuter needs to <em>trust</em> arrival times because uncertainty makes her leave far too early and lose study time."</p></div>
    </div>
  </div>
</div>`},

/* ============ P2: HMW BUILDER (interactive) ============ */
{theme:'p2', notes:'Interactive: change the dropdowns to co-create a "How Might We" question with the audience. HMW questions open up ideation — not too broad, not too narrow. Hand over to Presenter 3 for ideation.', html:`
<div class="wrap">
  <div class="kicker"><span class="dot"></span> Interactive · Build a "How Might We"</div>
  <h2>Turn the problem into an opportunity</h2>
  <p class="lead">"How Might We" (HMW) questions reframe problems as invitations to innovate. Mix &amp; match 👇</p>
  <div class="builder" id="hmw">
    <span>How might we help a</span>
    <select id="hmwWho">
      <option>student commuter</option>
      <option>first-year student</option>
      <option>busy parent</option>
      <option>cafeteria staff member</option>
    </select>
    <span>to</span>
    <select id="hmwWhat">
      <option>feel confident about arrival times</option>
      <option>learn without getting bored</option>
      <option>save time in queues</option>
      <option>enjoy using the app</option>
    </select>
    <span>so that</span>
    <select id="hmwWhy">
      <option>they can focus on studying</option>
      <option>they feel less stressed</option>
      <option>their day runs smoothly</option>
      <option>they actually come back</option>
    </select>
    <span>?</span>
  </div>
  <p class="quizmsg" id="hmwMsg">✨ Tip: a good HMW is broad enough for many ideas, but focused enough to start.</p>
</div>`},

/* ============ P3 DIVIDER ============ */
{theme:'p3', notes:'Presenter 3. Energy UP — this is the fun, creative, hands-on part. From ideas to something you can touch.', html:`
<div class="wrap divider fade-seq">
  <div class="bignum">03</div>
  <div class="kicker"><span class="dot"></span> Presenter 3</div>
  <h1>Ideate · Prototype · Test</h1>
  <p class="lead" style="max-width:660px;margin-top:14px">From wild ideas to something you can <span class="grad">actually touch</span> — fast.</p>
</div>`},

/* ============ P3: IDEATE ============ */
{theme:'p3', notes:'Ideate = quantity over quality first. Rule #1: defer judgment. Introduce techniques. "Go for volume — you can be brilliant later."', html:`
<div class="wrap">
  <div class="kicker"><span class="dot"></span> Stage 3 · Ideate</div>
  <h2>Go wide before you go deep 💡</h2>
  <p class="lead">Generate <strong>lots</strong> of ideas. Defer judgment. The wild ones often lead to the best ones.</p>
  <div class="grid g4 fade-seq" style="margin-top:16px">
    <div class="card"><span class="ic">🧠</span><h3>Brainstorm</h3><p>No bad ideas. Build on others with "yes, and…"</p></div>
    <div class="card"><span class="ic">✏️</span><h3>Crazy 8s</h3><p>8 ideas in 8 minutes. Speed kills your inner critic.</p></div>
    <div class="card"><span class="ic">🔄</span><h3>SCAMPER</h3><p>Substitute, Combine, Adapt, Modify, Put to use, Eliminate, Reverse.</p></div>
    <div class="card"><span class="ic">🎭</span><h3>Worst idea</h3><p>Brainstorm terrible ideas to unlock creativity &amp; laughter.</p></div>
  </div>
</div>`},

/* ============ P3: CRAZY 8s TIMER (interactive) ============ */
{theme:'p3', notes:'Interactive activity: hand out paper. Everyone sketches 8 ideas for the poll problem in the time shown. Start the timer live. Keep it playful — stick figures welcome!', html:`
<div class="wrap" style="text-align:center">
  <div class="kicker" style="justify-content:center"><span class="dot"></span> Live Activity · Crazy 8s</div>
  <h2>Everyone grab a pen ✏️</h2>
  <p class="lead">Fold a paper into 8 boxes. Sketch <strong>8 different ideas</strong> for our chosen problem — one per box. Ugly sketches encouraged!</p>
  <div class="timerwrap">
    <div class="timer" id="timer">04:00</div>
    <div class="timerbtns">
      <button class="tbtn primary" id="tStart">▶ Start</button>
      <button class="tbtn" id="tPause">⏸ Pause</button>
      <button class="tbtn" id="tReset">↺ Reset</button>
      <button class="tbtn" id="tMode">⏱ 1 min</button>
    </div>
    <p class="quizmsg" id="timerMsg">Ready when you are — hit Start!</p>
  </div>
</div>`},

/* ============ P3: PROTOTYPE ============ */
{theme:'p3', notes:'Prototype = make it real, cheaply. A prototype is anything a user can react to: a paper screen, a role-play, a cardboard model. "If a picture is worth 1000 words, a prototype is worth 1000 meetings."', html:`
<div class="wrap">
  <div class="kicker"><span class="dot"></span> Stage 4 · Prototype</div>
  <h2>Make it real — cheaply &amp; fast 🧩</h2>
  <div class="two">
    <div class="fade-seq">
      <p class="lead">A prototype is <strong>anything a user can react to.</strong> The goal isn't perfection — it's <span class="grad">learning</span>.</p>
      <ul class="clean">
        <li><strong>Low fidelity:</strong> paper sketches, sticky notes, cardboard</li>
        <li><strong>Role-play:</strong> act out a service experience</li>
        <li><strong>Wizard of Oz:</strong> fake the tech, real experience behind the curtain</li>
      </ul>
    </div>
    <div class="card fade-seq" style="background:linear-gradient(160deg,rgba(52,211,153,.2),rgba(163,230,53,.12))">
      <p class="quote" style="font-size:26px">"If a picture is worth 1,000 words, a <span class="grad">prototype</span> is worth 1,000 meetings."</p>
      <p class="cite">— A favorite saying at IDEO (paraphrased)</p>
    </div>
  </div>
</div>`},

/* ============ P3: IDEO CART EXAMPLE ============ */
{theme:'p3', notes:'Classic story: IDEO was filmed by ABC Nightline redesigning the shopping cart in just 5 days — a legendary demonstration of the full process, especially rapid prototyping.', html:`
<div class="wrap">
  <div class="kicker"><span class="dot"></span> Legendary Example</div>
  <h2>The shopping cart in 5 days 🛒</h2>
  <div class="case">
    <div class="fade-seq">
      <p class="lead">A design firm was challenged on national TV to redesign the humble shopping cart in just <strong>five days</strong>.</p>
      <ul class="clean">
        <li>They <strong>observed</strong> shoppers &amp; talked to staff (empathize)</li>
        <li>Found real problems: theft, child safety, awkward steering</li>
        <li><strong>Prototyped</strong> fast — modular baskets, kid-friendly seats, better wheels</li>
        <li>Proved a diverse team + process beats lone "genius"</li>
      </ul>
    </div>
    <div class="card fade-seq" style="text-align:center;background:linear-gradient(160deg,rgba(52,211,153,.2),rgba(163,230,53,.12))">
      <div class="casebadge">🛒⚡</div>
      <p class="lead" style="margin-top:10px;color:#eaffe9">5 days · 1 team · a total rethink of an everyday object.</p>
    </div>
  </div>
</div>`},

/* ============ P3: TEST ============ */
{theme:'p3', notes:'Test = show it to real users and shut up. Watch, do not defend. Feedback fuels the next loop. Emphasize iteration — hand to Presenter 4 for real-world impact.', html:`
<div class="wrap">
  <div class="kicker"><span class="dot"></span> Stage 5 · Test</div>
  <h2>Show, watch, learn, repeat 🧪</h2>
  <div class="grid g3 fade-seq" style="margin-top:12px">
    <div class="card"><span class="ic">👥</span><h3>Put it in front of users</h3><p>Real people, real context. Don't explain it — let them try.</p></div>
    <div class="card"><span class="ic">🤐</span><h3>Listen, don't defend</h3><p>Their confusion is a gift. Take notes, resist the urge to justify.</p></div>
    <div class="card"><span class="ic">🔁</span><h3>Iterate</h3><p>Feed insights back in. Refine or pivot. Repeat until it clicks.</p></div>
  </div>
  <div class="card fade-seq" style="margin-top:18px;background:linear-gradient(160deg,rgba(52,211,153,.16),rgba(163,230,53,.1))">
    <p class="lead" style="color:#eaffe9">🔑 Testing isn't the end — it's the <strong>fuel for the next loop.</strong> Great products are never "finished."</p>
  </div>
</div>`},

/* ============ P4 DIVIDER ============ */
{theme:'p4', notes:'Presenter 4 — the finale. Bring the energy home with famous stories, then run the quiz and group challenge. This is where it all clicks for the audience.', html:`
<div class="wrap divider fade-seq">
  <div class="bignum">04</div>
  <div class="kicker"><span class="dot"></span> Presenter 4</div>
  <h1>Design Thinking in the Real World</h1>
  <p class="lead" style="max-width:680px;margin-top:14px">Billion-dollar ideas that started with <span class="grad">empathy</span> — plus a challenge for you.</p>
</div>`},

/* ============ P4: AIRBNB ============ */
{theme:'p4', notes:'Airbnb was nearly dead. The founders noticed listings had terrible photos. They flew to New York, photographed homes themselves (empathy + action). Revenue doubled. Lesson: sometimes the fix does not scale at first — but the insight does.', html:`
<div class="wrap">
  <div class="kicker"><span class="dot"></span> Case Study · Airbnb</div>
  <h2>The photos that saved a company 📸</h2>
  <div class="case">
    <div class="fade-seq">
      <p class="lead">Early Airbnb was almost broke. Data couldn't explain <strong>why nobody booked.</strong></p>
      <ul class="clean">
        <li>Founders visited hosts in person — pure <strong>empathy</strong></li>
        <li>Insight: listing photos were <strong>dark &amp; unappealing</strong></li>
        <li>They grabbed a camera and shot beautiful photos themselves</li>
        <li>Weekly revenue <strong>roughly doubled</strong> — the turning point</li>
      </ul>
    </div>
    <div class="card fade-seq" style="text-align:center;background:linear-gradient(160deg,rgba(245,158,11,.2),rgba(244,63,94,.14))">
      <div class="casebadge">🏠✨</div>
      <p class="lead" style="margin-top:10px;color:#fff0e6">"Do things that don't scale" — talk to users, in person, first.</p>
    </div>
  </div>
</div>`},

/* ============ P4: GE MRI ============ */
{theme:'p4', notes:'Doug Dietz at GE saw children terrified of his MRI machine — some needed sedation. Through empathy + prototyping he created the "Adventure Series" turning scans into pirate/space adventures. Sedation rates dropped, satisfaction soared. The emotional peak of the talk.', html:`
<div class="wrap">
  <div class="kicker"><span class="dot"></span> Case Study · GE Healthcare</div>
  <h2>Turning a scary MRI into an adventure 🚀</h2>
  <div class="case">
    <div class="fade-seq">
      <p class="lead">An engineer watched a <strong>child cry in terror</strong> before his award-winning MRI scanner. Many kids needed sedation just to hold still.</p>
      <ul class="clean">
        <li>He empathized deeply with young patients &amp; families</li>
        <li>Redesigned the room as a <strong>pirate ship / space adventure</strong></li>
        <li>"Hold still so we can sail past the pirates!" 🏴‍☠️</li>
        <li>Fewer sedations, happier kids, higher satisfaction</li>
      </ul>
    </div>
    <div class="card fade-seq" style="text-align:center;background:linear-gradient(160deg,rgba(245,158,11,.2),rgba(244,63,94,.14))">
      <div class="casebadge">🏴‍☠️🧲</div>
      <p class="lead" style="margin-top:10px;color:#fff0e6">Same machine. Same physics. A <strong>completely human</strong> experience.</p>
    </div>
  </div>
</div>`},

/* ============ P4: MORE EXAMPLES GRID ============ */
{theme:'p4', notes:'Rapid-fire more examples to show breadth: banking, tech, and that students can apply it anywhere — clubs, projects, startups, even studying.', html:`
<div class="wrap">
  <div class="kicker"><span class="dot"></span> It's Everywhere</div>
  <h2>More wins from human-centered design</h2>
  <div class="grid g2 fade-seq" style="margin-top:10px">
    <div class="card"><span class="ic">🏦</span><h3>Bank of America — "Keep the Change"</h3><p>Watching how families struggle to save led to auto-rounding purchases into savings. Millions of new accounts.</p></div>
    <div class="card"><span class="ic">🍎</span><h3>Apple</h3><p>Obsessive focus on how products <em>feel</em> to use — simplicity as empathy at scale.</p></div>
    <div class="card"><span class="ic">🎓</span><h3>You, as a student</h3><p>Club events, group projects, a startup idea, even a better way to revise — DT works at any scale.</p></div>
    <div class="card"><span class="ic">🌱</span><h3>Social impact</h3><p>Affordable healthcare, clean water, education tools — designed <em>with</em> communities, not <em>for</em> them.</p></div>
  </div>
</div>`},

/* ============ P4: QUIZ (interactive) ============ */
{theme:'p4', notes:'Run the knowledge-check quiz. Read each question aloud, let the room shout answers, then click. Celebrate the score at the end. This proves they learned.', html:`
<div class="wrap">
  <div class="kicker"><span class="dot"></span> Knowledge Check · Interactive</div>
  <h2>Quick quiz — how well were you listening? 🧠</h2>
  <div class="quiz" id="quiz">
    <div class="quizq" id="qText"></div>
    <div class="quizopts" id="qOpts"></div>
    <div class="quizfoot">
      <span class="score" id="qScore">Score: 0 / 0</span>
      <button class="navbtn" id="qNext" style="display:none">Next question ›</button>
    </div>
    <p class="quizmsg" id="qMsg"></p>
  </div>
</div>`},

/* ============ P4: GROUP CHALLENGE ============ */
{theme:'p4', notes:'The live group challenge. Split into teams. Give them 10 minutes and the mini-brief. Walk the room. This is the hands-on climax — let a team or two share.', html:`
<div class="wrap">
  <div class="kicker"><span class="dot"></span> Final Activity · Group Challenge</div>
  <h2>Design in 10 minutes ⏱️</h2>
  <p class="lead">In small teams, run a mini design sprint on this brief:</p>
  <div class="card fade-seq" style="margin-top:12px;background:linear-gradient(160deg,rgba(245,158,11,.16),rgba(244,63,94,.1))">
    <h3 style="color:#fff0e6">🎯 Brief: "Redesign the first day of college for a nervous new student."</h3>
  </div>
  <div class="grid g5 fade-seq" style="margin-top:16px">
    <div class="jstep"><div class="n">2 min</div><h3>❤️ Empathize</h3><p>What does a nervous fresher feel?</p></div>
    <div class="jstep"><div class="n">1 min</div><h3>🎯 Define</h3><p>Write one HMW.</p></div>
    <div class="jstep"><div class="n">3 min</div><h3>💡 Ideate</h3><p>Crazy 8s — go wild.</p></div>
    <div class="jstep"><div class="n">3 min</div><h3>🧩 Prototype</h3><p>Sketch your best idea.</p></div>
    <div class="jstep"><div class="n">1 min</div><h3>🧪 Pitch</h3><p>30-sec share-out!</p></div>
  </div>
</div>`},

/* ============ P4: KEY TAKEAWAYS ============ */
{theme:'p4', notes:'Summarize the 4 sections into memorable takeaways before closing. One line each — let it land.', html:`
<div class="wrap">
  <div class="kicker"><span class="dot"></span> Remember This</div>
  <h2>4 things to take home</h2>
  <div class="grid g2 fade-seq" style="margin-top:10px">
    <div class="card"><span class="ic">❤️</span><h3>Start with people</h3><p>Empathy first. Fall in love with the problem, not your solution.</p></div>
    <div class="card"><span class="ic">🎯</span><h3>Frame it right</h3><p>A well-defined problem is half-solved. Use "How Might We".</p></div>
    <div class="card"><span class="ic">🏃</span><h3>Build to think</h3><p>Prototype fast &amp; cheap. Show, don't just tell.</p></div>
    <div class="card"><span class="ic">🔁</span><h3>Never stop looping</h3><p>Test, learn, iterate. Progress over perfection.</p></div>
  </div>
</div>`},

/* ============ THANK YOU ============ */
{theme:'end', notes:'Close as a team of 4 — thank the audience, invite questions. Great job! You can loop back to any interactive slide during Q&A.', html:`
<div class="wrap fade-seq" style="text-align:center">
  <div class="kicker" style="justify-content:center"><span class="dot"></span> Thank You</div>
  <h1>Now go <span class="grad">design</span> something. 🚀</h1>
  <p class="lead" style="max-width:640px;margin:16px auto 0">Empathy · Define · Ideate · Prototype · Test — the loop that turns problems into possibilities.</p>
  <div class="avatar-row">
    <div class="pcard"><div class="av" style="background:linear-gradient(135deg,#7c5cff,#22d3ee)">1</div><h3>Foundations</h3></div>
    <div class="pcard"><div class="av" style="background:linear-gradient(135deg,#f472b6,#fb923c)">2</div><h3>Empathize &amp; Define</h3></div>
    <div class="pcard"><div class="av" style="background:linear-gradient(135deg,#34d399,#a3e635)">3</div><h3>Ideate·Proto·Test</h3></div>
    <div class="pcard"><div class="av" style="background:linear-gradient(135deg,#f59e0b,#f43f5e)">4</div><h3>Real World</h3></div>
  </div>
  <p style="margin-top:26px;font-size:20px;font-weight:700">Questions? Let's talk 💬</p>
</div>`}

];

/* ============================================================
   QUIZ DATA
   ============================================================ */
const QUIZ = [
  {q:'What is the FIRST stage of the design thinking process?', opts:['Prototype','Empathize','Test','Ideate'], a:1,
   ok:'Exactly! Everything starts with empathy.', no:'Not quite — it always begins with Empathize.'},
  {q:'During Ideation, the golden rule is to…', opts:['Pick the best idea immediately','Defer judgment & go for quantity','Only allow realistic ideas','Work silently and alone'], a:1,
   ok:'Yes! Quantity first, judgment later.', no:'Nope — defer judgment and go for volume of ideas.'},
  {q:'A prototype should mainly be…', opts:['Polished & final','Expensive & detailed','Quick, cheap & testable','Kept secret from users'], a:2,
   ok:'Right! Fast and cheap so you can learn.', no:'Actually it should be quick, cheap and testable.'},
  {q:'"How Might We" questions are used to…', opts:['Reframe problems as opportunities','Write the final report','Choose a business model','Reject bad ideas'], a:0,
   ok:'Correct! HMW opens up ideation.', no:'HMW questions reframe problems as opportunities.'},
  {q:'The design thinking process is best described as…', opts:['A strict one-way checklist','A non-linear, iterative loop','A single brainstorming session','Only for professional designers'], a:1,
   ok:'Perfect — it loops and iterates.', no:'It is a non-linear, iterative loop — not a straight line.'}
];

/* ============================================================
   ENGINE
   ============================================================ */
(function(){
  const deck = document.getElementById('deck');
  const root = document.documentElement;
  let current = 0;

  // Build slides
  SLIDES.forEach((s,i)=>{
    const el = document.createElement('section');
    el.className = 'slide';
    el.dataset.index = i;
    el.dataset.theme = s.theme;
    el.innerHTML = s.html;
    deck.appendChild(el);
  });
  const slides = Array.from(deck.querySelectorAll('.slide'));

  const progress = document.getElementById('progress');
  const counter = document.getElementById('counter');
  const pName = document.getElementById('presenterName');
  const pTopic = document.getElementById('presenterTopic');
  const notes = document.getElementById('notes');
  const notesText = document.getElementById('notesText');

  function applyTheme(theme){
    const t = THEMES[theme] || THEMES.intro;
    root.style.setProperty('--accent', t.accent);
    root.style.setProperty('--accent2', t.accent2);
  }

  function show(n, dir){
    n = Math.max(0, Math.min(slides.length-1, n));
    if(n===current && slides[current].classList.contains('active')) { /* still refresh */ }
    slides.forEach(s=>s.classList.remove('active'));
    current = n;
    const s = slides[current];
    s.classList.add('active');
    // restart fade-seq animations
    s.querySelectorAll('.fade-seq').forEach(fs=>{
      fs.querySelectorAll(':scope > *').forEach(c=>{c.style.animation='none'; void c.offsetWidth; c.style.animation='';});
    });
    applyTheme(SLIDES[current].theme);
    const meta = PRESENTERS[SLIDES[current].theme] || PRESENTERS.intro;
    pName.textContent = meta.name;
    pTopic.textContent = meta.topic ? '· '+meta.topic : '';
    progress.style.width = ((current)/(slides.length-1)*100)+'%';
    counter.textContent = (current+1)+' / '+slides.length;
    notesText.textContent = SLIDES[current].notes || '—';
    location.hash = 's'+(current+1);
  }

  function next(){ if(current<slides.length-1) show(current+1); }
  function prev(){ if(current>0) show(current-1); }

  document.getElementById('nextBtn').onclick = next;
  document.getElementById('prevBtn').onclick = prev;

  // click to advance (ignore interactive controls)
  deck.addEventListener('click', e=>{
    if(document.body.classList.contains('overview')) return;
    if(e.target.closest('button, select, .flip, .equad, .qopt, a, input')) return;
    // right 65% => next, left => prev
    const x = e.clientX / window.innerWidth;
    if(x > 0.35) next(); else prev();
  });

  // keyboard
  document.addEventListener('keydown', e=>{
    if(['ArrowRight','ArrowDown','PageDown',' '].includes(e.key)){e.preventDefault(); next();}
    else if(['ArrowLeft','ArrowUp','PageUp'].includes(e.key)){e.preventDefault(); prev();}
    else if(e.key==='Home'){show(0);}
    else if(e.key==='End'){show(slides.length-1);}
    else if(e.key.toLowerCase()==='f'){toggleFs();}
    else if(e.key.toLowerCase()==='o'){toggleOverview();}
    else if(e.key.toLowerCase()==='n'){toggleNotes();}
    else if(!isNaN(parseInt(e.key)) && e.key!=='0'){ /* jump not enabled to keep simple */ }
  });

  // Fullscreen
  function toggleFs(){
    if(!document.fullscreenElement){ document.documentElement.requestFullscreen&&document.documentElement.requestFullscreen(); }
    else { document.exitFullscreen&&document.exitFullscreen(); }
  }
  document.getElementById('fsBtn').onclick = toggleFs;

  // Notes
  function toggleNotes(){ notes.classList.toggle('show'); }
  document.getElementById('notesBtn').onclick = toggleNotes;

  // Overview
  function toggleOverview(){
    document.body.classList.toggle('overview');
    if(document.body.classList.contains('overview')){
      slides.forEach(s=>s.classList.add('active'));
    } else {
      slides.forEach(s=>s.classList.remove('active'));
      show(current);
    }
  }
  document.getElementById('gridBtn').onclick = toggleOverview;
  // click a slide in overview to jump
  slides.forEach((s,i)=> s.addEventListener('click', ()=>{
    if(document.body.classList.contains('overview')){ document.body.classList.remove('overview'); slides.forEach(x=>x.classList.remove('active')); show(i); }
  }));

  /* ---------- Interactivity ---------- */

  // Flip cards
  deck.addEventListener('click', e=>{
    const flip = e.target.closest('.flip');
    if(flip && !document.body.classList.contains('overview')) flip.classList.toggle('flipped');
  });

  // Empathy map quadrants
  deck.addEventListener('click', e=>{
    const q = e.target.closest('.equad');
    if(q && !document.body.classList.contains('overview')) q.classList.toggle('open');
  });

  // Poll
  deck.addEventListener('click', e=>{
    const btn = e.target.closest('.poll button');
    if(!btn) return;
    const poll = btn.closest('.poll');
    if(poll.classList.contains('voted')) return;
    poll.classList.add('voted');
    const btns = Array.from(poll.querySelectorAll('button'));
    // add the user's vote weight to their choice
    const weights = btns.map(b=>parseInt(b.dataset.w));
    const idx = btns.indexOf(btn); weights[idx]+=1;
    const total = weights.reduce((a,b)=>a+b,0);
    btns.forEach((b,i)=>{
      const pct = Math.round(weights[i]/total*100);
      b.querySelector('.bar').style.width = pct+'%';
      b.querySelector('.pct').textContent = pct+'%';
    });
    btn.classList.add('chosen');
    const msg = document.getElementById('pollMsg');
    if(msg) msg.textContent = '👍 Thanks for voting! (Live results simulated for the demo.) We\'ll design-think a problem like this next.';
  });

  // HMW builder — live sentence feedback
  deck.addEventListener('change', e=>{
    if(e.target.closest('#hmw')){
      const msg = document.getElementById('hmwMsg');
      if(msg) msg.textContent = '✅ Nice HMW! Read it aloud — does it spark at least 3 different ideas? If yes, it\'s ready for ideation.';
    }
  });

  /* ---------- Crazy 8s Timer ---------- */
  (function(){
    let total = 240, remaining = 240, tick=null, running=false;
    function fmt(s){ const m=Math.floor(s/60), ss=s%60; return String(m).padStart(2,'0')+':'+String(ss).padStart(2,'0'); }
    function render(){
      const el=document.getElementById('timer'); if(!el) return;
      el.textContent=fmt(remaining);
      el.classList.toggle('warn', remaining<=30 && remaining>0);
    }
    function start(){
      if(running) return; running=true;
      const msg=document.getElementById('timerMsg'); if(msg) msg.textContent='⏳ Go! Sketch fast — don\'t overthink it.';
      tick=setInterval(()=>{
        remaining--; render();
        if(remaining<=0){ clearInterval(tick); running=false;
          const m=document.getElementById('timerMsg'); if(m) m.textContent='🎉 Pens down! Share your favorite idea with your neighbour.';
        }
      },1000);
    }
    function pause(){ running=false; if(tick) clearInterval(tick); const m=document.getElementById('timerMsg'); if(m&&remaining>0) m.textContent='⏸ Paused. Hit Start to resume.'; }
    function reset(){ pause(); remaining=total; render(); const m=document.getElementById('timerMsg'); if(m) m.textContent='Ready when you are — hit Start!'; }
    document.addEventListener('click', e=>{
      if(e.target.id==='tStart') start();
      else if(e.target.id==='tPause') pause();
      else if(e.target.id==='tReset') reset();
      else if(e.target.id==='tMode'){
        pause();
        total = total===240?60:240;
        remaining=total; render();
        e.target.textContent = total===240?'⏱ 1 min':'⏱ 4 min';
      }
    });
  })();

  /* ---------- Quiz ---------- */
  (function(){
    let qi=0, score=0, answered=false;
    function renderQ(){
      const qt=document.getElementById('qText'), qo=document.getElementById('qOpts'),
            sc=document.getElementById('qScore'), nx=document.getElementById('qNext'), mg=document.getElementById('qMsg');
      if(!qt) return;
      answered=false;
      const item=QUIZ[qi];
      qt.textContent = 'Q'+(qi+1)+'. '+item.q;
      qo.innerHTML='';
      const keys=['A','B','C','D'];
      item.opts.forEach((o,i)=>{
        const b=document.createElement('button');
        b.className='qopt'; b.innerHTML='<span class="k">'+keys[i]+'</span><span>'+o+'</span>';
        b.onclick=()=>choose(i,b);
        qo.appendChild(b);
      });
      sc.textContent='Score: '+score+' / '+QUIZ.length;
      nx.style.display='none'; mg.textContent='';
    }
    function choose(i,b){
      if(answered) return; answered=true;
      const item=QUIZ[qi];
      const opts=Array.from(document.querySelectorAll('#qOpts .qopt'));
      opts.forEach((o,idx)=>{ if(idx===item.a)o.classList.add('correct'); });
      const mg=document.getElementById('qMsg'), nx=document.getElementById('qNext'), sc=document.getElementById('qScore');
      if(i===item.a){ score++; mg.textContent='✅ '+item.ok; }
      else { b.classList.add('wrong'); mg.textContent='❌ '+item.no; }
      sc.textContent='Score: '+score+' / '+QUIZ.length;
      if(qi<QUIZ.length-1){ nx.style.display='inline-block'; nx.textContent='Next question ›'; }
      else { nx.style.display='inline-block'; nx.textContent='See result ↺';
        setTimeout(()=>{ mg.textContent = '🏆 Final score: '+score+' / '+QUIZ.length+' — '+verdict(score); },50);
      }
    }
    function verdict(s){
      const p=s/QUIZ.length;
      if(p===1) return 'Design Thinking master! 🌟';
      if(p>=0.6) return 'Great listening! 👏';
      return 'Loop back and iterate — just like DT! 🔁';
    }
    document.addEventListener('click', e=>{
      if(e.target.id==='qNext'){
        if(qi<QUIZ.length-1){ qi++; renderQ(); }
        else { qi=0; score=0; renderQ(); }
      }
    });
    // render when quiz slide first appears
    const obs=new MutationObserver(()=>{ const q=document.getElementById('qText'); if(q && !q.textContent){ renderQ(); } });
    obs.observe(deck,{subtree:true,attributes:true,attributeFilter:['class']});
    // also try initial
    setTimeout(renderQ, 300);
  })();

  // init from hash
  const h = location.hash.match(/s(\d+)/);
  show(h ? parseInt(h[1])-1 : 0);
})();
