
<div align="center">

  <img src="./Inprisonmath/Index/assets/Images/Icon.png"
       alt="InPrisonMath Logo"
       width="150">

  <h1>InPrisonMath</h1>

  <p>
    An educational game combining mathematics,
    English and gamification.
  </p>

  ![Version](https://img.shields.io/badge/version-1.1.0-blue)
  ![QA Tests](https://img.shields.io/badge/QA%20tests-20%2F20%20passed-brightgreen)
  ![Status](https://img.shields.io/badge/status-stable-brightgreen)
  ![Platform](https://img.shields.io/badge/platform-web-181717?style=for-the-badge)

  ![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
  ![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
  ![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)

</div>

---

## About the Project

InPrisonMath is an educational web game developed
by students at UNIVEM (Centro Universitário
Eurípides de Marília), Brazil.

The project combines mathematical reasoning,
English reading practice and gamification to
create an interactive learning experience.

Players solve randomly generated mathematical
problems written in English, earning points
according to their accuracy and response time.

The application also provides performance
statistics and educational reports that can
support classroom activities.

## Project Objectives

- Encourage mathematical reasoning.
- Promote English reading comprehension.
- Increase student engagement through gamification.
- Provide feedback on individual performance.
- Support teachers with educational reports.
- Apply software development concepts to a
  real educational context.

## Features

### Gameplay

- 15 rounds per game.
- Randomly generated division problems.
- Four shuffled answer alternatives.
- Three difficulty levels.
- Configurable countdown timer.
- Dynamic scoring system.
- Progress tracking.
- Visual and audio feedback.
- Individual performance ranking.

### Personalization

- Dark and light theme options.
- Configurable difficulty.
- Time limits of 10, 15 or 20 seconds.
- Sound activation and deactivation.
- Volume control.
- Saved player information.

### Performance and Statistics

- Final score.
- Correct and incorrect answers.
- Accuracy percentage.
- Personal best score.
- Number of games played.
- Accumulated performance statistics.
- Achievement system.

### Educational Reports

- Individual student performance summary.
- Results copied to the clipboard.
- Downloadable TXT reports.
- Local storage of player statistics.

## Technology Stack

| Technology | Purpose |
|------------|---------|
| HTML5 | Application structure |
| CSS3 | Styling and responsive layout |
| JavaScript | Game logic and interactions |
| LocalStorage | Local data persistence |
| Web Audio API | Sound effects |
| HTML Audio API | Background music |
| Clipboard API | Copying game results |
| Blob API | TXT report generation |
| Firebase | Experimental multiplayer integration |

## Game Mechanics

Each game consists of 15 rounds.

Players answer mathematical division questions
within a configurable time limit.

### Scoring System

| Action | Score |
|--------|-------|
| Correct answer | Remaining time x 10 |
| Incorrect answer | -50 points |
| Time expired | -50 points |

The minimum score is zero.

### Difficulty Levels

| Level | Dividend | Divisor |
|-------|----------|---------|
| Easy | 1-20 | 1-5 |
| Medium | 10-59 | 2-9 |
| Hard | 20-119 | 2-11 |

Results are rounded to two decimal places.

### Ranking System

| Rank | Required Score |
|------|----------------|
| Elite Inprison | 800+ |
| Advanced | 500-799 |
| Apprentice | 250-499 |
| Beginner | 0-249 |

The current ranking system represents individual
player performance rather than a global
multiplayer leaderboard.

## Application Architecture

The application uses a client-side architecture
with JavaScript files organized according to
their responsibilities.

```mermaid
flowchart TD
    A[Player] --> B[User Interface]
    B --> C[Game Engine]
    C --> D[Question Generator]
    C --> E[Timer]
    C --> F[Scoring System]
    C --> G[Ranking System]
    C --> H[Audio System]
    C --> I[Performance Reports]
    I --> J[LocalStorage]
    I --> K[TXT Export]
    L[Firebase] -.-> M[Experimental Rooms]
```

## Project Structure

```text
inprisonmath-v1.0/
|
|-- README.md
|
`-- Inprisonmath/
    `-- Index/
        |-- index.html
        |-- style.css
        |-- game.js
        |-- audio.js
        |-- firebase.js
        |-- ranking.js
        |-- rooms.js
        |-- score.js
        |-- timer.js
        |-- ui.js
        |
        `-- assets/
            |-- Images/
            |   `-- Icon.png
            |
            `-- music/
                |-- Menu.mp3
                `-- background.mp3
```

## Source Code Organization

| File | Responsibility |
|------|----------------|
| index.html | Application interface |
| style.css | Styling and animations |
| game.js | Game flow and question generation |
| audio.js | Music and sound effects |
| score.js | Score management |
| timer.js | Countdown timer |
| ranking.js | Individual ranking |
| ui.js | Interface, achievements and reports |
| firebase.js | Experimental Firebase configuration |
| rooms.js | Experimental multiplayer room logic |

## Getting Started

### Prerequisites

- A modern web browser.
- Git, for cloning the repository.
- Python 3, if using the suggested local server.

No npm installation is required for the
current single-player version.

### Installation

Clone the repository:

```bash
git clone https://github.com/DanielGoncalvesDev/inprisonmath-v1.0.git
```

Navigate to the application directory:

```bash
cd inprisonmath-v1.0/Inprisonmath/Index
```

Start a local development server:

```bash
python -m http.server 8000
```

Open the following address in your browser:

```text
http://localhost:8000/index.html
```

Alternatively, use the Live Server extension
in Visual Studio Code.

## How to Play

1. Open the application.
2. Enter your player name.
3. Configure the difficulty and time limit.
4. Start the game.
5. Select the correct mathematical answer
   before the countdown reaches zero.
6. Complete all 15 rounds.
7. Review your final performance.
8. Copy or download your results.

## Data Persistence

The current version uses the browser's
LocalStorage API to store:

- Player name.
- Personal best score.
- Number of games played.
- Total correct answers.
- Total incorrect answers.
- Sound preferences.
- Volume preferences.

These records are stored locally in the
browser and are not synchronized across devices.

Users can remove saved information through
the settings panel.

## Multiplayer Development

The repository includes experimental Firebase
configuration and multiplayer room logic.

However, these scripts are not currently loaded
by the main HTML page.

The current playable version is single-player.

Multiplayer synchronization, shared rankings
and secure player authentication remain
development objectives.


## Known Limitations

- The current playable version is single-player.
- Multiplayer functionality remains experimental.
- Player statistics are stored locally in the browser.
- Global online rankings are not yet available.
- Audio playback depends on browser autoplay policies.
- Responsive design has been validated through browser emulation.
- Physical mobile device testing is not yet confirmed.
- Automated test coverage is not yet available.
- Firebase security rules require validation before multiplayer deployment.


## Quality Assurance

InPrisonMath v1.1.0 successfully completed its planned
manual quality assurance process.

| Metric | Result |
|---|---|
| Total test cases | 20 |
| Passed | 20 |
| Failed | 0 |
| Pending | 0 |
| Pass rate | 100% |
| Testing date | December 5, 2026 |

### Validated Features

- Gameplay and scoring
- Player input validation
- Timer and game transitions
- TXT export and clipboard
- Audio management
- Local storage persistence
- Browser console validation
- Responsive design using browser emulation

Automated testing and physical mobile device testing
are planned for future releases.

## Development Roadmap

### v1.1.0 — Stability & User Experience

- [x] Gameplay stability
- [x] Input validation
- [x] Security improvements
- [x] Audio management
- [x] Responsive design
- [x] Accessibility improvements
- [x] Standardized reports
- [x] Quality assurance (20/20)
- [x] Professional documentation
- [x] Changelog
- [ ] Official GitHub release
- [ ] GitHub Pages deployment

### v1.2.0 — Multiplayer Update

- [ ] Firebase integration
- [ ] Online game rooms
- [ ] Real-time synchronization
- [ ] Global leaderboard
- [ ] Automated testing

### v1.3.0 — Educational Expansion

- [ ] New mathematical operations
- [ ] Advanced difficulty levels
- [ ] Enhanced teacher reports
- [ ] Student performance dashboard

### v2.0.0 — Educational Platform

- [ ] User authentication
- [ ] Student and teacher accounts
- [ ] Cloud-based statistics
- [ ] Classroom management

## Changelog

See [CHANGELOG.md](CHANGELOG.md) for the complete
version history.

## Academic Context

InPrisonMath was developed as an educational
software project by students at UNIVEM.

The project explores practical concepts of
web development, programming logic,
gamification and educational technology.

## Contributors

- [Daniel Gonçalves](https://github.com/DanielGoncalvesDev)
- UNIVEM student development team.

## License

A software license has not yet been defined
for this repository.

## Contact

GitHub:
[DanielGoncalvesDev](https://github.com/DanielGoncalvesDev)

---

<div align="center">

  <strong>InPrisonMath</strong>

  Learning through technology, logic and interaction.

  Developed in an academic environment — Brazil.

</div>
