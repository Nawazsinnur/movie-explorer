README.md
markdown
#Movie Explorer
Movie Explorer is a modern web app written in React to search, explore, and favorite movies based on the Open Movie Database API.
It features a beautiful cinematic UI, clean reusable components, and global state management using React Context API.
Features
-Search Movies: Instantly find movies by title using OMDb API data.
-Movie Information: See posters, release year, and IMDb link.
-Favorite System: Add movies to your list of favorites or remove them easily.
-Modern Design: Neon-glow UI, smooth transitions, and fully responsive layout.
- State Management: Context API is handled for clean global state control.

API Used
OMDb API (Open Movie Database)
Base URL:
[https://www.omdbapi.com/?apikey=518e230d]
Example Request:
[https://www.omdbapi.com/?apikey=518e230d&s=Avengers]

Response Data Include:
- Movie Title
- Year of Release
- IMDB ID
- Poster Image
Learn more here → https://www.omdbapi.com/

Tech Stack
React.js(Frontend framework)
-React Router DOM(Routing)
-Context API(Global state management)
-Custom CSS (index.css) (UI design)
OMDb API: Public movie data source

Project Structure
movie-explorer/
│
├── src/
│   ├── components/
│   │   ├── Header.jsx
│   │   ├── SearchBar.jsx
│   │   ├── MovieList.jsx
│   │   ├── MovieCard.jsx
│   │   ├── MovieDetails.jsx
│   │   └── Favorites.jsx
│   ├── context/
│   │   └── AppContext.jsx
│   ├── pages/
│   │   ├── Home.jsx
│   │   ├── Details.jsx
│   │   └── Favorites.jsx
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
└── package.json

How to Run the Project
1.Clone the repository
bash
git clone https://github.com/Nawazsinnur/movie-explorer.git

2. Go into the project directory
bash
cd movie-explorer
3.Install dependencies
bash
npm install
4. Start the development server
bash
npm run dev 
5.Open your app in the browser http://localhost:5173/ Overview Pages *Home Page:Shows trending/default movies.
* Search Page: Find movies by title dynamically.
*Details Page: Opens IMDb details in a new tab.
*Favorites Page:View and manage your saved favorites. License This project is open-source and licensed to be freely used for educational purposes and learning. Author Nawaz Sinnur Built with  using React.js and OMDb API. 
GitHub Repo → [https://github.com/Nawazsinnur/movie-explorer](https://github.com/Nawazsinnur/movie-explorer)
