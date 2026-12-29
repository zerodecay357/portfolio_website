"""Hamilton's method with one state splitting in two. Populations are made up;
every quota, seat and remainder below is computed, not typed in."""
from math import floor

from style import *

SEATS = 8
POP = {"A": 330, "B": 245, "C": 225}


def hamilton(pops, seats):
    total = sum(pops)
    q = [p * seats / total for p in pops]
    won = [floor(x) for x in q]
    left = seats - sum(won)
    extra = sorted(range(len(q)), key=lambda i: q[i] - won[i], reverse=True)[:left]
    return q, won, extra


Q1, W1, E1 = hamilton(list(POP.values()), SEATS)
Q2, W2, E2 = hamilton([POP["A"] / 2, POP["A"] / 2, POP["B"], POP["C"]], SEATS)
S1 = [w + (i in E1) for i, w in enumerate(W1)]
s2 = [w + (i in E2) for i, w in enumerate(W2)]
S2 = [s2[0] + s2[1], s2[2], s2[3]]
assert (S1, S2) == ([3, 3, 2], [4, 2, 2])

U, H, GAP, X = 1.55, 1.15, 0.12, -4.9
YS = [1.05, -0.75, -2.55]


def piece(q, color, x, y):
    """Full seats as solid blocks, the remainder as a part-filled block."""
    g = VGroup()
    n = floor(q + 1e-9)
    for i in range(n):
        g.add(Rectangle(width=U, height=H, stroke_width=0, fill_color=color, fill_opacity=1).move_to([x + U / 2, y, 0]))
        x += U + GAP
    part = Rectangle(width=U * (q - n), height=H, stroke_width=0, fill_color=color, fill_opacity=0.45)
    part.move_to([x + part.width / 2, y, 0])
    box = Rectangle(width=U, height=H, stroke_color=color, stroke_width=3).move_to([x + U / 2, y, 0])
    return VGroup(g, part, box), x + U


class Lead(Scene):
    def construct(self):
        cols = [ACC, SOFT, SOFT]
        say = lambda s: on_baseline(serif(s, 62), -6.3, 2.75)
        names = VGroup(*[serif(k, 66, c).move_to([-5.9, y, 0]) for k, c, y in zip("ABC", [ACC, INK, INK], YS)])
        rows = [piece(q, c, X, y)[0] for q, c, y in zip(Q1, cols, YS)]
        count = lambda s, y, c=INK: serif(str(s), 84, c).move_to([5.0, y, 0])
        head = say("Three states share eight seats.")
        self.add(names, *rows, head)
        self.wait(1.6)

        def swap(old, text):
            new = say(text)
            self.play(FadeOut(old, run_time=0.25), swap_in(new))
            return new

        fill = lambda row: row[1].animate.become(
            Rectangle(width=U, height=H, stroke_width=0, fill_color=row[1].get_fill_color(), fill_opacity=1).move_to(row[2]))
        head = swap(head, "The largest remainder wins the last.")
        self.play(*[fill(rows[i]) for i in E1], run_time=0.7)
        c1 = [count(s, y) for s, y in zip(S1, YS)]
        self.play(*[FadeIn(c) for c in c1], run_time=0.4)
        self.wait(1.3)

        head = swap(head, "Now A splits in two.")
        h1, end = piece(Q2[0], ACC, X, YS[0])
        h2, _ = piece(Q2[1], ACC, end + 0.55, YS[0])
        b2 = piece(Q2[2], SOFT, X, YS[1])[0]
        self.play(FadeOut(rows[0], run_time=0.5), FadeIn(h1), FadeIn(h2), FadeOut(c1[0]), FadeOut(c1[1]),
                  Transform(rows[1], b2), run_time=0.9)
        self.wait(0.6)
        head = swap(head, "Both halves win a leftover seat.")
        self.play(fill(h1), fill(h2), run_time=0.7)
        c2 = [count(S2[0], YS[0], ACC), count(S2[1], YS[1])]
        self.play(*[FadeIn(c) for c in c2], run_time=0.4)
        self.wait(1.0)
        head = swap(head, "A gains a seat. B loses one.")
        self.wait(1.8)
        r0 = piece(Q1[0], ACC, X, YS[0])[0]
        self.play(FadeOut(h1), FadeOut(h2), *[FadeOut(c) for c in c2 + [c1[2], head]], run_time=0.5)
        self.play(FadeIn(r0), FadeIn(say("Three states share eight seats.")), run_time=0.5)
        self.wait(0.2)
