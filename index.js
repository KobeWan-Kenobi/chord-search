async function fetchChords() {
  const res = await fetch("https://openguitarchords.com/data/chords.json");

  const results = await res.json();
  console.log(results.chords);
  return results.chords;
}

async function searchChord(chordSymbol) {
  const chord = chordSymbol.find((c) => c.symbol == chordSymbol);
  return chord;
}

async function showAllChords(chordArray) {
  const chordContainer = document.querySelector(".fret-board__wrapper");
  chordArray.forEach((chord) => {
    const fretBoardHtml = createFretBoardHtml(
      chord.fingers,
      chord.frets,
      chord.name,
    );
    console.log("fretBoardHtml: ", fretBoardHtml);
    chordContainer.append(fretBoardHtml);
  });
}
/* features to add:
   1) barre chords,
   2) barre chords past 3rd fret need a reference fret, so fingers don't go out of the diagram
   3) 
*/

function createFretBoardHtml(fingers, frets, chordName) {
  let fretBoardHtml = document.createElement("fret-board");
  fretBoardHtml.setAttribute("chord", chordName);
  for (let i = 0; i < 6; i++) {
    let stringNote = document.createElement("string-note");
    stringNote.setAttribute("string", 6 - i); // Strings are numbered from 6 (low E) to 1 (high E)

    // frets can be muted(x), open(0), or fretted (!= 0)
    if (frets[i] === "x") {
      stringNote.setAttribute("mute", true);
    } else if (frets[i] === 0) {
      stringNote.setAttribute("open", true);
    } else if (frets[i] != 0) {
      stringNote.setAttribute("finger", fingers[i]);
      stringNote.setAttribute("fret", frets[i]);
    }
    fretBoardHtml.appendChild(stringNote);
  }
  return fretBoardHtml;
}

function onSearchChange(event) {
  const chordQuery = event.target.value;
  displayChord(event.target.value);
}

async function main() {
  const chordsPromise = await fetchChords();
  const chordResults = await chordsPromise;
  showAllChords(chordResults);
}

main();
