```{=html}
<% const orderedItems = [...items].sort((a,b) => Number(!String(a.path).includes('facility-layout')) - Number(!String(b.path).includes('facility-layout'))); %>
<% for (const item of orderedItems) { %>
<% if (String(item.path).includes('facility-layout')) { %>
<article class="project project-facility">
  <div class="project-title">
    <span class="project-number" aria-hidden="true">01</span>
    <h2><a href="<%- item.path %>">Facility layout and material flow</a></h2>
    <p class="meta">Facility Logistics · Fall 2026<br>RenewIT Recovery Center<br>Team design project</p>
    <span class="status"><span aria-hidden="true"></span> Complete</span>
  </div>
  <div>
    <figure class="project-preview">
      <a href="<%- item.path %>" aria-label="Explore the facility layout and heatmap project"><img src="assets/facility/layout-b.webp" alt="Alternative B facility layout showing departmental blocks, directional movement routes, and a relative traffic-conflict heatmap." loading="lazy" width="2800" height="1740"></a>
      <figcaption>Route and heatmap analysis makes proposed movement patterns and potential conflict areas visible.</figcaption>
    </figure>
    <p>For an electronics recovery facility, our team compared three layout concepts inside an existing building footprint. Route and heatmap analysis helped evaluate material flow, traffic interactions, and flexibility.</p>
    <p><strong>My contribution:</strong> I ranked route priorities from the movement data, researched equipment and access-space requirements, sized the departments, and developed the three layouts and their heatmaps.</p>
    <div class="results" aria-label="Facility project at a glance">
      <div><strong>134,400</strong><span>square-foot facility</span></div>
      <div><strong>3</strong><span>layout alternatives</span></div>
      <div><strong>−20.3%</strong><span>equipment load-distance*</span></div>
    </div>
    <p class="result-note">*Calculated reduction for proposed Alternative B against the common original layout baseline. Conceptual design results, not measured operating improvements.</p>
    <ul class="tags" aria-label="Facility project methods"><li>Facility layout</li><li>Heatmaps</li><li>From-to analysis</li><li>Load-distance analysis</li><li>Excel</li></ul>
    <a class="project-link" href="<%- item.path %>">Explore the facility study <span aria-hidden="true">→</span></a>
  </div>
</article>
<% } else if (String(item.path).includes('cubs-pitching')) { %>
<article class="project">
          <div class="project-title">
            <span class="project-number" aria-hidden="true">02</span>
            <h2><a href="<%- item.path %>">Building an injury-proof Cubs pitching staff</a></h2>
            <p class="meta">INEG 26103 · Intro to Operations Research<br>Fall 2026<br>Team project with Sam Brown</p>
            <span class="status"><span aria-hidden="true"></span> Complete</span>
          </div>
          <div>
            <p>Roster decisions often assume a healthy season. Our team built a two-stage stochastic integer program to select the Chicago Cubs’ 2027 pitching staff from the current roster and 53 free agents, then evaluated that roster across 200 simulated injury seasons.</p>
            <p><strong>My contribution:</strong> Sam and I shared the work roughly equally across research, data preparation, model development, checking results, and presenting the findings.</p>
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
<% } %>
```
