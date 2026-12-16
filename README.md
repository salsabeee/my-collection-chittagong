# My Collection – Places in Chittagong

**Course:** CSE-2340 Software Development 1  
**Student name:** Salsabil Rahaman  
**Student ID:** C253226  
**Topic:** Places in Chittagong

## About the project

My Collection is a small React website about interesting places in Chittagong. Visitors can see a collection of places, search by name, category or area, and open a separate details page for each place.

## How to run

You need Node.js 22 or higher.

```bash
npm install
npm install react-router-dom
npm run dev
```

Open the local address shown in the terminal (usually `http://localhost:5173`).

To create a production build:

```bash
npm run build
```

## Pages

- `/` – Home page and the total number of places in the collection.
- `/items` – Searchable list of places.
- `/items/:id` – Details of one place.
- `/about` – Student and project information.
- Any unknown address – 404 page with a link home.

## Main React requirements used

- `NavLink` for navigation and active-page styling.
- `ItemCard` component receives an item through props.
- `.map()` and a unique `key` to display the cards.
- `useState` to store the search text.
- `filter()` to search the collection as the user types.
- A count line showing how many results are visible.
- `useParams` to read the item ID from the URL.
- A not-found message for an invalid item ID.
- Responsive CSS for narrow screens.

## What was hardest

[Write one honest sentence about the part that was hardest for you.]

## Notes

The collection data is stored locally in `src/data/items.js`. The project does not use an API, login system, database, CSS framework or component library. Place descriptions and images are included as sample project content; review them and make any changes you want before submission.


## Photo sources and credits

The place photos are linked to Wikimedia Commons file pages using Special:FilePath. They load from the internet, so an internet connection is needed. Please keep these source links and review each file's license/attribution details before publishing or redistributing the project.

- Patenga Sea Beach: https://commons.wikimedia.org/wiki/File:Patenga_sea_beach,Chittagong.jpg
- Foy's Lake: https://commons.wikimedia.org/wiki/File:Foy's_Lake_Chittagong.JPG
- CRB / DC Hill image: https://commons.wikimedia.org/wiki/Category:DC_Hill,_Chattagram
- Batali Hill: https://commons.wikimedia.org/wiki/Category:Batali_Hill
- Chittagong War Cemetery: https://commons.wikimedia.org/wiki/File:Chittagong_War_Cemetery,_Chattogram,_Bangladesh.jpg
- Ethnological Museum: https://commons.wikimedia.org/wiki/File:Ethnological_Museum_of_Chittagong.JPG
- Karnaphuli River: https://commons.wikimedia.org/wiki/File:Karnaphuli_River.jpg
