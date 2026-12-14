"use client";

import { useEffect, useRef, useState } from "react";
import { Activity, Pause } from "lucide-react";
import { education } from "@/content/portfolio";

const reducedQuery = "(prefers-reduced-motion: reduce)";
const motionKey = "portfolio-motion";
const stages = ["hero", "work", "about", "skills", "experience", "services", "contact"];
const workIndex = stages.indexOf("work");
const educationIndex = stages.indexOf("experience");
const stops = stages.flatMap((id, stageIndex) => stageIndex === educationIndex
  ? education.years.map(({ year }) => ({ id: `education-${year}`, stageIndex }))
  : [{ id, stageIndex }]);
const firstEducationStop = stops.findIndex(({ stageIndex }) => stageIndex === educationIndex);
const lastEducationStop = firstEducationStop + education.years.length - 1;
const sculptureStops = stages.map((_, stageIndex) => stops.findIndex((stop) => stop.stageIndex === stageIndex));
const tailLengths = [190, 112, 44];
const sparkAngles = [0, 34, 82, 124, 170, 211, 252, 301, 334];
const projectVisibleRatio = .38;
const readingLine = .68;
type Point = { x: number; y: number };
type CardBounds = { left: number; right: number; top: number; bottom: number };
type Impact = { y: number; distance: number };
type Segment = { start: Point; end: Point; length: number; offset: number; impact: Impact; group: SVGGElement; core: SVGPathElement; tails: SVGPathElement[]; drawn: number };
const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value));

function distanceAtY(path: SVGPathElement, length: number, y: number) {
  let low = 0;
  let high = length;
  while (high - low > .05) {
    const middle = (low + high) / 2;
    if (path.getPointAtLength(middle).y < y) low = middle;
    else high = middle;
  }
  return (low + high) / 2;
}

function openingInitial(end: Point, gapWidth: number, mobile: boolean) {
  const width = Math.min(mobile ? 68 : 108, gapWidth - 16);
  const height = width * 1.12;
  const top = end.y - height * 1.34;
  const at = (x: number, y: number) => (end.x + x * width).toFixed(1) + " " + (top + y * height).toFixed(1);
  const leftJoin = at(-.29, .57);
  const rightJoin = at(.30, .55);

  // The head crosses the bar and doubles back before the right leg becomes the outgoing trail.
  return "M" + at(-.48, 1) + " L" + leftJoin + " L" + at(-.065, .065)
    + " Q" + at(-.038, 0) + " " + at(.018, 0) + " L" + at(.075, 0)
    + " L" + rightJoin + " L" + leftJoin + " L" + rightJoin + " L" + at(.49, 1)
    + " C" + at(.56, 1.17) + " " + at(.23, 1.27) + " " + at(0, 1.34);
}

function doodlePath(start: Point, end: Point, index: number, width: number, mobile: boolean, leadIn?: Point) {
  const rise = end.y - start.y;
  const drift = end.x - start.x;
  const swings = [1, -1, 1, -1, -1, 1, -1];
  const stroke = swings[index] * (mobile ? Math.min(51, width * .121) : Math.min(130, width * .103));
  const middleX = start.x + drift * .54 + stroke * .58;
  const middleY = start.y + rise * .53;
  const at = (x: number, y: number) => clamp(x, 13, width - 13).toFixed(1) + " " + y.toFixed(1);
  const move = leadIn ? "M" + at(leadIn.x, leadIn.y) + " L" : "M";
  return move + at(start.x, start.y)
    + " C" + at(start.x + stroke * .17, start.y + rise * .16)
    + " " + at(middleX + stroke * .44, start.y + rise * .24) + " " + at(middleX, middleY)
    + " C" + at(middleX - stroke * .42, start.y + rise * .73)
    + " " + at(end.x - stroke * .23, start.y + rise * .84) + " " + at(end.x, end.y);
}

