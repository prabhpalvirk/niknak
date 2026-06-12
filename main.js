// --- NIK NAK CHOCOLATE COLLECTION DATA ---
const references = [
    // Locations
    { code: "111", name: "111 Grand Terrace", category: "Locations", threat: "Flagship", desc: "The original NIK NAK Chocolate salon and tasting room. Every seasonal release starts here, from the front display to the final ribbon.", related: ["SP", "6"], relations: [{ code: "SP", type: "creative partner" }, { code: "6", type: "production kitchen" }] },
    { code: "6", name: "6 Stockade Cr", category: "Locations", threat: "Kitchen", desc: "The working chocolate kitchen where batches are tempered, molded, and boxed for the shop floor.", related: ["111", "STD"], relations: [{ code: "111", type: "origin store" }, { code: "STD", type: "signature line" }] },
    { code: "24", name: "24 Geoff Philp", category: "Locations", threat: "Tasting Room", desc: "A private tasting room used for pairing events, launch nights, and curated gift consultations.", related: ["SP"], relations: [{ code: "SP", type: "event lead" }] },
    { code: "4", name: "4 Lilyvale", category: "Locations", threat: "Boutique", desc: "A quiet boutique corner for gifting, custom boxes, and last-minute celebratory orders.", related: ["Tusitala"], relations: [{ code: "Tusitala", type: "brand storytelling" }] },
    { code: "93", name: "93 Fryar Road", category: "Locations", threat: "Pop-Up", desc: "The rotating pop-up location used for weekend markets, seasonal launches, and espresso service.", related: ["NAK"], relations: [{ code: "NAK", type: "operations" }] },
    { code: "34", name: "34 Feathertail", category: "Locations", threat: "Atelier", desc: "Packaging atelier and photo-ready finishing room for trays, labels, and gift presentation.", related: ["GPS"], relations: [{ code: "GPS", type: "supply chain" }] },
    { code: "32", name: "32 Lima Street", category: "Locations", threat: "Dispatch", desc: "Wholesale dispatch and delivery coordination for cafes, events, and corporate orders.", related: ["Douglas"], relations: [{ code: "Douglas", type: "fulfillment" }] },
    { code: "180 Degrees", name: "180 Degrees / CM Wakeboarding", category: "Locations", threat: "Seasonal", desc: "A playful limited-release concept used for inverted bars, bold fillings, and experimental drops.", related: ["42"], relations: [{ code: "42", type: "experimental release" }] },

    // People / Codes
    { code: "SP", name: "Sheahan Perera", category: "People", threat: "Creative Lead", desc: "The driving creative hand behind the NIK NAK Chocolate experience, from concept bars to launch nights.", related: ["111", "SP's Kid"], relations: [{ code: "111", type: "founding location" }, { code: "SP's Kid", type: "family connection" }] },
    { code: "Jason", name: "Jason Umstad", category: "People", threat: "Guest Favourite", desc: "A recurring guest favourite with a knack for remembering every tasting menu and every seasonal drop.", related: [], relations: [] },
    { code: "GPS", name: "Gurinderpal Singh Virk", category: "People", threat: "Supply Lead", desc: "Tracks sourcing, timing, and delivery so the chocolate stays consistent from bean to box.", related: ["34"], relations: [{ code: "34", type: "coordinates with" }] },
    { code: "Son of Adam", name: "Adam Ayre", category: "People", threat: "Legacy", desc: "The keeper of family-style flavor memory, with a preference for classic finishes and balanced sweetness.", related: [], relations: [] },
    { code: "NAK", name: "Navin Abinesh Kumar", category: "People", threat: "Operations", desc: "Coordinates production flow, stock rotation, and quality control across the shop.", related: ["111"], relations: [{ code: "111", type: "supports" }] },
    { code: "Tusitala", name: "Tusitala", category: "People", threat: "Storytelling", desc: "Shapes the language, labels, and menu copy that make the shop feel warm, calm, and memorable.", related: ["4"], relations: [{ code: "4", type: "voices" }] },
    { code: "Juan Carlos", name: "Juan Carlos", category: "People", threat: "Reserve", desc: "The most mysterious reserve profile in the collection, usually saved for one-off tasting nights.", related: [], relations: [], isMystery: true },
    { code: "Douglas", name: "Douglas", category: "People", threat: "Fulfillment", desc: "Looks after stockroom detail, packaging, and the final handoff before orders leave the counter.", related: ["32"], relations: [{ code: "32", type: "works from" }] },
    { code: "STD", name: "Son of Terrance Dougherty", category: "People", threat: "Signature Bar", desc: "The signature salted dark line, known for depth, balance, and a clean finish.", related: ["6"], relations: [{ code: "6", type: "made at" }] },
    { code: "SOR", name: "Son of Roel", category: "People", threat: "Roasted Line", desc: "A roasted, nut-forward profile that anchors the richer side of the seasonal collection.", related: ["42"], relations: [{ code: "42", type: "paired with" }] },
    { code: "HJ", name: "HJ", category: "People", threat: "House Jelly", desc: "A small-batch fruit and jelly concept that often appears in gift boxes and pairing plates.", related: ["4", "Jason"], relations: [{ code: "4", type: "sits beside" }, { code: "Jason", type: "regular guest" }] },
    { code: "SP's Kid", name: "SP's Kid", category: "People", threat: "Junior Club", desc: "The next generation of the house story, often helping with tasting notes and presentation ideas.", related: ["SP"], relations: [{ code: "SP", type: "child of" }] },
    { code: "42", name: "42", category: "Mystery", threat: "Limited Drop", desc: "A signature number used for special runs, surprise fillings, and the most requested seasonal box.", related: ["SOR", "180 Degrees"], relations: [{ code: "SOR", type: "related to" }, { code: "180 Degrees", type: "experimental branch" }] }
];

