// Technical miniatures for the portal. Each model has a single static
// coordinate frame, independent of the viewer’s interactive turntable.
export function makeUtility(T, id, palette) {
  const { ink, paper, muted, red, teal } = palette;
  const steel = "#b3c5c5",
    black = "#0b1418",
    ruby = "#921727";
  const pi = Math.PI,
    tau = pi * 2;
  const model = new T.Group(),
    rig = new T.Group();
  model.add(rig);
  const positions = [],
    normals = [],
    colors = [],
    indices = [],
    linePositions = [],
    lineColors = [];
  const v = new T.Vector3(),
    normalMatrix = new T.Matrix3();
  const tint = new T.Color(),
    pose = new T.Object3D();
  const boxShape = new T.BoxGeometry(),
    round = new T.CylinderGeometry(1, 1, 1, 16);

  function part(shape, color, p, size = [1, 1, 1], angles = [0, 0, 0]) {
    pose.position.set(...p);
    pose.rotation.set(...angles);
    pose.scale.set(...size);
    pose.updateMatrix();
    // Batch all rigid pieces into a single indexed draw, including grille slots
    // and notched seals. Keep authored vertex normals for lathed surfaces.
    const { position, normal } = shape.attributes;
    const base = positions.length / 3;
    normalMatrix.getNormalMatrix(pose.matrix);
    tint.set(color);
    for (let i = 0; i < position.count; i++) {
      v.fromBufferAttribute(position, i).applyMatrix4(pose.matrix);
      positions.push(v.x, v.y, v.z);
      v.fromBufferAttribute(normal, i).applyNormalMatrix(normalMatrix);
      normals.push(v.x, v.y, v.z);
      colors.push(tint.r, tint.g, tint.b);
      if (!shape.index) indices.push(base + i);
    }
    if (shape.index) for (const i of shape.index.array) indices.push(base + i);
  }
  function box(c, x, y, z, w, h, d, a) {
    part(boxShape, c, [x, y, z], [w, h, d], a);
  }
  function pole(c, x, y, z, r, h) {
    part(round, c, [x, y, z], [r, h, r]);
  }
  function line(c, ...pts) {
    tint.set(c);
    for (let i = 1; i < pts.length; i++) {
      linePositions.push(...pts[i - 1], ...pts[i]);
      lineColors.push(tint.r, tint.g, tint.b, tint.r, tint.g, tint.b);
    }
  }
  function outline(points) {
    return new T.Shape(points.map(([x, y]) => new T.Vector2(x, y)));
  }
  function slab(shape, c, x, y, z, depth) {
    part(new T.ExtrudeGeometry(shape, { depth, bevelEnabled: false }), c, [
      x,
      y,
      z,
    ]);
  }
  function dottedRing(c, x, y, z, r) {
    for (let i = 0; i < 60; i++) {
      const a = (i * tau) / 60;
      line(
        c,
        [x + r * Math.cos(a), y, z + r * Math.sin(a)],
        [x + r * Math.cos(a + 0.061), y, z + r * Math.sin(a + 0.061)],
      );
    }
  }

  function directory() {
    rig.rotation.set(0.14, -0.48, 0);
    rig.scale.setScalar(0.92);
    rig.position.y = 0.52;
    // Campus plan with exposed floor plates, a glazed skywalk and a courtyard.
    const ground = -1.55;
    box(ink, 0, ground - 0.17, 0, 9.36, 0.26, 5.35);
    box(steel, 0, ground, 0, 9.4, 0.12, 5.4);
    for (let i = -8; i <= 8; i++)
      line(
        muted,
        [i * 0.5, ground + 0.064, -2.68],
        [i * 0.5, ground + 0.064, 2.68],
      );
    for (let i = -5; i <= 5; i++)
      line(
        muted,
        [-4.68, ground + 0.064, i * 0.5],
        [4.68, ground + 0.064, i * 0.5],
      );
    function block(x, z, w, d, floors) {
      const y = ground + 0.07,
        h = 0.435 * floors;
      box(ink, x, y + h / 2, z, w, h, d);
      for (let i = 0; i <= floors; i++)
        box(paper, x, y + i * 0.435, z, w + 0.14, 0.087, d + 0.14);
      for (let i = 1; i < w / 0.43; i++)
        box(muted, x - w / 2 + i * 0.43, y + h / 2, z + d / 2, 0.052, h, 0.071);
      for (const side of [-1, 1]) {
        box(
          steel,
          x + (w / 2 - 0.088) * side,
          y + h / 2,
          z,
          0.18,
          h,
          d + 0.078,
        );
        for (let i = 0; i < 4; i++)
          box(
            teal,
            x + (w / 2 + 0.037) * side,
            y + h / 2,
            z - 0.5 + i * 0.26,
            0.09,
            h,
            0.139,
          );
      }
      box(teal, x, y + h + 0.055, z, w, 0.05, d);
      box(steel, x - 0.17 * w, y + h + 0.155, z, w * 0.51, 0.18, d * 0.54);
      for (let i = 0; i < 6; i++)
        box(
          ink,
          x - 0.33 * w + i * 0.067 * w,
          y + h + 0.252,
          z,
          0.022,
          0.016,
          d * 0.39,
        );
    }
    block(-2.75, -0.82, 3, 1.81, 6);
    block(1.45, -1.26, 4.65, 1.69, 4);
    block(2.95, 1.42, 2.16, 1.37, 3);
    box(teal, 2.87, -0.44, 0.171, 1.05, 0.493, 1.366);
    box(paper, 2.87, -0.181, 0.171, 1.13, 0.069, 1.44);
    for (let i = 0; i < 6; i++)
      box(ink, 2.87, -0.44, -0.375 + i * 0.197, 1.11, 0.493, 0.039);
    box(red, -2.75, -0.95, 0.22, 1.55, 0.103, 0.79);
    for (const x of [-3.42, -2.08]) pole(ink, x, -1.23, 0.52, 0.054, 0.52);
    for (let i = 0; i < 3; i++)
      box(
        steel,
        -2.75,
        ground + 0.18 - 0.043 * i,
        0.27 + 0.12 * i,
        1.88,
        0.11,
        0.6,
      );
    const crown = new T.IcosahedronGeometry(1, 1);
    for (const x of [-3.7, -3.05, -2.4, -1.75, 1.82, 2.47, 3.12, 3.77]) {
      const z = x < 0 ? 1.88 : 2.34;
      pole(ink, x, -1.19, z, 0.048, 0.56);
      part(crown, teal, [x, -0.872, z], [0.237, 0.359, 0.237]);
    }
    // A vertical location marker with a hole through its upper lobe.
    const pin = new T.Shape();
    pin
      .moveTo(0, -1.63)
      .bezierCurveTo(-0.25, -1.39, -1.08, -0.53, -1.08, 0)
      .absarc(0, 0, 1.08, pi, 0, true)
      .bezierCurveTo(1.08, -0.53, 0.25, -1.39, 0, -1.63);
    pin.holes.push(new T.Path().absarc(0, 0, 0.45, 0, tau));
    slab(pin, red, 0.65, 1.96, 0.93, 0.33);
    for (let i = 0; i < 6; i++)
      pole(red, 0.65, 0.135 - i * 0.233, 1.1, 0.033, 0.135);
    for (const r of [0.36, 0.78, 1.12]) dottedRing(red, 0.65, -1.475, 1.1, r);
    pole(red, 0.65, -1.44, 1.1, 0.215, 0.054);
  }

  function services() {
    rig.rotation.set(0.18, -0.53, 0);
    rig.scale.setScalar(0.95);
    rig.position.y = 0.24;
    // Three separated circuit boards on a common set of locating pins.
    for (const [i, y] of [-1.94, -0.24, 1.46].entries()) {
      box(ink, 0, y, 0, 7.12, 0.17, 4.16);
      box(i === 1 ? muted : teal, 0, y + 0.116, 0, 7.05, 0.063, 4.1);
      for (const side of [-1, 1]) {
        for (let k = 0; k < 32; k++)
          box(
            k % 8 ? steel : red,
            side * 3.56,
            y,
            0.12 * k - 1.86,
            0.091,
            0.108,
            0.051,
          );
        for (let k = 0; k < 46; k++)
          box(
            k % 9 ? steel : red,
            k * 0.143 - 3.22,
            y,
            side * 2.075,
            0.082,
            0.109,
            0.079,
          );
        for (let k = 0; k < 12; k++) {
          const z = (k - 5.5) * 0.135,
            bend = Math.sign(z) * (0.16 + 0.042 * Math.abs(k - 5.5));
          const x = side * (1.44 + 0.088 * Math.abs(k - 5.5));
          const a = y + 0.154;
          line(
            k % 4 ? paper : red,
            [side * 0.85, a, z],
            [x, a, z],
            [x + side * Math.abs(bend), a, z + bend],
            [side * 2.92, a, z + bend],
          );
          box(steel, side * 2.92, a, z + bend, 0.077, 0.028, 0.077);
        }
        for (let k = 0; k < 7; k++) {
          const x = (k - 3) * 0.226;
          line(
            steel,
            [x, y + 0.16, side * 0.78],
            [x, y + 0.16, side * 1.32],
            [x - 0.13, y + 0.16, side * 1.49],
            [x - 0.13, y + 0.16, side * 1.8],
          );
        }
        for (const s of [-1, 1]) {
          for (let j = 0; j < 5; j++)
            box(
              j === 2 ? red : ink,
              s * (1.35 + 0.28 * j),
              y + 0.23,
              side * 1.57,
              0.19,
              0.18,
              0.402,
            );
          const x = s * 3.21,
            z = side * 1.7;
          pole(steel, x, y + 0.176, z, 0.154, 0.068);
          pole(ink, x, y + 0.235, z, 0.083, 0.071);
          if (i < 2) pole(red, x, y + 0.89, z, 0.057, 1.532);
        }
      }
      box(steel, 0, y + 0.22, 0, 2.456, 0.13, 1.899);
      box(ink, 0, y + 0.354, 0, 2.28, 0.153, 1.711);
      for (let n = -1; n <= 1; n++)
        for (const side of [-1, 1])
          box(
            n === 0 && side === 1 ? red : muted,
            n * 0.647,
            y + 0.466,
            side * 0.368,
            0.603,
            0.062,
            0.657,
          );
    }
    for (const side of [-1, 1]) {
      for (let j = 0; j < 4; j++) {
        const x = side * (3.69 + 0.249 * j);
        line(muted, [x, -1.976, -1.75], [x, -1.976, 1.75]);
      }
    }
  }

  function notices() {
    // Cross-section of a flared horn. The positive Z-axis is the acoustic axis.
    rig.rotation.set(-0.21, 1.04, 0.205, "ZYX");
    rig.position.set(-0.74, 0.12, 0);
    rig.scale.setScalar(0.94);
    function spun(c, points) {
      const profile = points.map(([radius, z]) => new T.Vector2(radius, z));
      part(
        new T.LatheGeometry(profile, 64),
        c,
        [0, 0, 0],
        [1, 1, 1],
        [pi / 2, 0, 0],
      );
    }
    function collar(c, z, r, h, bore = 0) {
      spun(c, [
        [bore, z - h / 2],
        [r, z - h / 2],
        [r, z + h / 2],
        [bore, z + h / 2],
        [bore, z - h / 2],
      ]);
    }
    collar(ink, -2.069, 0.837, 1.943);
    collar(muted, -3.09, 0.773, 0.128);
    collar(ink, -3.225, 0.661, 0.167);
    for (let i = 0; i < 7; i++)
      collar(steel, -2.917 + i * 0.083, 0.847, 0.028, 0.795);
    collar(red, -2.195, 0.902, 0.27, 0.756);
    for (let i = 0; i < 24; i++) {
      const a = (i * tau) / 24;
      box(
        teal,
        0.855 * Math.cos(a),
        0.855 * Math.sin(a),
        -1.676,
        0.103,
        0.068,
        0.517,
        [0, 0, a],
      );
    }
    collar(ink, -1.159, 0.967, 0.33);
    spun(steel, [
      [0.871, -1.119],
      [1.052, -0.752],
      [1.57, 0.954],
      [1.966, 1.741],
      [2.1, 1.938],
    ]);
    spun(paper, [
      [2.05, 1.974],
      [1.836, 1.741],
      [1.497, 0.954],
      [0.979, -0.752],
      [0.803, -1.121],
    ]);
    collar(ink, 1.976, 2.19, 0.249, 1.97);
    collar(red, 2.081, 2.212, 0.086, 2.023);
    collar(black, -0.607, 0.936, 0.132);
    for (let i = 0; i < 5; i++)
      collar(ink, -0.393 + i * 0.103, 0.902 - i * 0.063, 0.066, 0.12);
    spun(muted, [
      [0.312, -0.174],
      [0.333, 0.971],
      [0.676, 1.402],
      [0.688, 1.523],
      [0, 1.523],
    ]);
    collar(ink, 1.583, 0.691, 0.16);
    collar(red, 1.68, 0.52, 0.08, 0.417);
    for (let i = -4; i <= 4; i++) {
      const r = 0.367 * Math.cos(i * 0.29);
      box(muted, 0, i * 0.072, 1.668, r * 2, 0.023, 0.012);
    }
    // Rubber grip with a red trigger below the amplifier.
    box(ink, 0, -1.72, -1.911, 0.584, 2.075, 0.821, [0.242, 0, 0]);
    box(red, 0, -1.259, -1.259, 0.438, 0.659, 0.219, [0.242, 0, 0]);
    for (let i = 0; i < 7; i++)
      box(
        muted,
        0,
        -1.675 - i * 0.125,
        -1.891 - i * 0.031,
        0.61,
        0.031,
        0.834,
        [0.242, 0, 0],
      );
    box(teal, 0, -2.75, -2.167, 0.687, 0.235, 0.991, [0.242, 0, 0]);
    // Red wavefronts outside the rim.
    for (let j = 0; j < 3; j++) {
      const r = 2.055 + j * 0.492;
      const path = new T.Shape();
      path
        .absarc(0, 0, r, -0.663, 0.663)
        .absarc(0, 0, r - 0.102, 0.663, -0.663, true);
      part(
        new T.ExtrudeGeometry(path, { depth: 0.09, bevelEnabled: false }),
        red,
        [-0.45, -0.02, 2.14],
        [1, 1, 1],
        [0, -0.875, 0],
      );
    }
  }

  function certificate() {
    rig.rotation.set(-0.124, -0.28, 0.063);
    rig.position.y = 0.29;
    // Raised sheet, inset double rule and guilloche linework.
    box(ink, 0, 0, -0.166, 9.04, 5.1, 0.198);
    box(paper, 0, 0, -0.025, 8.91, 4.972, 0.115);
    for (const inset of [0, 0.062]) {
      const x = 4.2 - inset,
        y = 2.242 - inset;
      line(
        teal,
        [-x, y, 0.04],
        [x, y, 0.04],
        [x, -y, 0.04],
        [-x, -y, 0.04],
        [-x, y, 0.04],
      );
    }
    for (const side of [-1, 1])
      for (let i = 0; i < 9; i++) {
        const pts = [];
        for (let j = 0; j <= 160; j++) {
          const x = (j - 80) * 0.048;
          pts.push([
            x,
            side * (1.845 + 0.106 * Math.sin(8 * x + i * 0.352)),
            0.05,
          ]);
        }
        line(i === 3 ? ink : muted, ...pts);
      }
    box(ink, -0.69, 1.079, 0.063, 5.554, 0.273, 0.06);
    box(teal, -1.287, 0.601, 0.063, 4.361, 0.102, 0.06);
    for (let j = 0; j < 4; j++)
      box(
        muted,
        -3.46 + (5.24 - j * 0.123) / 2,
        0.034 - j * 0.239,
        0.073,
        5.24 - j * 0.123,
        0.062,
        0.034,
      );
    for (let j = 0; j < 26; j++)
      box(
        ink,
        -3.465 + j * 0.067,
        -1.274,
        0.071,
        j % 3 ? 0.017 : 0.038,
        0.39,
        0.04,
      );
    const x = 2.75,
      y = -0.677;
    for (const s of [-1, 1]) {
      slab(
        outline([
          [0, 0],
          [s * 0.61, 0],
          [s * 1.202, -2.461],
          [s * 0.688, -2.163],
          [s * 0.366, -2.632],
        ]),
        ruby,
        x,
        y,
        0.31,
        0.108,
      );
    }
    const perimeter = Array.from({ length: 64 }, (_, i) => {
      const a = (i * tau) / 64,
        r = i % 2 ? 1.164 : 1.284;
      return [r * Math.cos(a), r * Math.sin(a)];
    });
    const seal = outline(perimeter);
    const check = outline([
      [-0.735, 0.039],
      [-0.539, 0.248],
      [-0.172, -0.075],
      [0.503, 0.594],
      [0.733, 0.345],
      [-0.172, -0.531],
    ]);
    seal.holes.push(check);
    part(round, paper, [x, y, 0.438], [1.058, 0.065, 1.058], [pi / 2, 0, 0]);
    slab(seal, red, x, y, 0.487, 0.124);
    for (const r of [0.899, 1.029]) {
      const pts = [];
      for (let j = 0; j <= 80; j++)
        pts.push([
          x + r * Math.cos((j * tau) / 80),
          y + r * Math.sin((j * tau) / 80),
          0.622,
        ]);
      line(paper, ...pts);
    }
  }

  ({ directory, services, notices, certificate })[id]();
  const geometry = new T.BufferGeometry();
  geometry.setAttribute("position", new T.Float32BufferAttribute(positions, 3));
  geometry.setAttribute("normal", new T.Float32BufferAttribute(normals, 3));
  geometry.setAttribute("color", new T.Float32BufferAttribute(colors, 3));
  geometry.setIndex(indices);
  rig.add(
    new T.Mesh(geometry, new T.MeshLambertMaterial({ vertexColors: true })),
  );
  if (linePositions.length) {
    const lines = new T.BufferGeometry();
    lines.setAttribute(
      "position",
      new T.Float32BufferAttribute(linePositions, 3),
    );
    lines.setAttribute("color", new T.Float32BufferAttribute(lineColors, 3));
    rig.add(
      new T.LineSegments(
        lines,
        new T.LineBasicMaterial({ vertexColors: true }),
      ),
    );
  }
  return model;
}
