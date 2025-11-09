// Create JSON object with your favorite singers
const singers = [
  {
    name: "Adele",
    bestSong: "Rolling in the Deep",
    details: "Born: May 5, 1988 | Hometown: London, England"
  },
  {
    name: "The Weeknd",
    bestSong: "Blinding Lights",
    details: "Born: Feb 16, 1990 | Hometown: Toronto, Canada"
  },
  {
    name: "Ed Sheeran",
    bestSong: "Perfect",
    details: "Born: Feb 17, 1991 | Hometown: Halifax, England"
  },
  {
    name: "Beyoncé",
    bestSong: "Halo",
    details: "Born: Sept 4, 1981 | Hometown: Houston, Texas"
  }
];

// Function to populate table
window.onload = function() {
  const tableBody = document.querySelector("#singerTable tbody");

  singers.forEach(singer => {
    const row = document.createElement("tr");

    row.innerHTML = `
      <td class="text-center">${singer.name}</td>
      <td class="text-center">${singer.bestSong}</td>
      <td>${singer.details}</td>
    `;

    tableBody.appendChild(row);
  });
};
