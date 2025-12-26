<?php
$morseAlphabet = [
    'A' => '.-', 'B' => '-...', 'C' => '-.-.', 'D' => '-..', 'E' => '.', 'F' => '..-.',
    'G' => '--.', 'H' => '....', 'I' => '..', 'J' => '.---', 'K' => '-.-', 'L' => '.-..',
    'M' => '--', 'N' => '-.', 'O' => '---', 'P' => '.--.', 'Q' => '--.-', 'R' => '.-.',
    'S' => '...', 'T' => '-', 'U' => '..-', 'V' => '...-', 'W' => '.--', 'X' => '-..-',
    'Y' => '-.--', 'Z' => '--..',
    '1' => '.----', '2' => '..---', '3' => '...--', '4' => '....-', '5' => '.....',
    '6' => '-....', '7' => '--...', '8' => '---..', '9' => '----.', '0' => '-----',
    ' ' => '/'
];

if (isset($_POST['action'])) {
    if ($_POST['action'] == 'encode' && isset($_POST['text'])) {
        $text = strtoupper($_POST['text']);
        $morseCode = '';
        foreach (str_split($text) as $char) {
            if (isset($morseAlphabet[$char])) {
                $morseCode .= $morseAlphabet[$char] . ' ';
            }
        }
        echo trim($morseCode);
    }

    if ($_POST['action'] == 'decode' && isset($_POST['morse'])) {
        $morse = trim($_POST['morse']);
        $morseChars = explode(' ', $morse);
        $decodedText = '';
        $morseToLetter = array_flip($morseAlphabet);
        foreach ($morseChars as $morseChar) {
            if (isset($morseToLetter[$morseChar])) {
                $decodedText .= $morseToLetter[$morseChar];
            }
        }
        echo $decodedText;
    }
}
?>