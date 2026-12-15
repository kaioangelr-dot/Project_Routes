import { default as routeData } from "./routes.js";

const route = document.getElementById("route");
const search = document.getElementById("search");
const results = document.getElementById("results");
const template = document.getElementById("result-template");
const { routes, routesName } = routeData;

function selectResult(li, municipality) {
  results.querySelectorAll(".result-item").forEach((item) => item.classList.remove("selected"));
  li.classList.add("selected");

  const routeEntry = Object.entries(routesName).find(([, municipalities]) => municipalities.includes(municipality));

  route.textContent = routeEntry ? routeEntry[0] : "";
}

function searchRoutes(query) {
  return routes.flat().forEach((municipality) => {
    if (municipality.toUpperCase().includes(query)) {
      const li = template.content.firstElementChild.cloneNode(true);
      li.textContent = municipality;

      li.addEventListener("mouseenter", () => selectResult(li, municipality));

      results.appendChild(li);
    }
  });
}

function matchRoutes() {
  const query = search.value.toUpperCase();
  results.innerHTML = "";
  route.textContent = "";

  if (!query) return;

  searchRoutes(query);

  const firstResult = results.querySelector(".result-item");
  if (firstResult) {
    selectResult(firstResult, firstResult.textContent);
  }
}

search.addEventListener("input", matchRoutes);
