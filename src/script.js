const searchBtn = document.querySelector("button#search-btn");
let locationInput = document.querySelector("input#location");
const daysDiv = document.querySelector("div.daysDiv");

const usefulInfo = ["tempmax", "tempmin"];

async function fetchData(loc) {
    try {
        let promise = await fetch(`https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/${loc}?unitGroup=metric`);
        let response = await promise.json();
        console.log(response);
        return response;
    } catch(err) {
        console.log(err);
    }
}

function displayResults(response) {
    daysDiv.innerHTML = '';
    response.days.forEach(day => {
        const dayDiv = document.createElement("div");
        dayDiv.classList.add("dayResult");
        const list = document.createElement("ul");
        Object.keys(day)
            .filter(key => usefulInfo.includes(key))
            .map(key => dayDiv.append(`<li>${key}: ${day[key]}</li>`));
        
        dayDiv.append();
        daysDiv.append(dayDiv);
    });
}

searchBtn.addEventListener("click", async (e) => {
    e.preventDefault();

    const loc = locationInput.value;
    console.log(loc);
    const res = await fetchData(loc);
    displayResults(res);
})