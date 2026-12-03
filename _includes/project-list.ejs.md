```{=html}
<% for (const item of items) { %>
<article class="project">
          <div class="project-title">
            <span class="project-number" aria-hidden="true">01</span>
            <h2><a href="<%- item.path %>">Building an injury-proof Cubs pitching staff</a></h2>
            <p class="meta">INEG 26103 · Intro to Operations Research<br>Fall 2026<br>Team project with Sam Brown</p>
            <span class="status"><span aria-hidden="true"></span> Complete</span>
          </div>
          <div>
            <p>Roster decisions often assume a healthy season. Our team built a two-stage stochastic integer program to select the Chicago Cubs’ 2027 pitching staff from the current roster and 53 free agents, then evaluated that roster across 200 simulated injury seasons.</p>
            <div class="results" aria-label="Project at a glance">
              <div><strong>200</strong><span>simulated seasons</span></div>
              <div><strong>$127M</strong><span>pitching budget</span></div>
              <div><strong>+0.92</strong><span>expected WAR*</span></div>
            </div>
            <p class="result-note">*Improvement over a roster selected assuming everyone stays healthy, evaluated under the same injury scenarios.</p>
            <dl class="model">
              <div><dt>Model</dt><dd>Choose pitchers within a budget, then assign innings to the players who are healthy in each scenario.</dd></div>
              <div><dt>Finding</dt><dd>Rotation depth matters: a sixth starter adds about one expected win at the same budget.</dd></div>
              <div><dt>Data</dt><dd>FanGraphs projections, contract predictions, and 162 historical injured-list stints.</dd></div>
            </dl>
            <ul class="tags" aria-label="Project tools and methods"><li>AMPL</li><li>CPLEX</li><li>Python</li><li>Stochastic programming</li><li>Monte Carlo simulation</li></ul>
            <a class="project-link" href="<%- item.path %>">Explore the full project <span aria-hidden="true">→</span></a>
          </div>
        </article>
<% } %>
```
