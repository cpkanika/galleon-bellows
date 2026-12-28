# G1262: Galleon Bellows

## 1. Game Introduction
**G1262: Galleon Bellows** is a lightweight 2D HTML5 naval resource-management game set inside an ancient sunken galleon. You operate brass-and-leather air bladders, rigging-ballast bellows, and linked forge hearths deep beneath the ocean.

## 2. Game Objective
Keep the galleon's linked forge hearths within their optimal temperature range (**55°C–85°C**) by drawing air into the air bladder, compressing it with the rigging-ballast bellows, and managing conveyor reversals and moving cannon ballast obstacles.

## 3. Technologies Used
- **HTML5** (`<canvas>` 2D rendering context, semantic HUD)
- **CSS3** (Custom properties, Flexbox, CSS Grid, responsive sunken-galleon theme)
- **JavaScript (ES6+ Modules)** (Zero external libraries or dependencies)

## 4. Gameplay Instructions
1. Click **Start** (or press **Space**) to begin.
2. Select and activate the **Air Bladder** to intake air.
3. Select and pump the **Rigging Bellows** to compress air from the bladder into the **Air Pressure** supply (`+18 PSI`) and boost **Forge Hearth** temperatures (`+14°C`).
4. Monitor individual hearth temperatures (`55°C–85°C` is optimal; avoid critical cold `< 25°C` or overheating `> 85°C`).
5. Watch the **Conveyor**—every **3rd** successful bellows pump reverses its direction!

## 5. Keyboard & Mouse Controls
- **Mouse**: Left-click an **Air Bladder** or **Rigging Bellows** on the canvas to select and activate it.
- **Keyboard**:
  - `A` / `D` or `ArrowLeft` / `ArrowRight` / `Tab`: Cycle selection between interactive objects
  - `Space` or `Enter`: Activate selected object
  - `P`: Pause / Resume
  - `R`: Instant Restart

## 6. Level 1: Calm Harbor (Tutorial Room)
A safe tutorial room that introduces air bladder intake, bellows compression, and linked hearth temperature management. Hold both hearths between **55°C and 85°C** for **8 seconds** to complete Level 1 (`+250` bonus points) and advance to Level 2.

## 7. Level 2: Abyssal Forge (High-Pressure Challenge)
A timed **45-second** challenge combining faster hearth cooling, lower starting pressure (`20 PSI`), faster moving **Cannon Ballast** (`95 px/s`), and **Conveyor** direction reversals. Hold both hearths between **55°C and 85°C** for **12 seconds** before time expires to win (`+500` bonus points). Reaching `00:00` or letting any hearth hit critical temperature (`<= 12°C` or `>= 98°C`) ends the run.

## 8. Main Game Mechanics
- **Rigging-Ballast Bellows**: Compresses air from the Air Bladder (`>= 0.25` required) to generate compressed air; flashes red if air is insufficient.
- **Air Pressure System**: Clamped between `0` and `100 PSI` with natural bleed and hearth supply consumption.
- **Linked Forge Hearths**: Two connected hearths with independent temperatures, animated embers, and `cold` / `normal` / `overheating` visual states.
- **Conveyor Reversal**: Reverses direction (`Forward >>>` / `Reverse <<<`) on every 3rd successful bellows activation.
- **Moving Cannon Ballast**: Patrols along a bounded iron rail with proximity warning rings and 2D collision resolution against conveyor cargo.

## 9. How to Run Locally
Serve `games/G1262-Galleon-Bellows/` with any static HTTP server (required for ES Modules):
```bash
npx serve games/G1262-Galleon-Bellows
# or
python -m http.server --directory games/G1262-Galleon-Bellows 8080
```
Then open `http://localhost:8080` in your browser.

## 10. Project Folder Structure
```text
games/G1262-Galleon-Bellows/
├── index.html
├── styles.css
├── README.md
├── assets/
└── js/
    ├── game.js
    ├── entities/
    │   ├── AirBladder.js
    │   ├── CannonBallast.js
    │   ├── Conveyor.js
    │   ├── ForgeHearth.js
    │   ├── RiggingBellows.js
    │   └── ShipEnvironment.js
    ├── levels/
    │   ├── Level1.js
    │   └── Level2.js
    └── systems/
        ├── AirPressureSystem.js
        ├── CollisionSystem.js
        ├── HearthSystem.js
        └── InputHandler.js
```
