# My Collection: Places in Chittagong

A responsive React web application that showcases popular places in Chittagong, Bangladesh. Users can browse the collection, search by name, and open a details page for each place.

The project demonstrates React components, props, state management, React Router, dynamic rendering, and basic user interaction.

**GitHub Repository:** [My Collection: Places in Chittagong](https://github.com/salsabeee/my-collection-chittagong)

---

## Features

- **Home page:** A short introduction to the collection with a link to explore it.
- **Explore places:** Browse 8 popular places in Chittagong, shown as reusable cards.
- **Search:** Filter the collection by place name.
- **Place details:** A separate page with detailed information about each place.
- **About page:** Information about the project and its author.
- **404 page:** A custom Not Found page for invalid routes.
- **Responsive design:** A clean layout that adapts to different screen sizes.

---

## Places in the Collection

1. Patenga Sea Beach
2. Foy's Lake
3. DC Hill
4. CRB
5. Batali Hill
6. Chittagong War Cemetery
7. Ethnological Museum
8. Karnaphuli River

---

## Technologies Used

| Technology | Purpose |
|---|---|
| React | Building the user interface |
| Vite | Development environment and build tool |
| React Router DOM | Page navigation |
| JavaScript (ES6) | Application logic |
| HTML5 | Page structure |
| CSS3 | Styling and responsive layout (no CSS framework) |
| Git & GitHub | Version control and project hosting |

---

## Project Structure

```text
my-collection-chittagong/
├── src/
│   ├── components/
│   │   ├── ItemCard.jsx
│   │   └── Layout.jsx
│   ├── data/
│   │   └── items.js
│   ├── pages/
│   │   ├── Home.jsx
│   │   ├── Items.jsx
│   │   ├── ItemDetails.jsx
│   │   ├── About.jsx
│   │   └── NotFound.jsx
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── index.html
├── package.json
├── package-lock.json
├── .gitignore
└── README.md
```

---

## How the Code Is Organized

| File | Responsibility |
|---|---|
| `main.jsx` | Entry point; renders the `App` component into the HTML document. |
| `App.jsx` | Sets up React Router and defines the application routes. |
| `components/Layout.jsx` | Shared layout used across all pages. |
| `components/ItemCard.jsx` | Reusable card that receives a place's data through props. |
| `data/items.js` | Stores the data for all places, including names, descriptions, and images. |
| `pages/Home.jsx` | Home page with an introduction and a link to the collection. |
| `pages/Items.jsx` | Lists all places and filters them using search text stored with `useState`. |
| `pages/ItemDetails.jsx` | Uses `useParams()` to find and display the selected place. |
| `pages/About.jsx` | Project and author information. |
| `pages/NotFound.jsx` | Shown when a user visits an invalid route. |
| `index.css` | Styles for layout, colors, spacing, typography, and responsiveness. |

---

## Getting Started

### Prerequisites

- Node.js
- npm
- A code editor (VS Code recommended)

### Installation

1. Clone the repository:

```bash
git clone https://github.com/salsabeee/my-collection-chittagong.git
```

2. Go to the project folder:

```bash
cd my-collection-chittagong
```

3. Install dependencies:

```bash
npm install
```

4. Start the development server:

```bash
npm run dev
```

5. Open the local URL shown in the terminal, usually `http://localhost:5173/`.

---

## What I Learned

- Creating reusable React components and passing data through props.
- Rendering lists with the `.map()` method.
- Managing user input with `useState` to build a search feature.
- Implementing page navigation with React Router and reading URL parameters with `useParams()`.
- Organizing a React project into components, pages, and data files.
- Styling a responsive interface with plain CSS.
- Using Git and GitHub to manage and publish a project.

The most challenging parts were implementing the search functionality and connecting each place's details page to React Router.

---

## Image Sources

The place photographs are hosted on Wikimedia Commons and loaded through online URLs, so an internet connection is required to display them. Please check the licensing information on the respective Wikimedia Commons file pages before reusing any image.

---

## Author

**Salsabil Rahaman**

Department of Computer Science and Engineering  
International Islamic University Chittagong (IIUC)

*Made with curiosity and a little love for my city.*
