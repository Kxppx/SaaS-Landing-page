const theme = "theme";
const dataTheme = "data-theme";
const themeTab = ".theme-tab";
const switcherBtn = ".switcher-btn";
const dark = "dark";
const light = "light";
const open = "open";
const active = "active";

const modalOpen = "[data-open]";
const modalClose = "[data-close]";
const isVisible = "is-visible";

const dataFilter = "[data-filter]";
const portfolioData = "[data-item]";

const root = document.documentElement;

// Theme
const toggleTheme = document.querySelector(themeTab);
const switcher = document.querySelectorAll(switcherBtn);
const currentTheme = localStorage.getItem(theme);

// Portfolio
const filterLinks = document.querySelectorAll(dataFilter);
const portfolioItems = document.querySelectorAll(portfolioData);
const searchBox = document.querySelector("#search");

// Modal
const openModal = document.querySelectorAll(modalOpen);
const closeModal = document.querySelectorAll(modalClose);

const setActive = (elm, selector) => {
  if (document.querySelector(`${selector}.${active}`) !== null) {
    document.querySelector(`${selector}.${active}`).classList.remove(active);
  }
  elm.classList.add(active);
};

const setTheme = (val) => {
  if (val === dark) {
    root.setAttribute(dataTheme, dark);
    localStorage.setItem(theme, dark);
  } else {
    root.setAttribute(dataTheme, light);
    localStorage.setItem(theme, light);
  }
};

if (currentTheme) {
  root.setAttribute(dataTheme, currentTheme);
  switcher.forEach((btn) => {
    btn.classList.remove(active);
  });
  if (currentTheme === dark) {
    switcher[1].classList.add(active);
  } else {
    switcher[0].classList.add(active);
  }
}

toggleTheme.addEventListener("click", function () {
  const tab = this.parentElement.parentElement;
  if (!tab.className.includes(open)) {
    tab.classList.add(open);
  } else {
    tab.classList.remove(open);
  }
});

for (const elm of switcher) {
  elm.addEventListener("click", function () {
    const toggle = this.dataset.toggle;
    // set active state
    setActive(elm, switcherBtn);
    setTheme(toggle);
  });
}

searchBox.addEventListener("keyup", (e) => {
  const searchInput = e.target.value.toLowerCase().trim();
  portfolioItems.forEach((card) => {
    if (card.dataset.item.includes(searchInput)) {
      card.style.display = "block";
    } else {
      card.style.display = "none";
    }
  });
});

for (const link of filterLinks) {
  link.addEventListener("click", function () {
    setActive(link, ".filter-link");
    const filter = this.dataset.filter;
    portfolioItems.forEach((card) => {
      if (filter === "all") {
        card.style.display = "block";
      } else if (card.dataset.item === filter) {
        card.style.display = "block";
      } else {
        card.style.display = "none";
      }
    });
  });
}

// Modal/Full Site Modal "open buttons"
for (const elm of openModal) {
  elm.addEventListener("click", function () {
    const modalId = this.dataset.open;
    document.getElementById(modalId).classList.add(isVisible);
  });
}

for (const elm of closeModal) {
  elm.addEventListener("click", function () {
    this.parentElement.parentElement.parentElement.classList.remove(isVisible);
  });
}

// Modal
document.addEventListener("click", (e) => {
  if (e.target === document.querySelector(".modal.is-visible")) {
    document.querySelector(".modal.is-visible").classList.remove(isVisible);
  }
});

document.addEventListener("keyup", (e) => {
  if (e.key === "Escape") {
    document.querySelector(".modal.is-visible").classList.remove(isVisible);
  }
});

const elmsDisplayed = getComputedStyle(root).getPropertyValue(
  "--marquee-elms-displayed"
);
const marqueeContent = document.querySelector("ul.marquee-content");

root.style.setProperty("--marquee-elms", marqueeContent.children.length);

for (let i = 0; i < elmsDisplayed; i += 1) {
  marqueeContent.appendChild(marqueeContent.children[i].cloneNode(true));
}

