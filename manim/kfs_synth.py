"""Closing the gap between rendered training images and real photos.
Accuracies are the project's measured 15-way sign identification results on
held-out photos. Point positions are illustrative (3 of the 15 signs drawn)."""
import numpy as np

from style import *

rng = np.random.default_rng(4)
C = np.array([[1.1, 1.5], [4.6, 1.9], [3.0, -1.7]])
GAP = np.array([1.35, -1.15])
N = 11


def mark(k, p, solid):
    m = [Circle(0.15), Square(0.27), Triangle().scale(0.2)][k]
    m.set_stroke(ACC if solid else INK, 3).set_fill(ACC, 1 if solid else 0)
    return m.move_to([*p, 0])


class Lead(Scene):
    def construct(self):
        off = [rng.normal(0, 0.42, (N, 2)) for _ in range(6)]
        render = [[mark(k, C[k] - 0.55 * GAP + off[k][i], False) for i in range(N)] for k in range(3)]
        photo = [[mark(k, C[k] + 0.55 * GAP + 1.25 * off[k + 3][i], True) for i in range(N)] for k in range(3)]
        X = -6.3
        pct = lambda v: on_baseline(serif(f"{v:.1f}%", 135), X, 0.55)
        cap = on_baseline(sans("of signs read correctly", 40), X, -0.3)
        say = lambda a, b: VGroup(on_baseline(sans(a, 40, INK), X, -1.7), on_baseline(sans(b, 40, INK), X, -2.35))
        key = VGroup(mark(0, [X + 0.17, 3.05], False), on_baseline(sans("render", 36), X + 0.5, 2.93),
                     mark(0, [X + 2.75, 3.05], True), on_baseline(sans("photo", 36), X + 3.1, 2.93, ref=1))
        n, l = pct(51.7), say("Learned only from", "rendered images")
        R, P = [m for g in render for m in g], [m for g in photo for m in g]
        self.add(*R, *P, key, cap, n, l)
        self.wait(2.0)

        def step(v0, v1, text, anims, rt):
            nonlocal n, l
            new, t = say(*text), ValueTracker(v0)
            self.remove(n)
            live = always_redraw(lambda: pct(t.get_value()))
            self.add(live)
            self.play(t.animate.set_value(v1), *anims, FadeOut(l, run_time=0.25), swap_in(new), run_time=rt)
            self.remove(live)
            n, l = pct(v1), new
            self.add(n)

        # A few enrolled photos become references: ringed.
        rings = [Circle(0.34, stroke_color=ACC, stroke_width=4).move_to(photo[k][i]) for k in range(3) for i in (1, 4, 7)]
        step(51.7, 82.3, ("Add a few real photos", "as references"), [Create(r) for r in rings], 1.4)
        self.wait(1.7)
        keep = [m.get_center().copy() for m in R + P]
        moves = []
        for k in range(3):
            for i in range(N):
                moves.append(render[k][i].animate.move_to([*(C[k] + 0.75 * off[k][i]), 0]))
                moves.append(photo[k][i].animate.move_to([*(C[k] + 0.75 * off[k + 3][i]), 0]))
        step(82.3, 98.0, ("Align renders with photos,", "then classify"), moves + [FadeOut(r, run_time=0.5) for r in rings], 1.9)
        self.wait(2.6)
        n0, l0 = pct(51.7), say("Learned only from", "rendered images")
        self.play(*[m.animate.move_to(p) for m, p in zip(R + P, keep)], FadeOut(n, run_time=0.4), FadeOut(l, run_time=0.4), run_time=1.1)
        self.play(FadeIn(n0), FadeIn(l0), run_time=0.4)
        self.wait(0.2)
