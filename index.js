import { default as routeData } from "./routes.js";

const route = document.getElementById("route");
const search = document.getElementById("search");
const results = document.getElementById("results");
const template = document.getElementById("result-template");
const { routes, routesName } = routeData;

function selectResult(li) {
  const items = results.querySelectorAll(".result-item");
  items.forEach((item) => {
    item.classList.remove("selected");
    item.setAttribute("aria-selected", "false");
  });

  li.classList.add("selected");
  li.setAttribute("aria-selected", "true");

  const routeEntry = Object.entries(routesName).find(([, municipalities]) => municipalities.includes(li.textContent));

  route.textContent = routeEntry ? routeEntry[0] : "";
}

function searchRoutes(query) {
  return routes.flat().forEach((municipality) => {
    if (municipality.toUpperCase().includes(query)) {
      const li = template.content.firstElementChild.cloneNode(true);
      li.textContent = municipality;

      li.setAttribute("role", "option");
      li.setAttribute("aria-selected", "false");
      li.addEventListener("mouseenter", () => selectResult(li));
      li.addEventListener("click", () => selectResult(li));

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
    selectResult(firstResult);
  }
}

function navigateResults(event) {
  if (event.key !== "ArrowDown" && event.key !== "ArrowUp") return;

  const items = Array.from(results.querySelectorAll(".result-item"));
  if (items.length === 0) return;

  event.preventDefault();

  const selectedIndex = items.findIndex((item) => item.classList.contains("selected"));
  const direction = event.key === "ArrowDown" ? 1 : -1;
  const nextIndex =
    selectedIndex === -1
      ? direction === 1
        ? 0
        : items.length - 1
      : (selectedIndex + direction + items.length) % items.length;

  selectResult(items[nextIndex]);
  items[nextIndex].scrollIntoView({ block: "nearest" });
}

search.addEventListener("input", matchRoutes);
search.addEventListener("keydown", navigateResults);
