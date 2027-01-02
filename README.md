# Shorts robot

Finds YouTube Shorts for a small personal app and checks them ahead of time: words first, then the cover and
three stills from YouTube, all on GitHub's own computers. It keeps what YouTube shows everyone:
ids, titles, channel names, lengths and view counts. No video
or picture is saved, and details are refreshed or dropped within 30 days, as YouTube asks.

- `robot.mjs`: the robot (built from the app's code; don't edit here).
- `.github/workflows/find.yml`: when it runs. It needs one secret, `YT_KEY` (a free YouTube Data API key),
  and takes an optional one, `MY_CHANNELS`: links of channels to check first, one a line. They're never printed or marked.
- Branch `data`: what it has found. Always a single commit, so the project never grows.
- `save.mjs`: a last look before saving, so a broken list never replaces a good one.
- `long.json` on `data`: long videos. Only from channels looked at by eye, and only if the words, the cover and
  all three full-width stills pass.
- `find-her.yml`, `robot-her.mjs`, branch `data-her`: the same for a second app, which shows women and never men.
- `models`: the picture checkers. People: COCO-SSD (TensorFlow.js, Apache 2.0). Faces: face-api (MIT) and, for the second app, faceres from Human (MIT).
  Clothes: the picture half of CLIP ViT-B/32 (OpenAI, MIT) with a small list of weights of its own. What already passed is looked at once more:
  no shorts, bare chests, bikinis or bare bellies. That only ever takes more out.

Nothing about anyone who uses the app is here: no likes, history or keys.
