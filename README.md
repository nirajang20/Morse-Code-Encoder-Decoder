# Interactive Morse Simulator

An interactive web application that allows users to encode text to Morse code, decode Morse code to text, and visualize the Morse code structure through an interactive binary tree.

## Features

- **Real-time Encoding**: Type text and instantly see the corresponding Morse code.
- **Real-time Decoding**: Enter Morse code to translate it back into text.
- **Visual Morse Tree**: A dynamic visualization of the Morse code binary tree structure.
- **Audio Simulation**: Play back the Morse code with authentic audio tones.
- **Visual Playback**: Watch the path light up on the visual tree as the Morse code is played.

## How to Use

1.  **Encode Text**:
    -   Enter text into the "Encode" text area.
    -   The Morse code will appear in the output box below it.
    -   Click the "Play" button (triangle icon) at the top of the tree to hear the Morse code and see the visualization.

2.  **Decode Morse**:
    -   Enter Morse code (using `.` and `-`) into the "Decode" text area.
    -   Separate letters with spaces and words with `/`.
    -   The decoded text will appear in the output box below it.

## Installation & Setup

### Client-Side Only (JavaScript)
Simply open `index.html` in any modern web browser. The core functionality (encoding, decoding, visualization, audio) is handled entirely by JavaScript.

### Server-Side (Optional PHP)
The project includes a `morse_handler.php` file which provides server-side encoding/decoding capabilities. To use this:
1.  Host the files on a PHP-enabled server (e.g., Apache, Nginx).
2.  You can extend the application to make POST requests to `morse_handler.php` with `action=encode` or `action=decode`.

## Technologies Used

-   **HTML5**: Structure and layout.
-   **CSS3**: Styling and animations.
-   **JavaScript (Vanilla)**: Logic for encoding/decoding, DOM manipulation, Web Audio API implementation, and tree visualization.
-   **PHP**: Backend script for server-side processing (optional).

## Project Structure

-   `index.html`: Main application file.
-   `script.js`: Contains all the logic for the application, including the Morse dictionary, tree generation, and audio engine.
-   `style.css`: Stylesheet for the application.
-   `morse_handler.php`: PHP script for server-side Morse handling.
-   `morse-code.png`: Project icon/asset.

## License

This project is open source and available for personal and educational use.
