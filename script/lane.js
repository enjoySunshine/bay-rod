var p2 = require('../src/p2.js');

function fmt(n) {
    var v = Math.abs(n) < 1e-9 ? 0 : n;
    return v.toFixed(3);
}

function frac(n) {
    return n.toFixed(6);
}

function sight(from, to, angle) {
    var body = new p2.Body({ mass: 0, position: [0, 0], angle: angle || 0 });
    body.addShape(new p2.Line({ length: 4 }));
    var ray = new p2.Ray({ from: from, to: to, mode: p2.Ray.CLOSEST });
    var res = new p2.RaycastResult();
    ray.intersectBody(res, body);
    if (!res.hasHit()) {
        return '0';
    }
    return frac(res.fraction) + ' ' + fmt(res.normal[0]) + ' ' + fmt(res.normal[1]);
}

function pick(point, precision, angle) {
    var w = new p2.World({ gravity: [0, 0] });
    var bar = new p2.Body({ mass: 0, position: [0, 0], angle: angle || 0 });
    bar.addShape(new p2.Line({ length: 4 }));
    w.addBody(bar);
    var crate = new p2.Body({ mass: 0, position: [10, 0] });
    crate.addShape(new p2.Box({ width: 2, height: 2 }));
    w.addBody(crate);
    var hits = w.hitTest(point, [bar, crate], precision);
    return (hits.indexOf(bar) >= 0 ? 1 : 0) + ' ' + (hits.indexOf(crate) >= 0 ? 1 : 0);
}

function pair(make) {
    var w = new p2.World({ gravity: [0, 0] });
    var bar = new p2.Body({ mass: 0, position: [0, 0] });
    bar.addShape(new p2.Line({ length: 4 }));
    w.addBody(bar);
    var other = make();
    w.addBody(other);
    w.step(1 / 60);
    return bar.overlaps(other) ? 1 : 0;
}

function hoop() {
    var w = new p2.World({ gravity: [0, 0] });
    var bar = new p2.Body({ mass: 0, position: [0, 0] });
    bar.addShape(new p2.Line({ length: 4 }));
    w.addBody(bar);
    var ball = new p2.Body({ mass: 1, position: [0, 0.2] });
    ball.addShape(new p2.Circle({ radius: 1 }));
    w.addBody(ball);
    w.step(1 / 60);
    return (bar.overlaps(ball) ? 1 : 0) + ' ' + ball.position[1].toFixed(3);
}

var lines = [];
lines.push('sight-down ' + sight([0, 2], [0, -2], 0));
lines.push('sight-up ' + sight([0, -2], [0, 2], 0));
lines.push('sight-right ' + sight([2, 0], [-2, 0], Math.PI / 2));
lines.push('sight-left ' + sight([-2, 0], [2, 0], Math.PI / 2));
lines.push('sight-along ' + sight([-3, 0], [3, 0], 0));
lines.push('pick-on ' + pick([0, 0], 0, 0));
lines.push('pick-near ' + pick([0, 0.15], 0.2, 0));
lines.push('pick-tight ' + pick([0, 0.15], 0.1, 0));
lines.push('pick-end ' + pick([2.15, 0], 0.2, 0));
lines.push('pick-end-tight ' + pick([2.15, 0], 0.1, 0));
lines.push('pick-vert ' + pick([0, 1], 1e-6, Math.PI / 2));
lines.push('pick-vert-near ' + pick([0.15, 0], 0.2, Math.PI / 2));
lines.push('pick-box ' + pick([10, 0], 0, 0));
lines.push('pick-empty ' + pick([12, 0], 0.2, 0));
lines.push('stop-box ' + pair(function () {
    var b = new p2.Body({ mass: 1, position: [0, 0.2] });
    b.addShape(new p2.Box({ width: 1, height: 1 }));
    return b;
}));
lines.push('high-box ' + pair(function () {
    var b = new p2.Body({ mass: 1, position: [0, 2] });
    b.addShape(new p2.Box({ width: 1, height: 1 }));
    return b;
}));
lines.push('skim-box ' + pair(function () {
    var b = new p2.Body({ mass: 1, position: [-2, 0.5], angle: 0.8 });
    b.addShape(new p2.Box({ width: 1.5, height: 0.2 }));
    return b;
}));
lines.push('cross-bar ' + pair(function () {
    var b = new p2.Body({ mass: 1, position: [0, 0], angle: Math.PI / 2 });
    b.addShape(new p2.Line({ length: 4 }));
    return b;
}));
lines.push('apart-bar ' + pair(function () {
    var b = new p2.Body({ mass: 1, position: [0, 1] });
    b.addShape(new p2.Line({ length: 4 }));
    return b;
}));
lines.push('hoop ' + hoop());
console.log(lines.join('\n'));