const modal = document.getElementById("lore-modal");

function getEl(id) {
    return document.getElementById(id);
}

function setText(id, value) {
    const el = getEl(id);
    if (el) {
        el.textContent = value;
    }
}

function openModal(codeQuery) {
    const ref = references.find(r => r.code === codeQuery || r.name === codeQuery);
    if (!ref || !modal) return;

    setText("modal-title", ref.name);
    setText("modal-code", `[${ref.code}]`);
    setText("modal-cat", ref.category);
    setText("modal-threat", ref.threat);
    setText("modal-desc", ref.desc);

    const relatedList = getEl("modal-related-list");
    if (relatedList) {
        relatedList.innerHTML = "";
        const added = new Set();

        if (ref.relations && ref.relations.length) {
            ref.relations.forEach(rel => {
                const target = references.find(r => r.code === rel.code || r.name === rel.code);
                if (target && !added.has(target.code)) {
                    const btn = document.createElement("button");
                    btn.className = "evidence-tag";
                    btn.innerText = `[${target.code}] - ${rel.type}`;
                    btn.title = rel.type;
                    btn.onclick = e => {
                        e.stopPropagation();
                        openModal(target.code);
                    };
                    relatedList.appendChild(btn);
                    added.add(target.code);
                }
            });
        }

        if (ref.related && ref.related.length) {
            ref.related.forEach(rc => {
                const target = references.find(r => r.code === rc || r.name === rc);
                if (target && !added.has(target.code)) {
                    const btn = document.createElement("button");
                    btn.className = "evidence-tag";
                    btn.innerText = `[${target.code}]`;
                    btn.onclick = e => {
                        e.stopPropagation();
                        openModal(target.code);
                    };
                    relatedList.appendChild(btn);
                    added.add(target.code);
                }
            });
        }

        if (!added.size) {
            relatedList.innerHTML = "<em>No pairings recorded yet.</em>";
        }
    }

    modal.style.display = "flex";
}

function closeModal() {
    if (modal) {
        modal.style.display = "none";
    }
}

