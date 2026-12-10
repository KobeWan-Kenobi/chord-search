const chordsPromise = fetchChords();

async function fetchChords() {
  const res = await fetch("https://openguitarchords.com/data/chords.json");

  const results = await res.json();
  return results.chords;
}

async function searchChord(chordSymbol) {
  const chords = await chordsPromise;
  const chord = chords.find((c) => c.symbol == chordSymbol);
  return chord;
}

async function displayChord(chordSymbol) {
  const chord = await searchChord(chordSymbol);
  const chordContainer = document.querySelector(".chord__container");
  chordContainer.innerHTML = `
    <h2>${chord.symbol}</h2>
    <p>${chord.fingering}</p>
    <p>${chord.notes.join(", ")}</p>
  `;
}

async function main() {
  await displayChord("Cmaj7");
}

main();
