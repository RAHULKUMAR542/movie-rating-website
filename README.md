# 🎬 Movie Rating App

A modern, interactive movie listing and rating web application built with vanilla JavaScript. Browse, search, rate, and add your favorite movies with a sleek dark theme interface.

![Movie App Screenshot](https://via.placeholder.com/800x400/1a1a1a/ffffff?text=Movie+Rating+App+Screenshot)

## ✨ Features

### 🎯 Core Functionality
- **Movie Grid Display**: Responsive grid layout showcasing movie posters, titles, release years, and user ratings
- **Interactive Rating System**: 5-star rating system with clickable stars and average rating display
- **Real-time Search**: Instant search filtering by movie title as you type
- **Add Custom Movies**: User-friendly form to add new movies with validation
- **Persistent Storage**: Added movies and ratings saved locally using localStorage

### 🔧 Advanced Features
- **Multiple Sorting Options**:
  - Sort by Title (A-Z)
  - Sort by Year (Newest first)
  - Sort by Rating (Highest rated first)
  - Reset to original order
- **Responsive Design**: Optimized for desktop, tablet, and mobile devices
- **Error Handling**: Graceful fallbacks for missing images and network issues
- **Modern UI**: Dark theme with smooth hover effects and clean card-based design

## 🛠️ Technologies Used

- **HTML5**: Semantic markup and accessibility
- **CSS3**: Modern styling with Grid and Flexbox layouts
- **JavaScript (ES6+)**: Dynamic functionality, DOM manipulation, and localStorage
- **JSON**: Structured data storage for movie information

## 📁 Project Structure

```
movie-listing-website/
├── index.html          # Main HTML structure
├── styles.css          # Styling and responsive design
├── script.js           # Application logic and interactivity
├── movies.json         # Pre-loaded movie data
└── README.md           # Project documentation
```

## 🚀 Setup and Installation

### Prerequisites
- Modern web browser (Chrome, Firefox, Safari, Edge)
- Local web server (recommended for best experience)

### Quick Start
1. **Download/Clone** the project files to your local machine

2. **Navigate** to the project directory:
   ```bash
   cd moving-listing-website
   ```

3. **Start a local server** (recommended):
   ```bash
   # Using Python (if installed)
   python -m http.server 8000

   # Using Node.js (if installed)
   npx http-server -p 8000

   # Or use any local server of your choice
   ```

4. **Open in browser**:
   - Visit `http://localhost:8000` (or your server URL)
   - Open `index.html` directly (may have CORS limitations)

## 📖 Usage Guide

### Browsing Movies
- Movies are displayed in a responsive grid
- Each movie card shows poster, title, year, and average rating
- Scroll to view all movies

### Searching Movies
- Use the search bar at the top to filter movies by title
- Search is case-insensitive and works in real-time
- Clear search to show all movies

### Rating Movies
- Click on stars (★) below each movie to rate it 1-5 stars
- Your ratings are saved locally and persist across sessions
- Average rating is calculated and displayed for each movie

### Sorting Movies
- **Sort by Title**: Alphabetical order (A-Z)
- **Sort by Year**: Newest releases first
- **Sort by Rating**: Highest rated movies first
- **Reset**: Return to original order

### Adding New Movies
1. Click the **"Add Movie"** button
2. Fill in the form fields:
   - **Movie Title**: Full movie name
   - **Release Year**: 4-digit year
   - **Poster URL**: Direct link to movie poster image
3. Click **"Add Movie"** to save
4. Click **"Cancel"** to close without saving

## 📊 Data Structure

### Movie Object Format
```json
{
  "title": "Inception",
  "year": 2010,
  "poster": "https://upload.wikimedia.org/wikipedia/en/7/7f/Inception_ver3.jpg",
  "userRatings": [5, 4, 5, 3]  // Array of user ratings (1-5)
}
```

### Key Properties
- `title`: Movie title (string)
- `year`: Release year (number)
- `poster`: Poster image URL (string)
- `userRatings`: Array of user ratings (numbers 1-5)

## 🎨 Customization

### Adding More Movies
Edit `movies.json` to add more movies to the initial collection:
```json
[
  {
    "title": "Your Movie Title",
    "year": 2023,
    "poster": "https://example.com/poster.jpg"
  }
]
```

### Styling Modifications
- Modify `styles.css` for custom themes and layouts
- Change color variables for different themes
- Adjust grid columns for different screen sizes

### Feature Extensions
- Add genre filtering by extending the movie data structure
- Implement favorite movies functionality
- Add movie details modal with additional information

## 🔧 Development

### Code Structure
- **HTML**: Clean semantic markup with accessibility in mind
- **CSS**: Modular styles with responsive breakpoints
- **JavaScript**: ES6+ features with modern DOM APIs
- **Data Flow**: JSON → localStorage → DOM rendering

### Browser Support
- Chrome 70+
- Firefox 65+
- Safari 12+
- Edge 79+

## 🚀 Future Enhancements

- [ ] **Movie Details Modal**: Click movies for detailed information
- [ ] **Genre Filtering**: Add genre tags and filtering options
- [ ] **Favorites System**: Mark and manage favorite movies
- [ ] **Data Export/Import**: Backup and restore user data
- [ ] **Offline Support**: Service worker for offline functionality
- [ ] **API Integration**: Fetch movie data from external APIs
- [ ] **User Authentication**: Personal accounts and cloud sync
- [ ] **Advanced Search**: Filter by year, rating, genre
- [ ] **Image Upload**: Local poster upload functionality

## 🤝 Contributing

Contributions are welcome! Here's how you can help:

1. **Fork** the repository
2. **Create** a feature branch: `git checkout -b feature-name`
3. **Make** your changes and test thoroughly
4. **Commit** your changes: `git commit -m 'Add some feature'`
5. **Push** to the branch: `git push origin feature-name`
6. **Submit** a pull request

### Adding Movies
- Ensure poster URLs are reliable and high-quality
- Include accurate release years
- Test that titles display correctly in the grid

## 📄 License

This project is open source and available under the **MIT License**. Feel free to use, modify, and distribute the code for personal and commercial projects.

## 🙏 Acknowledgments

- Movie data and posters sourced from Wikipedia and public domains
- Icons and UI inspiration from modern web design trends
- Built with vanilla JavaScript for maximum compatibility

---

**Enjoy rating your favorite movies! 🍿**