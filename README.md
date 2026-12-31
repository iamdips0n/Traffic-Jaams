# Why Do Traffic Jams Happen Out of Nowhere?

An interactive explorable about **traffic jams** — a circular highway with no crashes, no red lights, and no lane changes. An idea i got from a Youtube Shorts that i saw day before yesterday before knowing about explorables
<img width="1628" height="883" alt="Screenshot 2026-12-31 205251" src="https://github.com/user-attachments/assets/e6cfa4ff-f949-41bf-87d5-fddff572c061" />

**Live Demo:** [Play it here]

## What You Can Try in this cool webpage
- **Break smooth traffic:** Click any moving car (or hit Tap Brakes) and see the traffic jam travel backward around the roads while cars drive forward.
- **Follow the 4-step story:** Learn why a single-lane circle road shows only human reaction time can cause jams.
- **Test the "1 Calm Car" fix:** Turn Calm Car: ON to turn one car blue — It creates a buffer space ahead and clears the jam for all 20 drivers.
- **Play with the Options Below:** Adjust the number of cars, driver reaction delay, and safe following gap while seeing the live average speed change in the road.

## The Real Experiments Behind This (BTW GOT THE IDEA FROM A RANDOM YT SHORTS ABOUT THIS TOPIC)
This simulation is based on two real-world traffic physics experiments:
- **Wikipedia — Traffic Waves (Phantom Jams):** [en.wikipedia.org/wiki/Traffic_wave](https://en.wikipedia.org/wiki/Traffic_wave)
- **The 2008 Circular Track Experiment (Sugiyama et al.:** Put 22 real drivers on a single-lane circular road and showed that small speed change alone can create jams — [Read the paper (IOPscience)](https://iopscience.iop.org/article/10.1088/1367-2630/10/3/033001)
- **The 1-Car Fix Experiment (Stern et al., 2018):** Showed on a circular track with 20+ cars that controlling just *one* smooth-driving vehicle can dissolve the traffic waves for everyone — [Read the paper (arXiv)](https://arxiv.org/abs/1705.01693)

## Built With
- Plain HTML, CSS, and JavaScript
- HTML5 `<canvas>` (no external libraries or frameworks)
