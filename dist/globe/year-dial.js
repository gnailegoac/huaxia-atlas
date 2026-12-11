(() => {
  'use strict';

  // The two years on either side of the era boundary occupy adjacent drum positions.
  const toPosition = year => year > 0 ? year - 1 : year;
  const toYear = position => position >= 0 ? position + 1 : position;
  const anglePerYear = .98;
  const springFrequency = 26;

  function element(tag, className) {
    const node = document.createElement(tag);
    node.className = className;
    return node;
  }

  window.createYearDial = (host, {min, max, onChange, eventsAt}) => {
    const face = element('div', 'dial-face');
    face.setAttribute('aria-hidden', 'true');
    const crown = element('span', 'dial-crown');
    crown.setAttribute('aria-hidden', 'true');
    host.classList.add('year-dial');
    host.replaceChildren(face, crown);

    const rows = new Map();
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    const first = toPosition(min), last = toPosition(max);
    let position, target, dragPosition = null, dragYear, velocity = 0, lastTime, timer = 0;

    function addRow(index) {
      const year = toYear(index);
      const row = element('div', 'dial-row');
      const events = eventsAt(year);
      const approximate = events.length > 0 && events.every(event => event.approximate);
      row.classList.toggle('dial-event', events.length > 0);
      const prefix = element('span', 'dial-era');
      const number = element('b', 'dial-number');
      const suffix = element('span', 'dial-unit');
      const digits = String(Math.abs(year));
      prefix.textContent = (approximate ? '约' : '') + (year < 0 ? '公元前' : '公元');
      number.textContent = digits;
      suffix.textContent = '年';
      row.style.setProperty('--digit-width', (.61 * digits.length).toFixed(2));
      row.classList.toggle('dial-long', digits.length >= 5);
      row.append(prefix, number, suffix);
      face.append(row);
      rows.set(index, row);
    }

    function paint() {
      const center = Math.round(position);
      // One year advances one ridge. Only the fractional turn affects its texture.
      crown.style.setProperty('--turn', (position - center).toFixed(4));
      const lower = Math.max(center - 2, first);
      const upper = Math.min(center + 2, last);
      for (const [index, row] of rows) {
        if ((index < lower || index > upper) && index !== target) {
          row.remove();
          rows.delete(index);
        }
      }
      for (let index = lower; index <= upper; index++) {
        if (!rows.has(index)) addRow(index);
      }
      if (!rows.has(target)) addRow(target);
      for (const [index, row] of rows) {
        const offset = index - position, distance = Math.abs(offset);
        row.hidden = distance >= 1.55;
        if (row.hidden) continue;

        // A cylindrical arc compresses vertical travel toward the opening's edges.
        // The softer angular foreshortening keeps neighbouring figures legible.
        const angle = offset * anglePerYear;
        const depth = Math.cos(angle);
        const size = .55 + .45 * depth * depth;
        row.style.setProperty('--travel', Math.sin(angle).toFixed(4));
        row.style.setProperty('--tilt', (-angle * .65).toFixed(4) + 'rad');
        row.style.setProperty('--size', size.toFixed(4));
        row.style.setProperty('--front-light', (100 * depth * depth).toFixed(1) + '%');
        row.style.opacity = Math.max(0,1 - .49 * distance ** 1.9).toFixed(3);
        const crossesEra = (index < 0) !== (target < 0);
        row.style.setProperty('--era-opacity', crossesEra ? 1 : Math.max(0, 1 - distance * 1.8).toFixed(3));
        row.style.setProperty('--unit-opacity', Math.max(0, 1 - distance * 1.8).toFixed(3));
      }
    }

    function animate(now) {
      const elapsed = Math.max(0,(now - lastTime) / 1000);
      lastTime = now;
      // Exact critically damped spring. Retargeting keeps position and velocity continuous.
      const displacement = position - target;
      const combined = velocity + springFrequency * displacement;
      const decay = Math.exp(-springFrequency * elapsed);
      position = target + (displacement + combined * elapsed) * decay;
      velocity = (velocity - springFrequency * combined * elapsed) * decay;
      if (reduced.matches || (Math.abs(target-position) < .002 && Math.abs(velocity) < .05)) {
        position = target;
        velocity = 0;
      }
      paint();
      timer = position === target && velocity === 0 ? 0 : requestAnimationFrame(animate);
    }

    function settle() {
      if (timer || position === target) return;
      lastTime = performance.now();
      timer = requestAnimationFrame(animate);
    }

    return {
      rollBy(years) {
        if (!years) return;
        cancelAnimationFrame(timer);
        timer = 0;
        velocity = 0;
        dragPosition = Math.min(last, Math.max(first, (dragPosition ?? target) + years));
        const nearest = Math.round(dragPosition);
        if (nearest !== (dragYear ?? target)) {
          dragYear=nearest;
          onChange(toYear(nearest));
        }
        if (nearest === target) {
          position = reduced.matches ? target : dragPosition;
          paint();
        }
      },
      release() {
        dragPosition = null;
        dragYear = undefined;
        settle();
      },
      setYear(year) {
        if (!Number.isInteger(year) || year === 0 || year < min || year > max) return;
        const next = toPosition(year);
        if (next === target) return;
        if (dragPosition !== null && Math.round(dragPosition) !== next) dragPosition = null;
        const previous = rows.get(target);
        if (previous) for (const child of previous.children) child.removeAttribute('id');
        const adjacent = dragPosition === null && Math.abs(next - target) === 1 && !reduced.matches;
        target = next;
        if (!adjacent) {
          cancelAnimationFrame(timer);
          timer = 0;
          position = reduced.matches ? target : (dragPosition ?? target);
          velocity = 0;
        }
        paint();
        const [prefix, number, suffix] = rows.get(target).children;
        prefix.id = 'prefix';
        number.id = 'year';
        suffix.id = 'suffix';
        if (adjacent) settle();
      }
    };
  };
})();
