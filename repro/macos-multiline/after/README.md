# macOS multiline input after the scroll fix

[PR #7228](https://github.com/longbridge/nsh/pull/7228) · [Source used for this run](https://github.com/maxmaroux/nsh/commit/344a7e0d626d7d610da80dfecab11a3d2a514dcc) · [48 observations](offsets.csv)

Built the macOS development host on Apple silicon. A separate AppKit demo linked the same NSH libraries and opened the two inputs from [App.tsx](../App.tsx) in a native window. The demo sent Shift+Return or typed `w` until the last word wrapped. Each case ran six times with `value` and six times with `defaultValue`. The fixed version constrained the fields to 30 and 24 pt including padding.

| Field | Input | Repetitions | Vertical offset at keydown | Offset after layout |
| --- | --- | ---: | ---: | ---: |
| Growing | Shift+Return | 12 | 0 pt | 0 pt |
| Growing | Soft wrap | 12 | 0 pt | 0 pt |
| Fixed | Shift+Return | 12 | 0 pt | 24 pt for value, 19.5 pt for defaultValue |
| Fixed | Soft wrap | 12 | 0 pt | 24 pt for value, 19.5 pt for defaultValue |

The observer recorded the clip view's bounds during the edit and again after layout. It recorded no intermediate vertical scroll in either growing field. The CSV pairs the final key event of each wrap with its settled state. The window captures sample the display and can miss individual frames.

## Growing inputs

![After Shift+Return](growing-newline.png)

The first line stays visible during the soft wrap. The next line appears once the field grows.

| Before wrap | While the viewport is still one line tall | After layout |
| --- | --- | --- |
| ![Before wrapping](before-wrap.png) | ![First line retained](during-wrap.png) | ![Both lines visible](after-wrap.png) |

## Fixed inputs

After layout the viewport follows the caret. Shift+Return leaves an empty second line, so the one-line viewport appears blank in that capture. The recorded insertion point is at the end of the text. A soft wrap shows the second line's text.

| Shift+Return | Soft wrap |
| --- | --- |
| ![Empty second line](fixed-newline.png) | ![Second line visible](fixed-wrap.png) |

The NSH test suite, including the ignored native tests, was not run. This demo did not exercise IME, wheel scrolling or caret navigation.