window.addEventListener("click", event => {
    if (event.target === modal) {
        closeModal();
    }
});

const grid = document.getElementById("reference-grid");

function populateCategoryFilter() {
    const filter = getEl("category-filter");
    if (!filter) return;

    const previous = filter.value || "All";
    const categories = [...new Set(references.map(ref => ref.category))].sort((a, b) => a.localeCompare(b));

    filter.innerHTML = '<option value="All">All Collections</option>';
    categories.forEach(category => {
        const option = document.createElement("option");
        option.value = category;
        option.textContent = category;
        filter.appendChild(option);
    });

    filter.value = categories.includes(previous) ? previous : "All";
}

function renderGrid(data) {
    if (!grid) return;

    grid.innerHTML = "";
    data.forEach(ref => {
        const card = document.createElement("div");
        card.className = `db-card ${ref.code === "111" ? "highlight-111" : ""} ${ref.isMystery ? "mystery-glitch" : ""}`;
        card.addEventListener("click", () => openModal(ref.code));

        const h3 = document.createElement("h3");
        h3.innerText = `[${ref.code}]`;

        const pName = document.createElement("p");
        const strong = document.createElement("strong");
        strong.innerText = ref.name;
        pName.appendChild(strong);

        const pCat = document.createElement("p");
        pCat.style.fontSize = "0.85rem";
        pCat.style.color = "#6b5845";
        pCat.innerText = ref.category;

        const pNote = document.createElement("p");
        pNote.className = "db-note";
        pNote.innerText = ref.desc;

        const tagsDiv = document.createElement("div");
        tagsDiv.className = "evidence-tags";
        tagsDiv.setAttribute("aria-hidden", "false");

        (ref.related || []).forEach(r => {
            const span = document.createElement("span");
            span.className = "evidence-tag";
            span.innerText = `[${r}]`;
            const relObj = (ref.relations || []).find(rr => rr.code === r || rr.code === r);
            if (relObj && relObj.type) span.title = relObj.type;
            span.addEventListener("click", e => {
                e.stopPropagation();
                openModal(r);
            });
            tagsDiv.appendChild(span);
        });

        card.appendChild(h3);
        card.appendChild(pName);
        card.appendChild(pCat);
        card.appendChild(pNote);
        card.appendChild(tagsDiv);
        grid.appendChild(card);
    });

    if (document.getElementById("relationship-map")) {
        buildMindMap();
    }
}

function filterReferences() {
    const searchEl = getEl("search-bar");
    const filterEl = getEl("category-filter");
    const searchVal = searchEl ? searchEl.value.toLowerCase() : "";
    const catVal = filterEl ? filterEl.value : "All";

    const filtered = references.filter(ref => {
        const matchesSearch = ref.name.toLowerCase().includes(searchVal) || ref.code.toLowerCase().includes(searchVal) || ref.desc.toLowerCase().includes(searchVal);
        const matchesCat = catVal === "All" || ref.category === catVal;
        return matchesSearch && matchesCat;
    });

    renderGrid(filtered);
}

function randomReference() {
    const randomIndex = Math.floor(Math.random() * references.length);
    openModal(references[randomIndex].code);
}

function flavorPairing() {
    const matchBox = getEl("match-result");
    if (!matchBox) return;

    const ref1 = references[Math.floor(Math.random() * references.length)];
    let ref2 = references[Math.floor(Math.random() * references.length)];

    while (ref1.code === ref2.code) {
        ref2 = references[Math.floor(Math.random() * references.length)];
    }

    const pairings = [
        "A smooth dark finish balances the brighter note.",
        "This pairing works best as a shared tasting plate.",
        "Best served alongside espresso or a milk chocolate shell.",
        "A polished contrast of rich, nutty, and bright notes.",
        "Ideal for a gift box with a clean ribbon finish."
    ];

    const pairing = pairings[Math.floor(Math.random() * pairings.length)];
    matchBox.innerHTML = `<strong>Suggested pairing:</strong><br>${ref1.name} pairs beautifully with ${ref2.name}. ${pairing}`;
    matchBox.classList.remove("hidden");
}

