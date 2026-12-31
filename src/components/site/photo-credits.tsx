const credits = [
  {
    title: "1, Park HSR Layout - Bengaluru.jpg",
    source: "https://commons.wikimedia.org/wiki/File:1,_Park_HSR_Layout_-_Bengaluru.jpg",
    artist: "Goyaldevender",
    license: "CC BY-SA 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0",
    change: "Converted to WebP",
  },
  {
    title: "1st Sector, HSR Layout, Bengaluru, Karnataka, India - panoramio.jpg",
    source:
      "https://commons.wikimedia.org/wiki/File:1st_Sector,_HSR_Layout,_Bengaluru,_Karnataka,_India_-_panoramio.jpg",
    artist: "Christian Lederer",
    license: "CC BY 3.0",
    licenseUrl: "https://creativecommons.org/licenses/by/3.0",
    change: "Converted to WebP",
  },
  {
    title: "2, Park - HSR Layout, Bengaluru.jpg",
    source: "https://commons.wikimedia.org/wiki/File:2,_Park_-_HSR_Layout,_Bengaluru.jpg",
    artist: "Goyaldevender",
    license: "CC BY-SA 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0",
    change: "Converted to WebP",
  },
  {
    title: "Landscaping in Swabhimaan Tree Park, Sector 4, HSR Layout, Bangalore.jpg",
    source:
      "https://commons.wikimedia.org/wiki/File:Landscaping_in_Swabhimaan_Tree_Park,_Sector_4,_HSR_Layout,_Bangalore.jpg",
    artist: "Devender Goyal",
    license: "CC BY-SA 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0",
    change: "Converted to WebP",
  },
  {
    title: "Palm Meadows Entrance 8-21-2010 10-01-04 AM.JPG",
    source:
      "https://commons.wikimedia.org/wiki/File:Palm_Meadows_Entrance_8-21-2010_10-01-04_AM.JPG",
    artist: "Amol.Gaitonde",
    license: "CC BY-SA 3.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0",
    change: "Cropped and converted to WebP",
  },
];

export function PhotoCredits() {
  return (
    <details className="container photo-credits">
      <summary>Indian photography · Sources &amp; credits</summary>
      <p>
        These photographs show places in India, not the actual Vidhi World site. Each photograph
        retains its listed Creative Commons licence.
      </p>
      <ul>
        {credits.map((photo) => (
          <li key={photo.source}>
            <a href={photo.source} target="_blank" rel="noreferrer">
              {photo.title}
            </a>{" "}
            — {photo.artist} ·{" "}
            <a href={photo.licenseUrl} target="_blank" rel="noreferrer">
              {photo.license}
            </a>{" "}
            · {photo.change}
          </li>
        ))}
      </ul>
    </details>
  );
}
