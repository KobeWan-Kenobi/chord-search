async function fetchChords() {
  const res = await fetch("https://openguitarchords.com/data/chords.json");

  const results = await res.json();
  return results.chords;
}
// input chordSymbol; output: chord entry from array
async function searchChord(chordSymbol) {
  const chord = chordResults.find((c) => c.symbol == chordSymbol);
  return chord;
}

async function showAllChords(chordArray) {
  const chordContainer = document.querySelector(".fret-board__wrapper");
  chordArray.forEach((chord) => {
    const fretBoardHtml = createFretBoardHtml(chord);
    chordContainer.append(fretBoardHtml);
  });
}
/* features to add:
   1) barre chords,
   2) barre chords past 3rd fret need a reference fret, so fingers don't go out of the diagram
   3) 
*/
async function showSingleChord(chord) {
  const chordContainer = document.querySelector(".fret-board__wrapper");
  chordContainer.innerHTML = "";
  console.log(chord);
  const fretBoardHtml = createFretBoardHtml(chord);
  console.log("showSingleChord fretBoardHtml: ", fretBoardHtml);
  chordContainer.append(fretBoardHtml);
}
function createFretBoardHtmlOld(chord) {
  const fingers = chord.fingers;
  const frets = chord.frets;
  const name = chord.name;
  let fretBoardHtml = document.createElement("fret-board");
  fretBoardHtml.setAttribute("chord", name);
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

function createFretBoardHtml(chord) {
  const fingers = chord.fingers;
  const frets = chord.frets;
  const name = chord.name;
  let fretBoardHtml = document.createElement("fret-board");
  fretBoardHtml.setAttribute("chord", name);
  let containsBarre = false;
  let barreLength = 0;
  if (chord.barres.length != 0) {
    containsBarre = true;
    barreLength = chord.barres[0].to - chord.barres[0].from + 1;
  }

  for (let i = 0; i < 6; i++) {
    let stringNote = document.createElement("string-note");
    stringNote.setAttribute("string", 6 - i); // Strings are numbered from 6 (low E) to 1 (high E)

    // frets can be muted(x), open(0), or fretted (!= 0)
    // check for barres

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
async function onSearchChange(event) {
  const chordEntry = await searchChord(event.target.value);
  console.log("chordEntry: ", chordEntry);
  showSingleChord(chordEntry);
}
let chordResults = [];
async function main() {
  const chordsPromise = await fetchChords();
  chordResults = await chordsPromise;
  showAllChords(chordResults);
}

main();
