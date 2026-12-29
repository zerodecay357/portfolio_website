"""Concept only: controllers for different speeds, blended during a hand-over.
The curves are drawn for illustration and are not measured data."""
import numpy as np

from style import *

X0, X1 = -6.3, 6.3
CUT, HALF = (-2.2, 2.2), 0.75
FREQ, AMP = (1.5, 2.6, 4.2), (0.45, 0.95, 1.5)


def smooth(t):
    t = np.clip(t, 0, 1)
    return t * t * (3 - 2 * t)


def weights(x):
    a, b = (smooth((x - (c - HALF)) / (2 * HALF)) for c in CUT)
    return 1 - a, a * (1 - b), b


def ctrl(k, x):
    return AMP[k] * np.sin(FREQ[k] * (x - X0) + 0.6 * k) + 0.45


def out(x):
    return sum(w * ctrl(k, x) for k, w in enumerate(weights(x)))


class Handoff(Scene):
    def construct(self):
        plot = lambda f, a, b, c, w: FunctionGraph(f, x_range=[a, b, 0.02], color=c, stroke_width=w)
        bands = VGroup(*[Rectangle(width=2 * HALF, height=3.9, stroke_width=0, fill_color=WASH, fill_opacity=1).move_to([c, 0.45, 0]) for c in CUT])
        spans = [(X0, CUT[0] + HALF), (CUT[0] - HALF, CUT[1] + HALF), (CUT[1] - HALF, X1)]
        thin = VGroup(*[plot(lambda x, k=k: ctrl(k, x), *spans[k], SOFT, 3).set_stroke(opacity=0.55) for k in range(3)])
        head = on_baseline(serif("Each speed has its own controller.", 58), X0, 3.0)
        axis = Line([X0, -2.1, 0], [X1, -2.1, 0], stroke_color=RULE, stroke_width=4)
        mids = [(X0 + CUT[0]) / 2, 0, (CUT[1] + X1) / 2]
        names = [sans(s, 46, SOFT).move_to([m, -2.85, 0]) for s, m in zip(("slow", "middle", "fast"), mids)]
        self.add(bands, thin, axis, head, *names)
        self.wait(1.4)
        t = ValueTracker(X0 + 0.001)
        line = always_redraw(lambda: plot(out, X0, max(t.get_value(), X0 + 0.05), ACC, 10))
        dot = always_redraw(lambda: Dot([t.get_value(), out(t.get_value()), 0], 0.17, color=ACC))
        run = always_redraw(lambda: Line([X0, -2.1, 0], [t.get_value(), -2.1, 0], stroke_color=ACC, stroke_width=8))
        for k, m in enumerate(names):
            m.add_updater(lambda m, k=k: m.set_color(interpolate_color(ManimColor(SOFT), ManimColor(ACC), float(weights(t.get_value())[k]))))
        head2 = on_baseline(serif("Hand-overs blend, so nothing jolts.", 58), X0, 3.0)
        self.play(FadeOut(head, run_time=0.3), swap_in(head2), FadeIn(dot, run_time=0.5))
        self.add(line, run, dot)
        self.play(t.animate(rate_func=linear).set_value(X1), run_time=7.5)
        self.wait(1.4)
        for m in names:
            m.clear_updaters()
        for m in (line, dot, run):
            m.clear_updaters()
        self.play(FadeOut(line), FadeOut(dot), FadeOut(run), FadeOut(head2), *[m.animate.set_color(SOFT) for m in names], run_time=0.6)
        self.play(FadeIn(head), run_time=0.4)
        self.wait(0.2)