function pathAroundCard(start: Point, end: Point, card: CardBounds, width: number, rightSide: boolean) {
  const side = rightSide ? 1 : -1;
  const edge = clamp((rightSide ? card.right : card.left) + side * 21, 12, width - 12);
  const bendY = Math.max(start.y, card.top - 37);
  const exitY = Math.min(end.y, card.bottom + 13);
  const rounded = clamp(edge + side * 35, 10, width - 10);
  const at = (x: number, y: number) => x.toFixed(1) + " " + y.toFixed(1);
  return "M" + at(start.x, start.y)
    + " C" + at(start.x + side * 19, start.y + (bendY - start.y) * .49)
    + " " + at(start.x - side * 26, bendY - 9) + " " + at(start.x + side * 12, bendY)
    + " C" + at(start.x + (edge - start.x) * .44, bendY + 19)
    + " " + at(edge - side * 12, card.top - 45) + " " + at(edge, card.top + 13)
    + " C" + at(rounded, card.top + (card.bottom - card.top) * .42)
    + " " + at(rounded, card.bottom - 36) + " " + at(edge, exitY)
    + " C" + at(edge - side * 27, exitY + (end.y - exitY) * .54)
    + " " + at(end.x + side * 77, end.y - 56) + " " + at(end.x, end.y);
}

function pathThroughBoard(start: Point, end: Point, laneX: number, enterY: number, exitY: number, curl: number) {
  const approach = enterY - start.y;
  const channel = exitY - enterY;
  const departure = end.y - exitY;
  const at = (x: number, y: number) => x.toFixed(1) + " " + y.toFixed(1);
  return "M" + at(start.x, start.y)
    + " C" + at(start.x + (laneX - start.x) * .4, start.y + approach * .40)
    + " " + at(laneX - 7, enterY - approach * .22) + " " + at(laneX, enterY)
    + " C" + at(laneX + 4, enterY + channel * .35) + " " + at(laneX - 4, exitY - channel * .27)
    + " " + at(laneX, exitY)
    + " C" + at(laneX + 5, exitY + departure * .34)
    + " " + at(end.x + curl, end.y - departure * .29)
    + " " + at(end.x, end.y);
}

