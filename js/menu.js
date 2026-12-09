const menuItems = [
  {
    id: "visit",
    label: "Finn oss",
    href: "api-page.html?link=visit",
    children: [
      {
        id: "prices",
        label: "Prisar",
        href: "api-page.html?link=prices",
      },
      {
        id: "rental",
        label: "Leige av utstyr",
        href: "api-page.html?link=rental",
      },
    ],
  },
  {
    id: "climbing",
    label: "Klatring",
    href: "api-page.html?link=climbing",
    children: [
      {
        id: "safety",
        label: "Tryggleik",
        href: "api-page.html?link=safety",
      },
      {
        id: "outside",
        label: "Ute",
        href: "api-page.html?link=outside",
      },
      {
        id: "courses",
        label: "Aktivitetar",
        href: "api-page.html?link=courses",
      },
    ],
  },
  {
    id: "about",
    label: "Om oss",
    href: "api-page.html?link=about",
  },
  {
    id: "latest",
    label: "Siste nytt",
    href: "latest.html",
  },
  {
    id: "contribute",
    label: "Bidra",
    href: "api-page.html?link=contribute",
  },
  {
    id: "sponsors",
    label: "Sponsorar",
    href: "api-page.html?link=sponsors",
  },
];

function renderMenuItem(item) {
  const link = `<a href="${item.href}" id="menu-${item.id}">${item.label}</a>`;

  if (!item.children) {
    return `<li>${link}</li>`;
  }

  const children = item.children
    .map(
      (child) =>
        `<a href="${child.href}" id="menu-${child.id}">${child.label}</a>`,
    )
    .join("");

  return `
    <li class="dropdown">
      <div class="menu-item-group">
        ${link}
        <button
          type="button"
          class="dropdown-toggle"
          aria-label="Vis undermeny for ${item.label}"
          aria-expanded="false"
          aria-controls="${item.id}-dropdown"
        >
          <i class="fa-solid fa-chevron-down" aria-hidden="true"></i>
        </button>
      </div>
      <div id="${item.id}-dropdown" class="dropdown-content">
        ${children}
      </div>
    </li>
  `;
}

function addMenu(activeMenuItem) {
  const topnav = document.getElementById("topnav");
  const dropdownHTML = `
  ${menuItems.map(renderMenuItem).join("")}

  <li class="icon">
    <button
      type="button"
      class="mobile-menu-toggle"
      aria-label="Opne meny"
      aria-expanded="false"
      aria-controls="topnav"
    >
      <i class="fa fa-bars" aria-hidden="true"></i>
    </button>
  </li>
`;
  topnav.innerHTML = dropdownHTML;
  topnav.querySelectorAll(".dropdown-toggle").forEach((button) => {
    button.addEventListener("click", () => {
      const dropdown = document.getElementById(
        button.getAttribute("aria-controls"),
      );

      const wasOpen = dropdown.classList.contains("show");

      topnav.querySelectorAll(".dropdown-toggle").forEach((otherButton) => {
        otherButton.setAttribute("aria-expanded", "false");
      });

      topnav.querySelectorAll(".dropdown-content").forEach((menu) => {
        menu.classList.remove("show");
      });

      if (!wasOpen) {
        dropdown.classList.add("show");
        button.setAttribute("aria-expanded", "true");
      }
    });
  });

  topnav
    .querySelector(".mobile-menu-toggle")
    .addEventListener("click", toggleExpandedMenu);
  var activeSubMenuItem;
  if (activeMenuItem == "prices" || activeMenuItem == "rental") {
    activeSubMenuItem = activeMenuItem;
    activeMenuItem = "visit";
  } else if (
    activeMenuItem == "safety" ||
    activeMenuItem == "outside" ||
    activeMenuItem == "courses"
  ) {
    activeSubMenuItem = activeMenuItem;
    activeMenuItem = "climbing";
  }
  if (activeMenuItem) {
    const activeElement = document.getElementById("menu-" + activeMenuItem);
    if (activeElement) {
      activeElement.className = "active-menu-item";
    }
  }
  if (activeSubMenuItem) {
    const activeSubElement = document.getElementById(
      "menu-" + activeSubMenuItem,
    );
    if (activeSubElement) {
      activeSubElement.className = "active-sub-menu-item";
    }
  }
  document.addEventListener("click", (event) => {
    if (topnav.contains(event.target)) return;

    // Close all dropdowns and reset aria-expanded attributes
    topnav.querySelectorAll(".dropdown-toggle").forEach((button) => {
      button.setAttribute("aria-expanded", "false");
    });

    topnav.querySelectorAll(".dropdown-content").forEach((dropdown) => {
      dropdown.classList.remove("show");
    });

    // Close the expanded mobile menu if it's open
    if (topnav.classList.contains("expanded")) {
      toggleExpandedMenu();
    }
  });
  document.addEventListener("keydown", (event) => {
    if (event.key !== "Escape") return;

    // Close open dropdowns and reset aria-expanded attributes
    topnav.querySelectorAll(".dropdown-toggle").forEach((button) => {
      button.setAttribute("aria-expanded", "false");
    });

    topnav.querySelectorAll(".dropdown-content").forEach((dropdown) => {
      dropdown.classList.remove("show");
    });

    // Close the expanded mobile menu if it's open
    if (topnav.classList.contains("expanded")) {
      toggleExpandedMenu();
      topnav.querySelector(".mobile-menu-toggle").focus();
    }
  });
}

function toggleDropdown(id) {
  document.getElementById(id).classList.toggle("show");
}

function toggleExpandedMenu() {
  const topnav = document.getElementById("topnav");
  const navBackground = document.getElementById("nav-background");
  const button = topnav.querySelector(".mobile-menu-toggle");

  const isOpen = topnav.classList.toggle("expanded");

  navBackground.classList.toggle("expanded", isOpen);

  button.setAttribute("aria-expanded", String(isOpen));
  button.setAttribute("aria-label", isOpen ? "Lukk meny" : "Opne meny");
}

export { addMenu, toggleDropdown, toggleExpandedMenu };
window.toggleDropdown = toggleDropdown;
window.toggleExpandedMenu = toggleExpandedMenu;
