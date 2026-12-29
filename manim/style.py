"""Shared look for the site's Manim loops: the site's own tokens and typefaces.

Fonts (both OFL): install Newsreader and Schibsted Grotesk from Google Fonts.
Every scene starts on a composed frame (used as the poster) and returns to it,
so the clips loop without a jump.
"""
from manim import *

PAGE, INK, SOFT, RULE, ACC, WASH = "#f8fafb", "#14181c", "#555e67", "#d5dbdf", "#08694a", "#e3eeea"
config.background_color = PAGE


def serif(s, size=48, color=INK):
    # Drawn large then scaled: Pango spaces small sizes unevenly.
    return Text(s, font="Newsreader", font_size=144, color=color).scale(size / 144)


def sans(s, size=34, color=SOFT):
    return Text(s, font="Schibsted Grotesk", font_size=144, color=color).scale(size / 144)


def on_baseline(m, x, y, ref=0):
    """Left-align text at x with a fixed baseline, so swapped lines do not jump.
    ref is the index of a letter without a descender."""
    return m.shift([x - m.get_left()[0], y - m[ref].get_bottom()[1], 0])


def swap_in(m):
    """Fade in after the old line has gone, so the two never overlap."""
    return FadeIn(m, run_time=0.65, rate_func=lambda t: smooth(max(0.0, (t - 0.4) / 0.6)))
