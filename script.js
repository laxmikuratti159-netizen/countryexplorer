let allCountries = [
  { name: "India", capital: "New Delhi", population: 1417173173, region: "Asia", flag: "https://flagcdn.com/w320/in.png" },
  { name: "United States", capital: "Washington, D.C.", population: 340110988, region: "Americas", flag: "https://flagcdn.com/w320/us.png" },
  { name: "United Kingdom", capital: "London", population: 67736802, region: "Europe", flag: "https://flagcdn.com/w320/gb.png" },
  { name: "Japan", capital: "Tokyo", population: 124124000, region: "Asia", flag: "https://flagcdn.com/w320/jp.png" },
  { name: "Australia", capital: "Canberra", population: 26439111, region: "Oceania", flag: "https://flagcdn.com/w320/au.png" },
  { name: "Canada", capital: "Ottawa", population: 38928157, region: "Americas", flag: "https://flagcdn.com/w320/ca.png" },
  { name: "Germany", capital: "Berlin", population: 83294633, region: "Europe", flag: "https://flagcdn.com/w320/de.png" },
  { name: "France", capital: "Paris", population: 68104222, region: "Europe", flag: "https://flagcdn.com/w320/fr.png" },
  { name: "Brazil", capital: "Brasilia", population: 216422446, region: "Americas", flag: "https://flagcdn.com/w320/br.png" },
  { name: "South Africa", capital: "Pretoria", population: 60414495, region: "Africa", flag: "https://flagcdn.com/w320/za.png" },
  { name: "China", capital: "Beijing", population: 1410710000, region: "Asia", flag: "https://flagcdn.com/w320/cn.png" },
  { name: "Russia", capital: "Moscow", population: 144820423, region: "Europe", flag: "https://flagcdn.com/w320/ru.png" },
  { name: "Italy", capital: "Rome", population: 58921000, region: "Europe", flag: "https://flagcdn.com/w320/it.png" },
  { name: "Spain", capital: "Madrid", population: 47819628, region: "Europe", flag: "https://flagcdn.com/w320/es.png" },
  { name: "Egypt", capital: "Cairo", population: 109262178, region: "Africa", flag: "https://flagcdn.com/w320/eg.png" },
  { name: "Pakistan", capital: "Islamabad", population: 235824862, region: "Asia", flag: "https://flagcdn.com/w320/pk.png" },
  { name: "South Korea", capital: "Seoul", population: 51784000, region: "Asia", flag: "https://flagcdn.com/w320/kr.png" },
  { name: "Mexico", capital: "Mexico City", population: 128455567, region: "Americas", flag: "https://flagcdn.com/w320/mx.png" },
  { name: "New Zealand", capital: "Wellington", population: 5228100, region: "Oceania", flag: "https://flagcdn.com/w320/nz.png" },
  { name: "Nigeria", capital: "Abuja", population: 223804632, region: "Africa", flag: "https://flagcdn.com/w320/ng.png" }
];

function showCountries(countries) {
  const container = document.getElementById('countriesContainer');
  document.getElementById('loading').style.display = 'none';
  container.innerHTML = '';

  countries.forEach(c => {
    const card = document.createElement('div');
    card.className = 'card';
    card.innerHTML = `
      <img src="${c.flag}" alt="${c.name}">
      <div class="card-body">
        <h3>${c.name}</h3>
        <p><b>Population:</b> ${c.population.toLocaleString()}</p>
        <p><b>Region:</b> ${c.region}</p>
        <p><b>Capital:</b> ${c.capital}</p>
      </div>
    `;
    container.appendChild(card);
  });
}

function filterCountries() {
  const search = document.getElementById('searchInput').value.toLowerCase();
  const region = document.getElementById('regionFilter').value;

  const filtered = allCountries.filter(c => {
    const matchName = c.name.toLowerCase().includes(search);
    const matchRegion = region === 'All' || c.region === region;
    return matchName && matchRegion;
  });
  showCountries(filtered);
}

document.getElementById('searchInput').addEventListener('input', filterCountries);
document.getElementById('regionFilter').addEventListener('change', filterCountries);

showCountries(allCountries);