// Architectural and engineering miniatures for the portal. Geometry is built
// only on first use, using the same Three instance and palette as the bridge.
const tau = Math.PI * 2;
const { sin, cos } = Math;
const polar = (r, a, z = 0) => [r * cos(a), r * sin(a), z];

export function makeModel(T, id, palette, invalidate) {
  const group = new T.Group();
  const { ink, paper, muted, red, teal } = palette;
  const batches = new Map();
  const shapes = new Map();
  const transform = new T.Object3D();
  const color = new T.Color();

  // Batch like primitives, including all the tiny mullions, columns and bolts.
  function part(kind, tint, xyz, scale, rotate = [0, 0, 0]) {
    if (!shapes.has(kind)) shapes.set(kind, []);
    transform.position.set(...xyz);
    transform.scale.set(...scale);
    transform.rotation.set(...rotate);
    transform.updateMatrix();
    shapes.get(kind).push([transform.matrix.clone(), tint]);
  }
  function box(tint, x, y, z, w, h, d, rotate) {
    part("box", tint, [x, y, z], [w, h, d], rotate);
  }
  function bead(tint, xyz, r) {
    part("sphere", tint, xyz, [r, r, r]);
  }
  function mark(size, tint, ...points) {
    if (!batches.has(size)) batches.set(size, { positions: [], colors: [] });
    const { positions, colors } = batches.get(size);
    color.set(tint);
    for (const point of points) {
      positions.push(...point);
      colors.push(color.r, color.g, color.b);
    }
  }
  function draw(tint, n, point) {
    let a = point(0);
    for (let i = 1; i <= n; i++) {
      const b = point(i / n);
      mark(0, tint, a, b);
      a = b;
    }
  }
  function solid(geometry, tint, xyz, rotate = [0, 0, 0]) {
    const mesh = new T.Mesh(
      geometry,
      new T.MeshLambertMaterial({ color: tint }),
    );
    mesh.position.set(...xyz);
    mesh.rotation.set(...rotate);
    group.add(mesh);
    return mesh;
  }

  // Based on the colonnade, red louvers, cupola and galleries of /uth/7.webp.
  function admission() {
    const stone = new T.Color(paper).lerp(new T.Color(muted), 0.25);
    box(ink, 0, -2.26, 0, 11.6, 0.18, 4.3);
    box(stone, 0, -2.1, 0, 11.3, 0.18, 4.1);
    box(stone, 0, -0.54, -0.6, 10.9, 3.1, 2.9);
    for (const side of [-1, 1]) {
      box(teal, 0, 1.35, -0.6 + side * 0.8, 11.25, 0.12, 1.86, [
        side * 0.38,
        0,
        0,
      ]);
      for (let i = 0; i < 4; i++) {
        const x = side * (2.74 + i * 0.765);
        for (const y of [-1.5, 0.6]) box(ink, x, y, 0.865, 0.48, 0.65, 0.08);
        box(teal, x, -0.44, 0.87, 0.48, 0.59, 0.08);
        part(
          "cylinder",
          teal,
          [x, -0.15, 0.87],
          [0.24, 0.08, 0.24],
          [Math.PI / 2, 0, 0],
        );
        box(paper, x - side * 0.385, -0.5, 0.92, 0.14, 3.1, 0.21);
        for (const y of [-0.7, 0.35]) {
          box(paper, x, y, 0.98, 0.65, 0.07, 0.12);
          for (let j = -2; j <= 2; j++)
            box(stone, x + j * 0.102, y - 0.13, 0.96, 0.05, 0.21, 0.08);
          box(paper, x, y - 0.24, 0.98, 0.65, 0.07, 0.12);
        }
      }
      box(paper, side * 2.2, -0.4, 1.35, 0.28, 3.5, 1.1);
      box(paper, side * 1.22, 2, 1.25, 2.61, 0.14, 1.85, [0, 0, -side * 0.32]);
    }
    box(ink, 0, -0.35, 1, 4.25, 3.25, 0.25);
    for (let i = 0; i < 22; i++)
      box(red, 0, -1 + i * 0.098, 1.16, 4.18, 0.056, 0.11);
    for (let i = -3; i <= 3; i++)
      box(muted, i * 0.52, -1.5, 1.14, 0.045, 0.95, 0.04);
    for (const x of [-1.53, -0.51, 0.51, 1.53]) {
      part("cylinder", paper, [x, -0.4, 1.78], [0.105, 3.2, 0.105]);
      for (const y of [-1.92, 1.12])
        part("cylinder", stone, [x, y, 1.78], [0.165, 0.14, 0.165]);
    }
    for (let i = 0; i < 4; i++)
      box(
        stone,
        0,
        -2.26 + 0.085 * i,
        2.2 - 0.065 * i,
        5.45 - i * 0.12,
        0.1,
        1.28 - i * 0.22,
      );
    box(paper, 0, 1.4, 1.18, 4.85, 0.45, 1.76);
    const pediment = new T.Shape();
    pediment.moveTo(-2.4, 0).lineTo(0, 0.8).lineTo(2.4, 0);
    solid(
      new T.ExtrudeGeometry(pediment, { depth: 1.86, bevelEnabled: false }),
      stone,
      [0, 1.59, 0.2],
    );
    // Lettering on the frieze, rendered as raised strokes.
    for (const x of [-0.61, -0.34, 0, 0.34, 0.61])
      box(red, x, 1.4, 2.09, 0.068, 0.31, 0.05);
    for (const [x, y] of [
      [-0.475, 1.275],
      [0, 1.525],
      [0.475, 1.4],
    ])
      box(red, x, y, 2.09, 0.32, 0.065, 0.05);
    bead(teal, [0, 1.42, -0.5], 1.24);
    for (let i = 0; i < 12; i++) {
      const a = (tau * i) / 12;
      draw(stone, 24, (t) => {
        const r = 1.25 * cos((t * tau) / 4);
        return [r * cos(a), 1.42 + 1.25 * sin((t * tau) / 4), r * sin(a) - 0.5];
      });
    }
    part("cylinder", stone, [0, 2.79, -0.5], [0.19, 0.45, 0.19]);
    bead(ink, [0, 3, -0.5], 0.22);
    part("cylinder", red, [0, 3.23, -0.5], [0.025, 0.38, 0.025]);
  }

  function study() {
    // Tooth pitch is shared so the two gears interlock.
    for (const n of [24, 16]) {
      const main = n === 24,
        r = n * 0.11;
      const x = main ? -1.77 : 2.63,
        angle = main ? 0 : Math.PI / n;
      const outline = new T.Shape();
      for (let i = 0; i < n; i++) {
        for (const [phase, delta] of [
          [-0.34, -0.15],
          [-0.16, 0.14],
          [0.16, 0.14],
          [0.34, -0.15],
        ]) {
          const a = angle + ((i + phase) * tau) / n;
          const coords = [(r + delta) * cos(a), (r + delta) * sin(a)];
          if (!i && phase === -0.34) outline.moveTo(...coords);
          else outline.lineTo(...coords);
        }
      }
      outline.closePath();
      const bore = new T.Path().absarc(0, 0, r * 0.19, 0, tau);
      outline.holes.push(bore);
      for (let j = 0; j < 6; j++) {
        const a = (j * tau) / 6;
        const hole = new T.Path();
        hole.absarc(0, 0, r * 0.74, a + 0.1, a + 0.94, false);
        hole.absarc(0, 0, r * 0.36, a + 0.94, a + 0.1, true);
        hole.closePath();
        outline.holes.push(hole);
        bead(paper, [x + r * 0.28 * cos(a), r * 0.28 * sin(a), 0.34], 0.06);
      }
      solid(
        new T.ExtrudeGeometry(outline, {
          depth: 0.6,
          bevelSize: 0.035,
          bevelThickness: 0.04,
          bevelSegments: 1,
        }),
        main ? ink : teal,
        [x, 0, -0.3],
      );
      for (const scale of [0.22, 0.8, 1.16]) {
        draw(scale === 1.16 ? muted : paper, 96, (t) => [
          x + r * scale * cos(t * tau),
          r * scale * sin(t * tau),
          0.35,
        ]);
      }
      for (let i = 0; i < 120; i++) {
        const a = (i * tau) / 120;
        const tick = (d) => [x + d * cos(a), d * sin(a), -0.42];
        mark(
          0,
          i % 15 ? muted : red,
          tick(r + 0.27),
          tick(r + (i % 5 ? 0.34 : 0.5)),
        );
      }
      mark(
        0,
        red,
        [x - 0.28, 0, 0],
        [x + 0.28, 0, 0],
        [x, -0.28, 0],
        [x, 0.28, 0],
      );
    }
    mark(0, muted, [-5.8, 0, -0.5], [5.8, 0, -0.5]);
  }

  function research() {
    const vertices = [];
    // Fibonacci lattice with short connections and three orbital paths.
    for (let i = 0; i < 138; i++) {
      const y = 1 - (i + 0.5) / 69;
      const [x, z] = polar(2.68 * Math.sqrt(1 - y * y), 2.39996323 * i);
      const p = new T.Vector3(x, y * 2.68, z);
      bead(i % 17 ? ink : red, p.toArray(), i % 17 ? 0.064 : 0.105);
      for (const v of vertices) {
        if (v.distanceToSquared(p) < 0.98)
          mark(0, teal, p.toArray(), v.toArray());
      }
      vertices.push(p);
    }
    const core = new T.IcosahedronGeometry(1.53, 1);
    solid(core, ink, [0, 0, 0]);
    const wire = new T.WireframeGeometry(core);
    wire.scale(1.08, 1.08, 1.08);
    group.add(
      new T.LineSegments(wire, new T.LineBasicMaterial({ color: muted })),
    );
    for (const slope of [-0.5, 0, 0.5]) {
      const orbit = (t) => [
        5 * cos(t * tau),
        5 * slope * cos(t * tau),
        3.4 * sin(t * tau),
      ];
      draw(slope ? muted : red, 128, orbit);
      bead(red, orbit(slope + 0.1), 0.12);
      for (let i = 0; i < 160; i++) {
        const [x, y, z] = orbit(i / 160);
        mark(0.055, ink, [1.05 * x, y + 0.09, z]);
      }
    }
  }

  function student() {
    // Point-cloud mortarboard. The depth of the cap remains apparent as it turns.
    for (let i = 0; i < 160; i++) {
      const a = (i * tau) / 160;
      for (let j = 0; j < 30; j++) {
        const f = j / 29,
          r = 1.86 + f * 0.23;
        mark(0.135, j < 3 ? teal : ink, [
          r * cos(a),
          -1.62 + f * 2.38 + 0.26 * cos(2 * a) * (1 - f),
          r * sin(a),
        ]);
      }
    }
    const board = (u, v) => [
      5 * (u + v),
      0.86 + 1.15 * (u - v),
      -3.15 * (u - v),
    ];
    for (let i = 0; i <= 92; i++) {
      for (let j = 0; j <= 92; j++) {
        mark(
          0.1,
          i % 9 && j % 9 ? ink : teal,
          board(i / 92 - 0.5, j / 92 - 0.5),
        );
      }
    }
    const rim = [
      board(-0.5, -0.5),
      board(0.5, -0.5),
      board(0.5, 0.5),
      board(-0.5, 0.5),
    ];
    rim.forEach(([x, y, z], i) => {
      const [ex, ey, ez] = rim[(i + 1) % rim.length];
      for (let layer = 0; layer < 7; layer++) {
        mark(0, ink, [x, y - layer * 0.03, z], [ex, ey - layer * 0.03, ez]);
      }
    });
    bead(red, [0, 0.98, 0], 0.15);
    const cord = new T.CatmullRomCurve3(
      [
        [0, 1, 0],
        [2, 0.83, 0.53],
        [3.66, 0.63, 0.96],
        [3.92, 0.45, 1.04],
        [3.96, -1.41, 1.14],
      ].map((p) => new T.Vector3(...p)),
    );
    solid(new T.TubeGeometry(cord, 32, 0.055, 8, false), red, [0, 0, 0]);
    bead(red, [3.96, -1.43, 1.14], 0.16);
    for (let i = 0; i < 32; i++) {
      const [x, z] = polar(0.27, (tau * i) / 32);
      mark(0, red, [3.96, -1.41, 1.14], [3.96 + x, -2.85, 1.14 + z]);
    }
  }

  function global() {
    const radius = 2.73;
    const globe = (lon, lat, r = radius) => {
      const a = ((lon - 104) * tau) / 360,
        b = (lat * tau) / 360;
      return [r * sin(a) * cos(b), r * sin(b), r * cos(a) * cos(b)];
    };
    solid(new T.SphereGeometry(radius - 0.035, 64, 48), ink, [0, 0, 0]);
    for (let a = 0; a < 360; a += 15)
      draw(muted, 60, (t) => globe(a, t * 180 - 90));
    for (let b = -75; b <= 75; b += 15)
      draw(muted, 96, (t) => globe(t * 360, b));
    // Stylised coastline silhouettes. No national or administrative boundaries.
    const continents = [
      [
        [-10, 36],
        [-10, 58],
        [30, 70],
        [82, 73],
        [140, 70],
        [170, 65],
        [151, 49],
        [120, 40],
        [118, 24],
        [106, 18],
        [106, 8],
        [101, 3],
        [96, 17],
        [88, 22],
        [78, 7],
        [70, 22],
        [60, 26],
        [48, 12],
        [37, 31],
        [27, 40],
      ],
      [
        [-17, 34],
        [24, 35],
        [42, 12],
        [50, 10],
        [41, -13],
        [20, -35],
        [11, -18],
        [8, 2],
        [-16, 12],
      ],
      [
        [113, -22],
        [130, -12],
        [140, -17],
        [145, -11],
        [154, -26],
        [149, -38],
        [132, -32],
        [114, -35],
      ],
      [
        [96, 4],
        [106, 0],
        [114, 7],
        [120, 3],
        [116, -4],
        [112, -8],
        [104, -6],
      ],
      [
        [130, 32],
        [142, 43],
        [140, 35],
      ],
    ];
    for (const coast of continents) {
      for (let lat = -40; lat < 75; lat += 1.7) {
        const cuts = [];
        coast.forEach(([x, y], k) => {
          const [u, v] = coast[(k + 1) % coast.length];
          if (y > lat !== v > lat)
            cuts.push(x + ((u - x) * (lat - y)) / (v - y));
        });
        cuts.sort((a, b) => a - b);
        for (let i = 0; i < cuts.length; i += 2) {
          for (
            let lon = cuts[i];
            lon < cuts[i + 1];
            lon += 1.8 / cos((lat * tau) / 360)
          )
            mark(0.11, paper, globe(lon, lat, radius + 0.01));
        }
      }
    }
    const origin = new T.Vector3(...globe(106.7, 10.8));
    bead(red, origin.toArray(), 0.135);
    for (const [lon, lat] of [
      [140, 36],
      [127, 37],
      [151, -34],
      [73, 19],
      [28, 41],
      [56, 25],
      [103, 1],
      [116, 40],
    ]) {
      const end = new T.Vector3(...globe(lon, lat));
      const path = (t) =>
        origin
          .clone()
          .lerp(end, t)
          .setLength(
            radius + sin(t * Math.PI) * (0.32 + origin.distanceTo(end) * 0.44),
          )
          .toArray();
      draw(red, 48, path);
      bead(red, end.toArray(), 0.09);
    }
    draw(teal, 128, (t) => [
      5 * cos(t * tau),
      -1.25 * cos(t * tau),
      3.6 * sin(t * tau),
    ]);
  }

  function news() {
    // Miniature front pages using the project's local UTH photographs.
    for (const [side, file, label] of [
      [-1, "uth-korea", "HỢP TÁC QUỐC TẾ"],
      [1, "4", "ĐÀO TẠO"],
      [0, "uth-students", "ĐỜI SỐNG SINH VIÊN"],
    ]) {
      const canvas = document.createElement("canvas");
      canvas.width = 512;
      canvas.height = 640;
      const c = canvas.getContext("2d");
      c.fillStyle = paper;
      c.fillRect(0, 0, 512, 640);
      c.strokeStyle = ink;
      c.lineWidth = 5;
      c.strokeRect(2, 2, 508, 636);
      c.fillStyle = red;
      c.fillRect(24, 24, 464, 8);
      c.fillStyle = ink;
      c.font = "bold 38px sans-serif";
      c.textAlign = side === 1 ? "right" : "left";
      c.fillText(label, side === 1 ? 488 : 24, 86, side ? 305 : 464);
      c.fillRect(24, 110, 464, 310);
      c.fillStyle = muted;
      for (let i = 0; i < 28; i++) c.fillRect(24, 112 + i * 11, 464, 4);
      c.fillStyle = ink;
      for (let j = 0; j < 2; j++) {
        c.fillRect(24 + j * 240, 450, 150, 12);
        for (let i = 0; i < 9; i++)
          c.fillRect(24 + j * 240, 485 + i * 15, i === 8 ? 132 : 224, 5);
      }
      const texture = new T.CanvasTexture(canvas);
      texture.colorSpace = T.SRGBColorSpace;
      const photo = new Image();
      photo.onload = () => {
        const h = Math.min(photo.height, (photo.width * 310) / 464);
        const w = (h * 464) / 310;
        c.filter = "saturate(0.32)";
        c.drawImage(
          photo,
          (photo.width - w) / 2,
          (photo.height - h) / 2,
          w,
          h,
          24,
          110,
          464,
          310,
        );
        texture.needsUpdate = true;
        invalidate?.();
      };
      texture.addEventListener("dispose", () => {
        photo.onload = null;
      });
      photo.src = "/uth/" + file + ".webp";
      const page = new T.Mesh(
        new T.PlaneGeometry(4.4, 5.5),
        new T.MeshBasicMaterial({ map: texture }),
      );
      page.position.set(side * 3.46, side ? -0.19 : 0.08, side ? -0.55 : 0.91);
      page.rotation.set(-0.18, -side * 0.44, -side * 0.16);
      group.add(page);
    }
  }

  ({ admission, study, student, research, global, news })[id]?.();
  for (const [kind, instances] of shapes) {
    const geometry =
      kind === "box"
        ? new T.BoxGeometry()
        : kind === "cylinder"
          ? new T.CylinderGeometry(1, 1, 1, 20)
          : new T.SphereGeometry(1, 16, 12);
    const mesh = new T.InstancedMesh(
      geometry,
      new T.MeshLambertMaterial(),
      instances.length,
    );
    instances.forEach(([matrix, tint], i) => {
      mesh.setMatrixAt(i, matrix);
      mesh.setColorAt(i, color.set(tint));
    });
    group.add(mesh);
  }
  for (const [size, { positions, colors }] of batches) {
    const geometry = new T.BufferGeometry();
    geometry.setAttribute(
      "position",
      new T.Float32BufferAttribute(positions, 3),
    );
    geometry.setAttribute("color", new T.Float32BufferAttribute(colors, 3));
    group.add(
      size
        ? new T.Points(
            geometry,
            new T.PointsMaterial({ size, vertexColors: true }),
          )
        : new T.LineSegments(
            geometry,
            new T.LineBasicMaterial({ vertexColors: true }),
          ),
    );
  }
  return group;
}
