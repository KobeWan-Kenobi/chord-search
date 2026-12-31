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

async function filterChord(chordRoot) {
  const chords = chordResults.filter((c) => c.root == chordRoot);
  return chords;
}

async function showMultipleChords(chordArray) {
  const chordContainer = document.querySelector(".fret-board__wrapper");
  chordContainer.innerHTML = ""; // clear out old chords
  chordArray.forEach((chord) => {
    let fretBoardHtml = undefined;
    if (chord.barres.length > 0) {
      fretBoardHtml = createBarreFretBoardHtml(chord);
    } else {
      fretBoardHtml = createOpenFretBoardHtml(chord);
    }
    chordContainer.append(fretBoardHtml);
  });
}

async function showSingleChord(chord) {
  const chordContainer = document.querySelector(".fret-board__wrapper");
  chordContainer.innerHTML = "";
  let fretBoardHtml = undefined;
  console.log("showSingleChord(chord): ", chord);
  if (chord.barres.length > 0) {
    fretBoardHtml = createBarreFretBoardHtml(chord);
  } else {
    fretBoardHtml = createOpenFretBoardHtml(chord);
  }
  console.log(chord);
  chordContainer.append(fretBoardHtml);
}
function createOpenFretBoardHtml(chord) {
  const fingers = chord.fingers;
  const frets = chord.frets;
  const name = chord.name;
  const MAX_BASE_FRET = 2;
  const baseFret = chord.baseFret;
  // ex: baseFret of 5 is set up like so: <ol><li value="5"></li></ol>
  const fretsWithNoX = chord.frets.filter((fret) => !isNaN(fret) && fret != 0);
  const highestFret = Math.max(...fretsWithNoX);
  const lowestFret = Math.min(...fretsWithNoX);
  const fretRange = highestFret - lowestFret;
  console.log(fretRange);
  let fretBoardHtml = document.createElement("fret-board");
  fretBoardHtml.setAttribute("chord", name);
  fretBoardHtml.setAttribute("frets", Math.max(fretRange + 2, 4));

  if (baseFret > MAX_BASE_FRET) {
    console.log("baseFret > MAX_BASE_FRET == TRUE on chord: ", chord.name);
    const listItemHtml = document.createElement("li");
    listItemHtml.setAttribute("value", baseFret - 1);
    const orderedListHtml = document.createElement("ol");
    orderedListHtml.appendChild(listItemHtml);
    fretBoardHtml.appendChild(orderedListHtml);
  }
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
      stringNote.setAttribute("fret", frets[i] - baseFret + 1);
    }
    fretBoardHtml.appendChild(stringNote);
  }
  return fretBoardHtml;
}

function createBarreFretBoardHtml(chord) {
  const fingers = chord.fingers;
  const frets = chord.frets;
  const name = chord.name;
  const MAX_BASE_FRET = 2;
  const baseFret = chord.baseFret;

  // remove 'x' characters, then compute fretRange, which will later be used to determine amount of frets displayed

  const fretsWithNoX = chord.frets.filter((fret) => !isNaN(fret));

  // this dang spread operator will be the death of me
  const fretRange = Math.max(...fretsWithNoX) - Math.min(...fretsWithNoX);
  console.log(fretRange);
  let fretBoardHtml = document.createElement("fret-board");
  fretBoardHtml.setAttribute("chord", name);
  fretBoardHtml.setAttribute("frets", Math.max(fretRange + 2, 4));
  // check starting fret
  // ex: baseFret of 5 is set up like so: <ol><li value="5"></li></ol>
  if (baseFret > MAX_BASE_FRET) {
    console.log("baseFret > MAX_BASE_FRET == TRUE");
    const listItemHtml = document.createElement("li");
    listItemHtml.setAttribute("value", baseFret - 1); // subtract one to give markings space
    const orderedListHtml = document.createElement("ol");
    orderedListHtml.appendChild(listItemHtml);
    fretBoardHtml.appendChild(orderedListHtml);
  }
  let barre = chord.barres[0]; // assumes there's only one barre in the chord
  let barreLength = barre.to - barre.from + 1;

  barre.fulfilled = false;
  const offset = baseFret == 1 ? 1 : 2; // move the chord up if baseFret is not 1 to prevent covering the baseFret number
  for (let i = 0; i < 6; i++) {
    let stringNote = undefined;

    // frets can be muted(x), open(0), or fretted (!= 0)
    // check for barres

    // create new barre if there's a barre on the current fret

    if (barre && frets[i] === barre.fret && !barre.fulfilled) {
      stringNote = document.createElement("string-note");
      stringNote.setAttribute("string", 6 - i);

      stringNote.setAttribute("barre", barreLength);
      stringNote.setAttribute("fret", frets[i] - baseFret + offset); // move chord up to give base fret some breathing room
      stringNote.setAttribute("finger", fingers[i]);
      barre.fulfilled = true;
      // muted string
    } else if (frets[i] === "x") {
      stringNote = document.createElement("string-note");
      stringNote.setAttribute("string", 6 - i);
      stringNote.setAttribute("mute", true);
      // open string
    } else if (frets[i] === 0) {
      stringNote = document.createElement("string-note");
      stringNote.setAttribute("string", 6 - i); // Strings are numbered from 5 (low E) to 0 (high E)
      stringNote.setAttribute("open", true);
      // fretted string, but not part of a barre
    } else if (frets[i] != barre.fret) {
      stringNote = document.createElement("string-note");
      stringNote.setAttribute("string", 6 - i); // Strings are numbered from 5 (low E) to 0 (high E)
      stringNote.setAttribute("finger", fingers[i]);
      stringNote.setAttribute("fret", frets[i] - baseFret + offset);
    }

    if (stringNote) {
      fretBoardHtml.appendChild(stringNote);
    }
  }
  return fretBoardHtml;
}
async function onSearchChange(event) {
  const chordEntry = await filterChord(event.target.value);
  showMultipleChords(chordEntry);
}
let chordResults = [];
async function main() {
  const chordsPromise = await fetchChords();
  chordResults = await chordsPromise;
  showMultipleChords(chordResults);
}

main();
