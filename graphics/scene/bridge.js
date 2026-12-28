// Dimensions are in model space. Y is up, X follows the span, Z crosses the deck.
// Batch all the fixed components into one mesh and one set of hairlines.
export function makeBridge(T, palette) {
  const bridge = new T.Group();
  const { ink, teal, red } = palette;
  const steel = "#658185",
    concrete = "#a7b8b8",
    ivory = "#e8edeb",
    graphite = "#34474b";
  const vertices = [],
    colors = [],
    lines = [],
    lineColors = [];
  const color = new T.Color();
  function face(a, b, c, d, tint) {
    color.set(tint);
    for (const p of [a, b, c, a, c, d]) {
      vertices.push(...p);
      colors.push(color.r, color.g, color.b);
    }
  }
  function line(a, b, tint = ink) {
    lines.push(...a, ...b);
    color.set(tint);
    for (let i = 0; i < 2; i++) lineColors.push(color.r, color.g, color.b);
  }
  function corners(x, y, z, w, d) {
    return [
      [x - w / 2, y, z - d / 2],
      [x - w / 2, y, z + d / 2],
      [x + w / 2, y, z + d / 2],
      [x + w / 2, y, z - d / 2],
    ];
  }
  function prism(lo, hi, tint) {
    face(...hi, tint);
    face(...lo.slice().reverse(), tint);
    for (let i = 0; i < 4; i++) {
      const j = (i + 1) % 4;
      face(lo[i], lo[j], hi[j], hi[i], tint);
    }
  }
  function box(x, y, z, w, h, d, tint) {
    prism(corners(x, y - h / 2, z, w, d), corners(x, y + h / 2, z, w, d), tint);
  }
  function cable(a, b, r, tint) {
    const u = new T.Vector3(...a),
      v = new T.Vector3(...b);
    const n = v.clone().sub(u).normalize();
    const right = new T.Vector3(-n.y, n.x, 0).normalize().multiplyScalar(r);
    const out = n.clone().cross(right);
    let p = u.clone().add(right),
      q = v.clone().add(right);
    for (let i = 1; i <= 5; i++) {
      const angle = (i * Math.PI * 2) / 5;
      const step = right
        .clone()
        .multiplyScalar(Math.cos(angle))
        .addScaledVector(out, Math.sin(angle));
      const s = u.clone().add(step),
        t = v.clone().add(step);
      face(p.toArray(), s.toArray(), t.toArray(), q.toArray(), tint);
      p = s;
      q = t;
    }
  }

  const road = -1.51,
    end = 9.28,
    tower = 3.56,
    top = 4.42,
    bed = -3.72;
  // Road slab, steel box girder, central divider, two service walks and crash rails.
  box(0, road - 0.18, 0, 2 * end, 0.26, 1.84, ink);
  box(0, road - 0.05, 0, 2 * end, 0.1, 2.18, graphite);
  box(0, road + 0.034, 0, 2 * end, 0.068, 0.065, concrete);
  for (const side of [-1, 1]) {
    for (const offset of [0.074, 0.792])
      box(0, road + 0.004, side * offset, end * 2, 0.008, 0.018, ivory);
    for (let i = -36; i <= 36; i++)
      box(i * 0.252, road + 0.005, side * 0.427, 0.138, 0.01, 0.014, ivory);
    box(0, road + 0.035, side * 0.951, end * 2, 0.082, 0.23, concrete);
    box(0, road + 0.104, side * 0.843, end * 2, 0.078, 0.043, ink);
    box(0, road - 0.054, side * 1.088, end * 2, 0.066, 0.03, ivory);
    box(0, road - 0.228, side * 0.93, end * 2, 0.06, 0.042, steel);
    for (const height of [0.128, 0.182])
      line(
        [-end, road + height, side * 1.066],
        [end, road + height, side * 1.066],
      );
    for (let i = -65; i <= 65; i++) {
      const x = i * 0.142;
      line([x, road + 0.074, side * 1.065], [x, road + 0.182, side * 1.065]);
      if (i % 2 === 0)
        box(x, road - 0.17, side * 0.991, 0.038, 0.16, 0.152, graphite);
    }
    // Expansion joints at the two ends of the suspended segment.
    for (let i = 0; i < 5; i++)
      box(
        side * (end - 0.067 - i * 0.093),
        road + 0.009,
        0,
        0.044,
        0.018,
        1.55,
        steel,
      );
    for (let j = -3; j <= 3; j++)
      box(side * end, road - 0.215, j * 0.26, 0.022, 0.19, 0.052, steel);
  }

  for (const s of [-1, 1]) {
    const x = s * tower;
    // Chamfered pier caps and pile foundations.
    box(x, bed + 0.2, 0, 1.33, 0.4, 3, graphite);
    box(x, bed + 0.444, 0, 1.4, 0.1, 3.06, concrete);
    box(x, bed + 0.516, 0, 1.22, 0.06, 2.96, steel);
    for (const side of [-1, 1]) {
      prism(
        corners(x, bed + 0.53, side * 0.81, 0.72, 0.73),
        corners(x, road - 0.32, side * 1.13, 0.54, 0.43),
        steel,
      );
      box(x, road - 0.4, side * 1.12, 0.66, 0.12, 0.57, ink);
      box(x, road - 0.276, side * 1.12, 0.68, 0.1, 0.61, ivory);
    }
    box(x, road - 0.48, 0, 0.57, 0.32, 2.53, graphite);
    box(x, road - 0.292, 0, 0.64, 0.075, 2.77, concrete);
    // Twin inclined concrete shafts. The inside face is recessed below the cable head.
    const knee = 2.02;
    for (const side of [-1, 1]) {
      const z0 = side * 1.24,
        z1 = side * 0.296,
        z2 = side * 0.151;
      prism(
        corners(x, road - 0.26, z0, 0.58, 0.39),
        corners(x, knee, z1, 0.39, 0.284),
        concrete,
      );
      prism(
        corners(x, knee, z1, 0.39, 0.284),
        corners(x, top, z2, 0.33, 0.245),
        concrete,
      );
      for (const edge of [-1, 1]) {
        prism(
          corners(x + edge * 0.26, road - 0.26, z0, 0.105, 0.407),
          corners(x + edge * 0.176, knee, z1, 0.086, 0.31),
          graphite,
        );
        prism(
          corners(x + edge * 0.176, knee, z1, 0.086, 0.31),
          corners(x + edge * 0.149, top, z2, 0.082, 0.25),
          graphite,
        );
      }
      prism(
        corners(x, road - 0.255, z0 + side * 0.195, 0.188, 0.019),
        corners(x, knee, z1 + side * 0.142, 0.128, 0.019),
        ivory,
      );
      prism(
        corners(x, knee, z1 + side * 0.142, 0.128, 0.019),
        corners(x, top, z2 + side * 0.122, 0.106, 0.019),
        ivory,
      );
      box(x, top + 0.04, z2, 0.41, 0.084, 0.266, ink);
      box(x, top + 0.105, z2, 0.09, 0.06, 0.1, red);
      for (let i = 0; i < 12; i++) {
        const t = i / 12;
        const y = (road - 0.2) * (1 - t) + knee * t;
        line(
          [
            x - 0.25 + t * 0.097,
            y,
            z0 * (1 - t) + z1 * t + side * (0.21 - 0.05 * t),
          ],
          [
            x + 0.25 - t * 0.097,
            y,
            z0 * (1 - t) + z1 * t + side * (0.21 - 0.05 * t),
          ],
          steel,
        );
      }
      // Semi-fan stays attach to discrete shoes on both deck edges.
      for (const direction of [-1, 1]) {
        for (let i = 0; i < 15; i++) {
          const u = i / 14;
          const length = direction === s ? 4.98 : 3.46;
          const foot = x + direction * (0.55 + (length - 0.55) * u);
          const y = 1.95 + u * 2.32;
          const z = side * (0.293 - 0.14 * u);
          const tint = i === 14 || i === 13 || i === 5 ? red : ink;
          const a = [x + direction * (0.203 - 0.026 * u), y, z],
            b = [foot, road + 0.125, side * 1.006];
          cable(a, b, i === 14 ? 0.02 : 0.012, tint);
          box(a[0], y, z, 0.092, 0.075, 0.159, ink);
          box(foot, road + 0.13, b[2], 0.092, 0.122, 0.109, graphite);
        }
      }
    }
    box(x, knee - 0.08, 0, 0.344, 0.27, 0.595, graphite);
    box(x, top - 0.165, 0, 0.335, 0.195, 0.522, red);
    // Approach piers, with a narrow light band on the bearings.
    const footX = s * 8.35;
    box(footX, bed + 0.19, 0, 0.83, 0.38, 2.16, steel);
    prism(
      corners(footX, bed + 0.38, 0, 0.432, 1.05),
      corners(footX, road - 0.58, 0, 0.382, 1.63),
      concrete,
    );
    box(footX, road - 0.49, 0, 0.462, 0.195, 2.01, graphite);
    box(footX, road - 0.36, 0, 0.439, 0.064, 1.958, steel);
  }

  function geometry(points, shades) {
    const g = new T.BufferGeometry();
    g.setAttribute("position", new T.Float32BufferAttribute(points, 3));
    g.setAttribute("color", new T.Float32BufferAttribute(shades, 3));
    return g;
  }
  const g = geometry(vertices, colors);
  g.computeVertexNormals();
  bridge.add(
    new T.Mesh(
      g,
      new T.MeshLambertMaterial({ vertexColors: true, flatShading: true }),
    ),
  );
  bridge.add(
    new T.LineSegments(
      geometry(lines, lineColors),
      new T.LineBasicMaterial({ vertexColors: true }),
    ),
  );

  // Seeded dash field reads as a river on an engineering drawing.
  const river = [],
    inks = [];
  let seed = 173;
  function random() {
    seed = (seed * 16807) % 2147483647;
    return seed / 2147483647;
  }
  for (let z = -5; z < 5; z += 0.123) {
    for (let x = -10; x < 10; x += 0.16) {
      const depth = 1 - (x / 10) ** 2 - (z / 5) ** 2;
      const bank = Math.abs(Math.abs(x) - tower) < 0.8 && Math.abs(z) < 2.1;
      const shade = Math.abs(z + 0.7) < 1.22 && Math.abs(x) < 9;
      if (random() > (depth + 0.15) * (bank ? 1.5 : shade ? 0.92 : 0.59))
        continue;
      const len = (bank ? 0.098 : shade ? 0.07 : 0.049) * random() + 0.021;
      river.push(x, bed, z, x + len, bed, z);
      color.set(bank ? ink : shade ? teal : steel);
      inks.push(color.r, color.g, color.b, color.r, color.g, color.b);
    }
  }
  bridge.add(
    new T.LineSegments(
      geometry(river, inks),
      new T.LineBasicMaterial({
        vertexColors: true,
        transparent: true,
        opacity: 0.58,
      }),
    ),
  );
  // Vehicles move in opposite directions, remaining on the correct carriageway.
  const traffic = [];
  const cube = new T.BoxGeometry();
  const paint = [red, ivory, teal, graphite].map(
    (tint) => new T.MeshLambertMaterial({ color: tint }),
  );
  for (let i = 0; i < 8; i++) {
    const car = new T.Group(),
      dir = i % 2 ? 1 : -1,
      truck = i % 3 === 0;
    const part = (x, y, w, h, d, n) => {
      const m = new T.Mesh(cube, paint[n]);
      m.scale.set(w, h, d);
      m.position.set(x, y, 0);
      car.add(m);
    };
    part(0, 0.034, truck ? 0.564 : 0.328, 0.068, 0.152, 3);
    part(
      -dir * 0.022,
      0.093,
      truck ? 0.386 : 0.3,
      truck ? 0.155 : 0.071,
      0.158,
      i % 4,
    );
    if (truck) part(dir * 0.239, 0.094, 0.115, 0.127, 0.158, 1);
    else part(-dir * 0.017, 0.144, 0.167, 0.06, 0.145, 3);
    car.position.set(0, road + 0.012, dir * (truck ? 0.62 : 0.252));
    bridge.add(car);
    traffic.push(car);
  }
  bridge.userData.travel = (seconds) => {
    traffic.forEach((car, i) => {
      const speed = i % 3 === 0 ? 0.49 : 0.71;
      const x = ((seconds * speed + i * 7.5 + 2) % (end * 2)) - end;
      car.position.x = (i % 2 ? 1 : -1) * x;
      car.visible = Math.abs(x) < end - 0.32;
    });
  };
  return bridge;
}
