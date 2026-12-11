
const shades = [
    { number: "345", undertone: "Warm olive", color: "#AA783D" },
    { number: "335", undertone: "Warm neutral", color: "#B38653" },
    { number: "330", undertone: "Warm golden", color: "#C59055" },
    { number: "315", undertone: "Warm neutral", color: "#B29470" },
    { number: "310", undertone: "Warm golden", color: "#C19A68" }
];

let selectedShade = "345";

const shadeGrid = document.getElementById("shade-grid");
const shadeSearch = document.getElementById("shade-search");
const undertoneFilter = document.getElementById("undertone");
const selectedShadeText = document.getElementById("selected-shade");
const resultsCount = document.getElementById("results-count");
const basketButton = document.getElementById("basket-button");
const basketMessage = document.getElementById("basket-message");

function renderShades() {
    const searchValue = shadeSearch.value.trim();
    const undertoneValue = undertoneFilter.value;

    const filteredShades = shades.filter(shade => {
        const matchesSearch = shade.number.includes(searchValue);

        const matchesUndertone =
            undertoneValue === "all" ||
            shade.undertone === undertoneValue;

        return matchesSearch && matchesUndertone;
    });

    shadeGrid.replaceChildren();

    resultsCount.textContent =
        `${filteredShades.length} of ${shades.length} demonstration shades shown.`;

    if (filteredShades.length === 0) {
        const message = document.createElement("p");
        message.textContent =
            "No matching shades. Try another number or undertone.";
        shadeGrid.appendChild(message);
        return;
    }

    filteredShades.forEach(shade => {
        const button = document.createElement("button");

        button.type = "button";
        button.className = "shade-card";
        button.dataset.shade = shade.number;

        button.setAttribute(
            "aria-label",
            `Shade ${shade.number}, ${shade.undertone}`
        );

        button.innerHTML = `
            <span class="shade-content">
                <span class="swatch"
                      style="background-color: ${shade.color}"
                      aria-hidden="true"></span>

                <span>
                    <span class="shade-number">
                        ${shade.number}
                    </span>

                    <span class="shade-description">
                        ${shade.undertone}
                    </span>
                </span>
            </span>

            <span class="selection-state"
                  aria-hidden="true"></span>
        `;

        button.addEventListener("click", () => {
            selectedShade = shade.number;
            basketMessage.textContent = "";
            updateSelection();
        });

        shadeGrid.appendChild(button);
    });

    updateSelection();
}

function updateSelection() {
    document.querySelectorAll(".shade-card").forEach(button => {
        const isSelected =
            button.dataset.shade === selectedShade;

        button.setAttribute(
            "aria-pressed",
            String(isSelected)
        );

        button.querySelector(".selection-state").textContent =
            isSelected ? "✓ Selected" : "Select shade";
    });

    const shade = shades.find(
        item => item.number === selectedShade
    );

    const description =
        `${shade.number} — ${shade.undertone}`;

    if (selectedShadeText.textContent !== description) {
        selectedShadeText.textContent = description;
    }
}

shadeSearch.addEventListener("input", renderShades);
undertoneFilter.addEventListener("change", renderShades);

basketButton.addEventListener("click", () => {
    const shade = shades.find(
        item => item.number === selectedShade
    );

    basketMessage.textContent =
        `Demo: Shade ${shade.number}, ${shade.undertone}, selected for your basket. No purchase was made.`;
});

renderShades();
