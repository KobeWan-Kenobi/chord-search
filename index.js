async function fetchChords() {
  const res = await fetch("https://openguitarchords.com/data/chords.json");

  const results = await res.json();
  console.log(results.chords);
  return results.chords;
}

async function searchChord(chordSymbol) {
  const chord = chordSymbol.find((c) => c.symbol == chordSymbol);
  console.log(chord);
  return chord;
}

async function displayChord(chordEntry) {
  const chordContainer = document.querySelector(".fret-board__wrapper");
  chordContainer.innerHTML = "";
  const fretBoard = createFretBoard(
    chordEntry.fingers,
    chordEntry.frets,
    chordEntry.name,
  );
  chordContainer.appendChild(fretBoard);
}
/* features to add:
   1) barre chords,
   2) barre chords past 3rd fret need a reference fret, so fingers don't go out of the diagram
   3) 
*/

async function displayMultipleChords(chordArray) {
  console.log("displayMultipleChords()");
  console.log("displayMultipleChords() chordArray: ", chordArray);
  chordArray.forEach((chord) => {
    displayChord(chord);
    console.log("displayChord()");
  });
}
function createFretBoard(fingers, frets, chordName) {
  let fretBoard = document.createElement("fret-board");
  fretBoard.setAttribute("chord", chordName);
  for (let i = 0; i < 6; i++) {
    let stringNote = document.createElement("string-note");
    stringNote.setAttribute("string", 6 - i); // Strings are numbered from 6 (low E) to 1 (high E)

    // frets can be muted(x), open(0), or fretted (!= 0)
    if (frets[i] === "x") {
      stringNote.setAttribute("mute", true);
    } else if (frets[i] === 0) {
      stringNote.setAttribute("open", true);
    } else if (frets[i] != 0) {
      console.log(frets[i]);
      stringNote.setAttribute("finger", fingers[i]);
      stringNote.setAttribute("fret", frets[i]);
    }
    fretBoard.appendChild(stringNote);
  }
  return fretBoard;
}

function onSearchChange(event) {
  const chordQuery = event.target.value;
  displayChord(event.target.value);
}

async function main() {
  const chordsPromise = await fetchChords();
  const chordResults = await chordsPromise;
  displayMultipleChords(chordResults);
}

main();