// --- BRAND MESSAGES ---
const brandMessages = [
    "Fresh ganache is now in the case.",
    "The current tasting flight leans dark, silky, and bright.",
    "Gift boxes are being finished for the afternoon rush.",
    "Seasonal pralines have just been rotated forward.",
    "The next small-batch drop is ready for the counter.",
    "House note: 111 remains the flagship address."
];

function triggerRandomAlert() {
    const msg = brandMessages[Math.floor(Math.random() * brandMessages.length)];
    const sysMsg = getEl("system-msg");
    if (sysMsg) {
        sysMsg.innerText = msg;
    }

    const matchBox = getEl("match-result");
    if (matchBox) {
        matchBox.innerHTML = `<strong>House note:</strong><br>${msg}`;
        matchBox.classList.remove("hidden");
    }
}

setInterval(() => {
    const sysMsg = getEl("system-msg");
    if (sysMsg) {
        sysMsg.innerText = brandMessages[Math.floor(Math.random() * brandMessages.length)];
    }
}, 3500);

function populateStaticContent() {
    const status = getEl("status-text");
    if (status && !status.textContent.trim()) {
        status.textContent = "Seasonal release";
    }
}

if (grid) {
    populateCategoryFilter();
    renderGrid(references);
}

populateStaticContent();

// --- SIMPLE MIND MAP RENDERER ---
function buildMindMap() {
    const container = document.getElementById("relationship-map");
    if (!container) return;

    const width = container.clientWidth || 900;
    const height = container.clientHeight || 320;
    const svgNS = "http://www.w3.org/2000/svg";
    container.innerHTML = "";

    const svg = document.createElementNS(svgNS, "svg");
    svg.setAttribute("width", width);
    svg.setAttribute("height", height);

    const categories = [...new Set(references.map(r => r.category))];
    const nodePositions = {};
    const rows = Math.max(categories.length, 1);
    const rowStep = Math.max(64, Math.floor((height - 80) / rows));

    function placeNodes(list, y) {
        if (!list.length) return;

        const gap = Math.max(90, Math.floor(width / (list.length + 1)));
        list.forEach((n, i) => {
            const x = (i + 1) * gap;
            nodePositions[n.code] = { x, y };

            const g = document.createElementNS(svgNS, "g");
            const circ = document.createElementNS(svgNS, "circle");
            circ.setAttribute("cx", x);
            circ.setAttribute("cy", y);
            circ.setAttribute("r", 26);
            circ.setAttribute("fill", n.isMystery ? "#3d2417" : "#fff6ea");
            circ.setAttribute("stroke", n.isMystery ? "#a85d2d" : "#8b5e3c");
            circ.setAttribute("class", "mind-node");
            g.appendChild(circ);

            const txt = document.createElementNS(svgNS, "text");
            txt.setAttribute("x", x);
            txt.setAttribute("y", y + 4);
            txt.setAttribute("text-anchor", "middle");
            txt.setAttribute("class", "mind-node");
            txt.textContent = `[${n.code}]`;
            g.appendChild(txt);

            g.addEventListener("click", () => openModal(n.code));
            svg.appendChild(g);
        });
    }

    categories.forEach((category, index) => {
        const list = references.filter(r => r.category === category);
        placeNodes(list, 52 + index * rowStep);
    });

    references.forEach(r => {
        if (r.related && r.related.length) {
            r.related.forEach(targetCode => {
                const a = nodePositions[r.code];
                const b = nodePositions[targetCode];
                if (a && b) {
                    const line = document.createElementNS(svgNS, "line");
                    line.setAttribute("x1", a.x);
                    line.setAttribute("y1", a.y);
                    line.setAttribute("x2", b.x);
                    line.setAttribute("y2", b.y);
                    line.setAttribute("class", "mind-line");
                    svg.appendChild(line);
                }
            });
        }
    });

    container.appendChild(svg);
}
