// Create a playlist array with at least four songs
const playlist = ["Bohemian Rhapsody", "Blinding Lights", "Levitating", "Smells Like Teen Spirit"];

// Access the first song (index 0)
console.log("Now playing: " + playlist[0]);

// Access the third song (index 2) and store it in a variable
const upNext = playlist[2];
console.log("Up next is: " + upNext);

// Change the second song (index 1) to a new song
playlist[1] = "Shape of You";

// Log the updated playlist
console.log("Updated playlist:", playlist);

// --------- CHALLENGE --------- //
// Access the last element without knowing the exact index
const lastSong = playlist[playlist.length - 1];
console.log("Last in the playlist: " + lastSong);