export function HomeMotion() {
  const trace = useRef<SVGSVGElement>(null);
  const [enabled, setEnabled] = useState(true);
  const [systemReduced, setSystemReduced] = useState(false);
  const reduced = !enabled || systemReduced;

  useEffect(() => {
    const media = matchMedia(reducedQuery);
    const sync = () => setSystemReduced(media.matches);
    sync();
    let settingsFrame = 0;
    try {
      if (sessionStorage.getItem(motionKey) === "off") {
        settingsFrame = requestAnimationFrame(() => setEnabled(false));
      }
    } catch {}
    media.addEventListener("change", sync);
    return () => {
      media.removeEventListener("change", sync);
      cancelAnimationFrame(settingsFrame);
    };
  }, []);

  useEffect(() => {
    const svg = trace.current;
    const page = svg?.closest<HTMLElement>("[data-portfolio]");
    if (!svg || !page) return;

    const root = document.documentElement;
    const trail = svg;
    const wrapper = page;
    const inks = Array.from(svg.querySelectorAll<SVGGElement>("[data-segment]"));
    const impacts = Array.from(svg.querySelectorAll<SVGGElement>("[data-impact]"));
    const head = svg.querySelector<SVGGElement>("[data-trace-head]")!;
    const anchors = stops.map(({ id }) => page.querySelector<HTMLElement>('[data-trace-point="' + id + '"]')!);
    const chapters = stages.map((id) => page.querySelector<HTMLElement>('[data-stage="' + id + '"]')!);
    const arrivals = stops.map(({ id, stageIndex }) => stageIndex === educationIndex
      ? page.querySelector<HTMLElement>('[data-education-entry="' + id + '"]')!
      : chapters[stageIndex]);
    const workBoard = chapters[workIndex].querySelector<HTMLElement>(".work-grid")!;
    const projectCards = Array.from(chapters[workIndex].querySelectorAll<HTMLElement>("[data-project-motion]"));
    const visibleProjects = new Set<HTMLElement>();
    const narrow = matchMedia("(max-width: 760px)");
    let settingOff = false;
    try { settingOff = sessionStorage.getItem(motionKey) === "off"; } catch {}
    const staticMotion = reduced || settingOff || matchMedia(reducedQuery).matches;
    if (staticMotion) delete root.dataset.journey;
    const gated = !staticMotion && Boolean(root.dataset.journey);
    root.dataset.motion = staticMotion ? "off" : "on";
    wrapper.dataset.journeyReady = "yes";
    trail.dataset.ready = "no";
    head.style.visibility = "hidden";

    let segments: Segment[] = [];
    let sculptureDistances: number[] = [];
    let documentTop = 0;
    let routeLength = 0;
    let distance = 0;
    let target = 0;
    let previousTime = 0;
    let holdUntil = 0;
    let drawFrame = 0;
    let measureFrame = 0;
    let activationTimer = 0;
    let live = false;
    let disposed = false;

    function trackSculpture(step: number) {
      if (wrapper.dataset.sculptureStep !== String(step)) wrapper.dataset.sculptureStep = String(step);
      let progress = Math.max(step, 1);
      if (!staticMotion && step > 0 && step < sculptureDistances.length) {
        const checkpoint = sculptureDistances[step];
        const gap = checkpoint - sculptureDistances[step - 1];
        const lead = Math.max(1, Math.min(gap * .78, window.innerHeight * .86));
        const phase = clamp(1 - (checkpoint - distance) / lead, 0, .9999);
        const opening = step === 1 ? clamp(window.scrollY / (window.innerHeight * .2), 0, 1) : 1;
        progress = step + phase * opening;
      }
      const value = progress.toFixed(4);
      if (wrapper.dataset.sculptureProgress !== value) wrapper.dataset.sculptureProgress = value;
    }

    function canPlayImpact(index: number) {
      const screenY = segments[index].impact.y + documentTop - window.scrollY;
      const enabled = !staticMotion && (stops[index].stageIndex === educationIndex || (gated && Boolean(root.dataset.journey)));
      return enabled && screenY > 54 && screenY < window.innerHeight - 22;
    }

    function arrive(index: number) {
      if (arrivals[index].dataset.arrival) return;
      const { stageIndex } = stops[index];
      const animated = canPlayImpact(index);
      const arrival = animated ? "animated" : "settled";
      arrivals[index].dataset.arrival = arrival;
      if (!chapters[stageIndex].dataset.arrival) chapters[stageIndex].dataset.arrival = arrival;
      if (animated) impacts[index].dataset.hit = "yes";
      if (stageIndex === educationIndex && index < lastEducationStop) impacts[index + 1].dataset.armed = "yes";
      if (stageIndex === workIndex) revealVisibleProjects();
    }

    function revealVisibleProjects() {
      if (!chapters[workIndex].dataset.arrival) return;
      for (const card of visibleProjects) {
        card.dataset.projectArrival = "animated";
        projectObserver?.unobserve(card);
      }
      visibleProjects.clear();
    }

    function paint() {
      if (!segments.length) return;
      const readingY = staticMotion ? window.scrollY + window.innerHeight * readingLine - documentTop : Infinity;
      let sculptureStep = 0;
      let activeIndex = segments.length - 1;
      segments.forEach((segment, index) => {
        const local = clamp(distance - segment.offset, 0, segment.length);
        if (distance >= segment.impact.distance - 0.01) {
          arrive(index);
          if (readingY >= segment.impact.y) sculptureStep = stops[index].stageIndex + 1;
        }
        if (distance >= segment.offset && distance < segment.offset + segment.length) activeIndex = index;
        if (segment.drawn !== local) {
          segment.drawn = local;
          const drawn = local > 0.05 ? "yes" : "no";
          if (segment.group.dataset.drawn !== drawn) segment.group.dataset.drawn = drawn;
          segment.group.setAttribute("stroke-dashoffset", String(1 - local / segment.length));
        }
        segment.tails.forEach((tail, tailIndex) => {
          const start = clamp(distance - tailLengths[tailIndex] - segment.offset, 0, segment.length);
          const visible = local - start;
          if (visible > 0.4 && !staticMotion) {
            tail.setAttribute("stroke-dasharray", visible.toFixed(1) + " " + (segment.length + 1).toFixed(1));
            tail.setAttribute("stroke-dashoffset", (-start).toFixed(1));
            if (tail.getAttribute("visibility") !== "visible") tail.setAttribute("visibility", "visible");
          } else if (tail.getAttribute("visibility") !== "hidden") {
            tail.setAttribute("visibility", "hidden");
          }
        });
      });
      trackSculpture(sculptureStep);
      if (!staticMotion && distance > 0.1) {
        const active = segments[activeIndex];
        const stage = stages[stops[activeIndex].stageIndex];
        if (head.dataset.traceStage !== stage) head.dataset.traceStage = stage;
        const point = active.core.getPointAtLength(clamp(distance - active.offset, 0, active.length));
        head.setAttribute("transform", "translate(" + point.x.toFixed(1) + " " + point.y.toFixed(1) + ")");
        head.style.visibility = "visible";
      }
    }

    function tick(time: number) {
      drawFrame = 0;
      const delta = previousTime ? clamp(time - previousTime, 8, 42) : 16;
      previousTime = time;
      if (time >= holdUntil || target < distance) {
        const timeConstant = chapters[0].dataset.arrival ? 88 : 143;
        const next = distance + (target - distance) * (1 - Math.exp(-delta / timeConstant));
        const settled = Math.abs(target - next) < 0.8 ? target : next;
        const checkpoint = segments.findIndex((segment, index) => {
          const arrival = segment.impact.distance;
          return distance < arrival && settled >= arrival && !arrivals[index].dataset.arrival && canPlayImpact(index);
        });
        if (checkpoint >= 0) {
          distance = segments[checkpoint].impact.distance;
          holdUntil = time + (stops[checkpoint].stageIndex === educationIndex ? 750 : 240);
        } else {
          distance = settled;
        }
        paint();
      }
      if (distance !== target) drawFrame = requestAnimationFrame(tick);
      else previousTime = 0;
    }

    function followScroll() {
      if (!live || !segments.length) return;
      if (staticMotion) {
        distance = target = routeLength;
        paint();
        return;
      }
      const scroll = window.scrollY;
      const readingY = scroll + window.innerHeight * readingLine - documentTop;
      const first = segments[0];
      const segment = segments.find((item) => readingY <= item.end.y) ?? segments[segments.length - 1];
      const progress = clamp((readingY - segment.start.y) / Math.max(1, segment.end.y - segment.start.y), 0, 1);
      target = Math.max(first.length, segment.offset + segment.length * progress);
      if (gated && scroll < 5 && !chapters[0].dataset.arrival) target = first.length;
      if (Math.ceil(scroll + window.innerHeight) >= root.scrollHeight - 1) target = routeLength;
      if (!drawFrame) drawFrame = requestAnimationFrame(tick);
    }

    function measure() {
      measureFrame = 0;
      if (disposed || !live) return;
      const bounds = wrapper.getBoundingClientRect();
      documentTop = bounds.top + window.scrollY;
      const previousLength = routeLength;
      const mobile = narrow.matches;
      const checkpoints = anchors.map((anchor) => {
        const rect = anchor.getBoundingClientRect();
        return { x: rect.left - bounds.left + rect.width / 2, y: rect.top - bounds.top + rect.height / 2 };
      });
      const heroGapWidth = anchors[0].parentElement!.getBoundingClientRect().width;
      function clearance(first: string, last = first): CardBounds {
        const openingCard = wrapper.querySelector(first)!.getBoundingClientRect();
        const closingCard = wrapper.querySelector(last)!.getBoundingClientRect();
        return { left: Math.min(openingCard.left, closingCard.left) - bounds.left,
          right: Math.max(openingCard.right, closingCard.right) - bounds.left,
          top: openingCard.top - bounds.top, bottom: closingCard.bottom - bounds.top };
      }
      const board = workBoard.getBoundingClientRect();
      const skillsOrbit = wrapper.querySelector<HTMLElement>(".skills-orbit")!.getBoundingClientRect();
      const gapImpactY = (stage: string, desktopOffset: number) => {
        const gap = anchors[stops.findIndex(({ id }) => id === stage)].parentElement!.getBoundingClientRect();
        return gap.top - bounds.top + (mobile ? gap.height * .25 : desktopOffset);
      };
      // Use the nearby layout edges to place impacts on the existing curves.
      const impactY: Partial<Record<string, number>> = {
        work: board.top - bounds.top - (mobile ? 16 : 27),
        about: gapImpactY("about", 16),
        skills: skillsOrbit.top - bounds.top + skillsOrbit.height * .05,
        services: gapImpactY("services", 20),
      };
      const center = checkpoints[workIndex];
      const centerX = center.x + bounds.left;
      const centerY = center.y + bounds.top;
      const tiles = projectCards.map((card) => card.getBoundingClientRect());
      const exitBlock = tiles.find((tile) => tile.top > centerY && tile.left <= centerX && tile.right >= centerX);
      const leftEdge = exitBlock && Math.max(board.left - 20, ...tiles
        .filter((tile) => tile.bottom > centerY && tile.right <= exitBlock.left)
        .map((tile) => tile.right));
      const exitLane = exitBlock && leftEdge !== undefined ? (leftEdge + exitBlock.left) / 2 - bounds.left : center.x;
      const exitEntryY = exitBlock ? exitBlock.top - bounds.top - 12 : center.y + 20;
      const servicesClearance = mobile
        ? clearance("#services .service-card:nth-of-type(2)", "#services .service-card:last-child")
        : undefined;
      const servicesBottom = wrapper.querySelector(".services-grid")!.getBoundingClientRect().bottom - bounds.top;
      const educationBottom = arrivals[lastEducationStop].getBoundingClientRect().bottom - bounds.top;
      routeLength = 0;
      segments = checkpoints.map((end, index) => {
        const start = checkpoints[index - 1] ?? end;
        const { stageIndex, id } = stops[index];
        const previous = stages[stageIndex - 1];
        let path: string;
        if (id === "hero") {
          path = openingInitial(end, heroGapWidth, mobile);
        } else if (index > firstEducationStop && index <= lastEducationStop) {
          path = `M${start.x.toFixed(1)} ${start.y.toFixed(1)} L${end.x.toFixed(1)} ${end.y.toFixed(1)}`;
        } else if (stageIndex === workIndex) {
          path = pathThroughBoard(start, end, center.x, board.top - bounds.top - 14, center.y - 27, 0);
        } else if (previous === "work") {
          path = pathThroughBoard(start, end, exitLane, exitEntryY, board.bottom - bounds.top + 15, 25);
        } else if (previous === "services") {
          path = servicesClearance
            ? pathAroundCard(start, end, servicesClearance, bounds.width, true)
            : pathThroughBoard(start, end, start.x, start.y + 18, servicesBottom + 12, 0);
        } else if (previous === "experience") {
          const exit = { x: start.x, y: educationBottom + 12 };
          path = doodlePath(exit, end, stageIndex, bounds.width, mobile, start);
        } else {
          path = doodlePath(start, end, stageIndex, bounds.width, mobile);
        }
        const group = inks[index];
        const paths = Array.from(group.querySelectorAll<SVGPathElement>("path"));
        paths.forEach((node) => node.setAttribute("d", path));
        const length = Math.max(1, paths[0].getTotalLength());
        const targetY = impactY[id];
        const impactLength = targetY === undefined ? length : distanceAtY(paths[0], length, targetY);
        const point = targetY === undefined ? end : paths[0].getPointAtLength(impactLength);
        const impact: Impact = { y: point.y, distance: routeLength + impactLength };
        impacts[index].setAttribute("transform", "translate(" + point.x.toFixed(1) + " " + point.y.toFixed(1) + ")");
        const result = { start, end, length, offset: routeLength, impact, group, core: paths[0], drawn: -1,
          tails: paths.slice(-tailLengths.length) };
        routeLength += length;
        return result;
      });
      sculptureDistances = sculptureStops.map((index) => segments[index].impact.distance);
      if (previousLength) distance = clamp(distance / previousLength, 0, 1) * routeLength;
      followScroll();
      if (!previousLength && !gated && !staticMotion) {
        const first = segments[firstEducationStop];
        const last = segments[lastEducationStop];
        const inEducation = target >= first.impact.distance && target <= last.impact.distance;
        distance = inEducation ? first.offset : target;
        paint();
      }
    }

    function scheduleMeasure() {
      if (live && !measureFrame && !disposed) measureFrame = requestAnimationFrame(measure);
    }

    function activate() {
      if (live || disposed) return;
      live = true;
      trail.dataset.ready = "yes";
      measure();
    }

    function syncOpening() {
      window.clearTimeout(activationTimer);
      if (!gated || root.dataset.journey === "instant" || !root.dataset.journey) activate();
      else if (root.dataset.journey === "active" && !live) activationTimer = window.setTimeout(activate, 285);
    }

    const projectObserver = gated && typeof IntersectionObserver !== "undefined" ? new IntersectionObserver((entries) => {
      for (const entry of entries) {
        const card = entry.target as HTMLElement;
        if (card.dataset.projectArrival) continue;
        if (entry.intersectionRatio >= projectVisibleRatio) visibleProjects.add(card);
        else visibleProjects.delete(card);
      }
      revealVisibleProjects();
    }, { threshold: projectVisibleRatio }) : undefined;
    for (const card of projectCards) {
      if (projectObserver && !card.dataset.projectArrival) projectObserver.observe(card);
      else if (!card.dataset.projectArrival) card.dataset.projectArrival = "settled";
    }
    const opening = new MutationObserver(syncOpening);
    opening.observe(root, { attributes: true, attributeFilter: ["data-journey"] });
    const resize = new ResizeObserver(scheduleMeasure);
    resize.observe(wrapper);
    chapters.forEach((chapter) => resize.observe(chapter));
    window.addEventListener("resize", scheduleMeasure);
    window.addEventListener("scroll", followScroll, { passive: true });
    void document.fonts.ready.then(scheduleMeasure);
    syncOpening();

    return () => {
      disposed = true;
      opening.disconnect();
      resize.disconnect();
      projectObserver?.disconnect();
      window.removeEventListener("resize", scheduleMeasure);
      window.removeEventListener("scroll", followScroll);
      window.clearTimeout(activationTimer);
      cancelAnimationFrame(drawFrame);
      cancelAnimationFrame(measureFrame);
      queueMicrotask(() => {
        if (!wrapper.isConnected && !document.querySelector("[data-portfolio]")) {
          delete root.dataset.journey;
          delete root.dataset.motion;
        }
      });
    };
  }, [reduced]);

  function toggle() {
    const next = !enabled;
    setEnabled(next);
    try { sessionStorage.setItem(motionKey, next ? "on" : "off"); } catch {}
  }

  return (
    <>
      <svg ref={trace} className="page-trace" aria-hidden="true" fill="none">
        {stops.map(({ id }) => (
          <g key={id} data-segment={id} strokeDashoffset="1">
            <path className="trace-halo" data-trace-ink pathLength="1" strokeDasharray="1 1" />
            <path className="trace-glow" data-trace-ink pathLength="1" strokeDasharray="1 1" />
            <path className="trace-core" data-trace-ink pathLength="1" strokeDasharray="1 1" />
            {tailLengths.map((length, index) => <path key={length} className={"trace-tail tail-" + index} visibility="hidden" />)}
          </g>
        ))}
        {stops.map(({ id, stageIndex }, index) => (
          <g key={id} data-impact={id} data-education-impact={stageIndex === educationIndex ? "" : undefined}
            data-armed={index === firstEducationStop ? "yes" : undefined}>
            {(id === "work" || id === "skills") && <circle className="trace-marker-ring" />}
            <circle r="4" className="trace-checkpoint" />
            <circle r="13" className="impact-wash" />
            <circle r="10" className="impact-ring" />
            <circle r="12" className="impact-echo" />
            <g className="impact-sparks">
              {sparkAngles.map((angle, index) => (
                <path key={angle} d={index % 2 ? "M10 0H22" : "M12 0H28"} transform={"rotate(" + angle + ")"} />
              ))}
            </g>
          </g>
        ))}
        <g data-trace-head>
          <circle r="10" className="trace-head-halo" />
          <circle r="5" className="trace-head-glow" />
          <circle r="2.6" className="trace-head-core" />
        </g>
      </svg>
      <button className="motion-toggle" type="button" aria-label="Decorative motion" aria-pressed={!reduced}
        disabled={systemReduced} onClick={toggle} title={systemReduced ? "Motion reduced by your system preference" : "Toggle decorative motion"}>
        {reduced ? <Pause size={14} aria-hidden="true" /> : <Activity size={14} aria-hidden="true" />}
        <span>Motion {reduced ? "off" : "on"}</span>
      </button>
    </>
  );
}
