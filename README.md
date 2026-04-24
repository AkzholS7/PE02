# PE02
PE02
# Input

The input of this program is a list of movie objects created inside the MovieList component. Each movie object includes a title, genre, and release year. The user also provides input by selecting a genre from the dropdown menu. Another input happens when the user clicks on a movie card. These inputs allow the React application to display movie data, filter the list, and respond to user actions.

# Process

The program uses a React functional component and the useState hook to manage the selected genre. First, the movie list is stored as an array. Then the program creates a list of unique genres for the dropdown menu. When the user selects a genre, React updates the selectedGenre state. The program filters the movie list based on that selected genre. If “All Genres” is selected, all movies are displayed. When a movie card is clicked, an alert shows the movie title.

# Output

The output is a web page that displays a list of movies with their title, genre, and release year. The user can filter the movies by genre using the dropdown menu. The page updates automatically based on the selected genre. When the user clicks a movie, an alert appears showing the selected movie title.