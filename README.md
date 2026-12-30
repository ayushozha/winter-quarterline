# Quarterline

Compare Scottish A&E attendance with the share of visits lasting over four hours, month by month from 2019 to 2026.

[Open Quarterline](https://winterlabs.srv1165436.hstgr.cloud/quarterline/) · [Watch the 18-second film](https://winterlabs.srv1165436.hstgr.cloud/quarterline/watch.html) · [Read the project notes](projects/quarterline/README.md)

[![Quarterline film poster](projects/quarterline/poster.jpg)](https://winterlabs.srv1165436.hstgr.cloud/quarterline/watch.html)

Built for [The Data Lab Community Data Visualisation Competition](https://thedatalab.com/data-visualisation-competition/). OpenAI Codex developed the project and tests at Ayush Ojha’s request. See the [full credits and limitations](projects/quarterline/README.md) for the methods, data and tools used.

## Run locally

Use Node.js 22 or newer and Python 3.12 from the repository root. The browser build uses Node's built-in modules.

```sh
npm test
npm run build
npm start
```

Open [the local app](http://127.0.0.1:8090/quarterline/). The server binds to loopback. The film streams from Winter Labs.

## Browser checks

In a Python virtual environment, run these commands after the build. The test starts its own server for desktop and mobile checks.

```sh
python -m pip install -r test/requirements.txt
python -m playwright install chromium
python test/flows.py quarterline
```

To test the hosted app and film playback, run `python test/flows.py quarterline --url https://winterlabs.srv1165436.hstgr.cloud --video`.

## Source and film

The [application source](projects/quarterline/) matches the [deployed project snapshot](https://github.com/ayushozha/winter-labs-2026/tree/5d3616e57bce4971c62e578f319882a668e2f0c1/projects/quarterline/) byte for byte. The per-project build and test runner are adapted for this repository.

The [Motion Studio composition](https://github.com/ayushozha/winter-labs-2026/tree/5d3616e57bce4971c62e578f319882a668e2f0c1/motion/quarterline) includes the creative brief and render checks. [Download the MP4](https://winterlabs.srv1165436.hstgr.cloud/films/quarterline.mp4). The film’s SHA-256 digest is `2b66de9245b5fd47c233495efa8eb6fa07ce35f9acb03930827baca1b95ea44a`.