// Exercise: Creating HTML with data:
// Data --
let portfolioAdditions = [
  {
    image: "./assets/images/portfolio-1.jpg",
    section: "web",
    id: "web-1",
    title: "Food Website",
    modal: {
      projectTitle: "Web Project 1",
      title: "My first awesome Website",
      description:
        "Lorem ipsum dolor sit amet consectetur adipisicing elit. Aperiamrem maiores dolor magni optio quae.",
    },
  },
  {
    image: "./assets/images/portfolio-2.jpg",
    section: "web",
    id: "web-2",
    title: "Skate Website",
    modal: {
      projectTitle: "Web Project 2",
      title: "My first awesome Website",
      description:
        "Lorem ipsum dolor sit amet consectetur adipisicing elit. Aperiamrem maiores dolor magni optio quae.",
    },
  },
  {
    image: "./assets/images/portfolio-3.jpg",
    section: "web",
    id: "web-3",
    title: "Eating Website",
    modal: {
      projectTitle: "Web Project 3",
      title: "My first awesome Website",
      description:
        "Lorem ipsum dolor sit amet consectetur adipisicing elit. Aperiamrem maiores dolor magni optio quae.",
    },
  },
  {
    image: "./assets/images/portfolio-4.jpg",
    section: "ui",
    id: "ui-1",
    title: "Cool Design",
    modal: {
      projectTitle: "UI Project 1",
      title: "My first awesome Website",
      description:
        "Lorem ipsum dolor sit amet consectetur adipisicing elit. Aperiamrem maiores dolor magni optio quae.",
    },
  },
  {
    image: "./assets/images/portfolio-5.jpg",
    section: "app",
    id: "app-1",
    title: "Game App",
    modal: {
      projectTitle: "App Project 1",
      title: "My first awesome Website",
      description:
        "Lorem ipsum dolor sit amet consectetur adipisicing elit. Aperiamrem maiores dolor magni optio quae.",
    },
  },
  {
    image: "./assets/images/portfolio-6.jpg",
    section: "app",
    id: "app-2",
    title: "Gambling App",
    modal: {
      projectTitle: "App Project 2",
      title: "My first awesome Website",
      description:
        "Lorem ipsum dolor sit amet consectetur adipisicing elit. Aperiamrem maiores dolor magni optio quae.",
    },
  },
  {
    image: "./assets/images/portfolio-7.jpg",
    section: "app",
    id: "app-3",
    title: "Money Website",
    modal: {
      projectTitle: "App Project 3",
      title: "My first awesome Website",
      description:
        "Lorem ipsum dolor sit amet consectetur adipisicing elit. Aperiamrem maiores dolor magni optio quae.",
    },
  },
  {
    image: "./assets/images/portfolio-8.jpg",
    section: "ui",
    id: "ui-2",
    title: "Fantastic Design",
    modal: {
      projectTitle: "UI Project 2",
      title: "My first awesome Website",
      description:
        "Lorem ipsum dolor sit amet consectetur adipisicing elit. Aperiamrem maiores dolor magni optio quae.",
    },
  },
];
const sectionLabels = {
  web: "Web Development",
  app: "App Development",
  ui: "UI Design",
};
// Element Creator --
const createElement = (tag, className, attributes = {}, textContent = "") => {
  const element = document.createElement(tag);
  if (className) element.className = className;
  Object.entries(attributes).forEach(([key, value]) =>
    element.setAttribute(key, value)
  );
  if (textContent) element.textContent = textContent;
  return element;
};
// -- Card Creator
const cardCreator = ({ image, section, id, title }) => {
  const container = document.querySelector(".portfolio-grid");
  const cardContainer = createElement("div", "portfolio-card", {
    "data-item": section,
    "data-open": id,
  });
  const cardBody = createElement("div", "card-body");
  cardContainer.append(cardBody);
  const img = createElement("img");
  img.src = image;
  img.alt = "portfolio icon";
  cardBody.append(img);
  const cardPopUpBox = createElement("div", "card-popup-box");
  cardBody.append(cardPopUpBox);
  const sectionTitle = createElement(
    "div",
    "",
    {},
    sectionLabels[section] || "Unknown Section"
  );
  cardPopUpBox.append(sectionTitle);
  const cardTitle = createElement("h3", "", {}, title);
  cardPopUpBox.append(cardTitle);
  container.append(cardContainer);
};
// Exercise: Creating dynamic Modals from data
// Modal Creator --
const modalCreator = (id, image, { projectTitle, title, description }) => {
  const container = document.querySelector(".site-wrapper");
  let modalPopUp = createElement("div", "modal", {
    "data-animation": "slideInOutTop",
  });
  modalPopUp.id = id;
  const modalBox = createElement("div", "modal-dialog");
  modalPopUp.append(modalBox);
  const header = createElement("header", "modal-header");
  const modalBody = createElement("div", "modal-body");
  modalBox.append(header, modalBody);
  const boxTitle = createElement("h3", "", {}, projectTitle);
  const closeBtn = createElement("i", "fas fa-times", { "data-close": "" });
  header.append(boxTitle, closeBtn);
  const imgWrapper = createElement("div", "img-wrapper");
  const textWrapper = createElement("div", "text-wrapper");
  modalBody.append(imgWrapper, textWrapper);
  const img = createElement("img");
  img.src = image;
  img.alt = "portfolio image";
  imgWrapper.append(img);
  const textTitle = createElement("p");
  const bold = createElement("strong", "", {}, title);
  textTitle.append(bold);
  const textFiller = createElement("p", "", {}, description);
  textWrapper.append(textFiller, textFiller.cloneNode(true));
  container.append(modalPopUp);
};
document.addEventListener("click", function (e) {
  const target = e.target.closest(modalOpen);
  if (!target) return;
  const modalId = target.dataset.open;
  let modal = document.getElementById(modalId);
  let modalJustCreated = false;
  if (!modal) {
    const projectData = portfolioAdditions.find((item) => item.id === modalId);
    if (projectData) {
      modalCreator(projectData.id, projectData.image, projectData.modal);
      modal = document.getElementById(modalId);
      modalJustCreated = true;
    }
  }
  if (modal) {
    requestAnimationFrame(() => {
      modal.classList.add(isVisible);
    });
  }
});
for (let data of portfolioAdditions) {
  cardCreator(data);
}
