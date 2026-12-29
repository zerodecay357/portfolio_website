"""Vision Transformer on an FPGA (COL861). Cycle counts: mean over all 10,000
MNIST test images, from the project README's optimisation table."""
from style import *

STEPS = [
    (58000, "One multiplier"),
    (9512, "Eight multipliers in parallel"),
    (7304, "Simpler attention function"),
    (5719, "Skip the zeros"),
    (5193, "Reuse blank image patches"),
    (4953, "Tighter pipeline"),
]
X0, FULL = -6.2, 12.4


def num(v):
    return on_baseline(serif(f"{int(round(v)):,}", 170), X0 - 0.03, 0.75)


class Lead(Scene):
    def construct(self):
        w = lambda v: FULL * v / STEPS[0][0]
        bar = lambda v, c: Rectangle(width=w(v), height=1.1, stroke_width=0, fill_color=c, fill_opacity=1).move_to([X0 + w(v) / 2, -1.35, 0])
        unit = on_baseline(sans("clock cycles to read one image", 42), X0, -0.15)
        ghost = bar(STEPS[0][0], RULE)
        cur = bar(STEPS[0][0], INK)
        lab = lambda s: on_baseline(sans(s, 42, INK), X0, -2.75)
        n, l = num(STEPS[0][0]), lab(STEPS[0][1])
        self.add(ghost, cur, unit, n, l)
        self.wait(1.3)
        for i, (v, name) in enumerate(STEPS[1:], 1):
            prev, new = STEPS[i - 1][0], lab(name)
            t = ValueTracker(prev)
            col = ACC
            self.remove(n, cur)
            live = always_redraw(lambda: num(t.get_value()))
            lbar = always_redraw(lambda: bar(t.get_value(), col))
            self.add(lbar, live)
            rt = 1.5 if i == 1 else 0.7
            self.play(t.animate.set_value(v), FadeOut(l, run_time=0.25), swap_in(new), run_time=rt)
            self.remove(live, lbar)
            n, cur, l = num(v), bar(v, col), new
            self.add(cur, n)
            self.wait(0.75)
        end = on_baseline(sans("11.7 times fewer cycles", 42, ACC), X0, -2.75)
        self.play(FadeOut(l, run_time=0.25), swap_in(end))
        self.wait(1.9)
        n0, l0 = num(STEPS[0][0]), lab(STEPS[0][1])
        back = bar(STEPS[0][0], INK)
        self.play(FadeOut(n), FadeOut(end), Transform(cur, back), run_time=0.7)
        self.play(FadeIn(n0), FadeIn(l0), run_time=0.4)
        self.wait(0.2)


A = [2, 1, 3, 0, 1, 4, 2, 1]
B = [1, 3, 2, 5, 2, 1, 0, 4]


class Engine(Scene):
    """Eight multipliers feeding a three-stage adder tree. Operands are example values."""

    def construct(self):
        ys = [3.15 - 0.9 * i for i in range(8)]
        xs = [-1.7, 1.0, 3.3, 5.5]
        layers = [[a * b for a, b in zip(A, B)]]
        while len(layers[-1]) > 1:
            p = layers[-1]
            layers.append([p[i] + p[i + 1] for i in range(0, len(p), 2)])
        pos = [ys]
        while len(pos[-1]) > 1:
            p = pos[-1]
            pos.append([(p[i] + p[i + 1]) / 2 for i in range(0, len(p), 2)])
        r = [0.38, 0.46, 0.55, 0.85]
        node = [[Circle(r[k], stroke_color=SOFT, stroke_width=3, fill_color=PAGE, fill_opacity=1).move_to([xs[k], y, 0]) for y in pos[k]] for k in range(4)]
        sym = [[sans("×" if k == 0 else "+", 34 if k < 3 else 52).move_to(c) for c in node[k]] for k in range(4)]
        ins = VGroup(*[VGroup(sans(str(a), 36, INK).move_to([-6.0, y, 0]), sans(str(b), 36, INK).move_to([-4.7, y, 0])) for a, b, y in zip(A, B, ys)])
        wires_in = [Line([-4.3, y, 0], [xs[0] - r[0], y, 0], stroke_color=RULE, stroke_width=4) for y in ys]
        wires = [[Line(node[k][i].get_center(), node[k + 1][i // 2].get_center(), stroke_color=RULE, stroke_width=4) for i in range(len(node[k]))] for k in range(3)]
        self.add(*wires_in, *[w for l in wires for w in l], *[n for l in node for n in l], *[s for l in sym for s in l], ins)
        for m in [n for l in node for n in l] + [s for l in sym for s in l]:
            m.set_z_index(2)
        self.wait(1.0)
        glow = lambda ws: AnimationGroup(*[ShowPassingFlash(w.copy().set_stroke(ACC, 9), time_width=0.6) for w in ws])
        shown = []
        for k in range(4):
            self.play(glow(wires_in if k == 0 else wires[k - 1]), run_time=0.9)
            vals = [sans(str(v), [32, 38, 44, 72][k], PAGE if k == 3 else ACC).move_to(c).set_z_index(3) for v, c in zip(layers[k], node[k])]
            self.play(*[FadeOut(s) for s in sym[k]], *[FadeIn(v) for v in vals],
                      *[c.animate.set_stroke(ACC, 5).set_fill(ACC if k == 3 else PAGE, 1) for c in node[k]], run_time=0.45)
            shown += vals
            self.wait(0.45)
        self.wait(2.0)
        self.play(*[FadeOut(v) for v in shown], *[FadeIn(s) for l in sym for s in l],
                  *[c.animate.set_stroke(SOFT, 3).set_fill(PAGE, 1) for l in node for c in l], run_time=0.8)
        self.wait(0.3)
