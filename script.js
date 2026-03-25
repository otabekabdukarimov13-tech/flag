

const countries = [
    {name: "Uzbekistan", code: "uz"},
    {name: "Russia", code: "ru"},
    {name: "United States", code: "us"},
    {name: "China", code: "cn"},
    {name: "India", code: "in"},
    {name: "Brazil", code: "br"},
    {name: "Germany", code: "de"},
    {name: "France", code: "fr"},
];



const flags = document.getElementById("flags");

countries.forEach(country => {
    const div = document.createElement("div");
    div.className = "flag-card";

    div.innerHTML = `
        <img src="https://flagcdn.com/w320/${country.code}.png" alt="${country.name} Flag">
        <p>${country.name}</p>
    `;

    flags.appendChild(div);
});