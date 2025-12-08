const BookMarkFrom = document.querySelector(".BookMarkFrom");
const sitesData = document.querySelector(".sitesData");
let sites = JSON.parse(localStorage.getItem("sites") || "[]");
const inputs = document.querySelectorAll(".form-control");
const DeleteAllBtn = document.querySelector(".deleteAll");
const searchInput = document.querySelector(".searchInput");

DeleteAllBtn.addEventListener("click", () => {
  localStorage.removeItem("sites");
  sites = [];
  displaySites();
});

const validateSiteName = () => {
  const regex = /^[A-Z][a-zA-Z]{2,12}$/;

  if (!regex.test(inputs[0].value)) {
    inputs[0].classList.add("is-invalid");
    inputs[0].classList.remove("is-valid");
    document.querySelector(".NameError").textContent =
      "Site name must start with a capital letter and contain only letters (3–13 characters).";
    return false;
  } else {
    inputs[0].classList.add("is-valid");
    inputs[0].classList.remove("is-invalid");
    document.querySelector(".NameError").textContent = "";
    return true;
  }
};

const validateSiteEmail = () => {
  const regex = /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/;

  if (!regex.test(inputs[2].value)) {
    inputs[2].classList.add("is-invalid");
    inputs[2].classList.remove("is-valid");
    document.querySelector(".EmailError").textContent =
      "Please enter a valid email address in the format: example@domain.com.";
    return false;
  } else {
    inputs[2].classList.add("is-valid");
    inputs[2].classList.remove("is-invalid");
    document.querySelector(".EmailError").textContent = "";
    return true;
  }
};

const validateSiteURL = () => {
  const regex = /^www\.[A-Za-z0-9-]+(\.[A-Za-z]{2,})+$/;
  if (!regex.test(inputs[1].value)) {
    inputs[1].classList.add("is-invalid");
    inputs[1].classList.remove("is-valid");
    document.querySelector(".URLError").textContent =
      "Please enter a valid website URL starting with 'www.' such as www.example.com.";
    return false;
  } else {
    inputs[1].classList.add("is-valid");
    inputs[1].classList.remove("is-invalid");
    document.querySelector(".URLError").textContent = "";
    return true;
  }
};

const validateSitePassword = () => {
  const regex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/;
  if (!regex.test(inputs[3].value)) {
    inputs[3].classList.add("is-invalid");
    inputs[3].classList.remove("is-valid");
    document.querySelector(".PasswordError").textContent =
      "at least 8 chars, 1 uppercase, 1 lowercase, 1 number";
    return false;
  } else {
    inputs[3].classList.add("is-valid");
    inputs[3].classList.remove("is-invalid");
    document.querySelector(".PasswordError").textContent = "";
    return true;
  }
};

inputs[0].addEventListener("input", validateSiteName);
inputs[1].addEventListener("input", validateSiteURL);
inputs[2].addEventListener("input", validateSiteEmail);
inputs[3].addEventListener("input", validateSitePassword);

BookMarkFrom.addEventListener("submit", (e) => {
  e.preventDefault();
  let isValid = true;
  if (
    !validateSiteName() ||
    !validateSiteEmail() ||
    !validateSitePassword() ||
    !validateSiteURL()
  ) {
    Swal.fire({
      title: "Invalid Data !",
      theme: "auto",
    });
    return;
  }
  const SiteName = e.target.elements["siteName"].value;
  const SiteURL = e.target.elements["URL"].value;
  const userEmail = e.target.elements["email"].value;
  const userPassword = e.target.elements["password"].value;
  const site = {
    SiteName: SiteName,
    SiteURL: SiteURL,
    email: userEmail,
    password: userPassword,
  };
  sites.push(site);
  localStorage.setItem("sites", JSON.stringify(sites));
  displaySites();
});

const displaySites = () => {
  const result = sites.map(
    (site, index) =>
      `
    <tr class="table-primary">
        <td class="table-primary">${site.SiteName}</td>
        <td class="table-primary">${site.SiteURL}</td>
        <td class="table-primary">
        <a href="./details.html?id=${index}" class="btn btn-outline-dark"> Details </a>
        <button onclick='DeleteSite(${index})' class="btn btn-outline-danger"> Delete </button>
        <a href="./update.html?id=${index}" class="btn btn-outline-primary"> Update </a>
        </td>
       
    </tr>
    `
  );

  sitesData.innerHTML = result;
};

displaySites();

const DeleteSite = (index) => {
  sites.splice(index, 1);
  localStorage.setItem("sites", JSON.stringify(sites));
  displaySites();
};

searchInput.addEventListener("input", (e) => {
  const filterText = searchInput.value.toLowerCase();
  const filteredSites = sites.filter((site) => {
    return site.SiteName.toLowerCase().includes(filterText);
  });
  const result = filteredSites.map(
    (site, index) =>
      `
    <tr class="table-primary">
        <td class="table-primary">${site.SiteName}</td>
        <td class="table-primary">${site.SiteURL}</td>
        <td class="table-primary">
        <a href="./details.html?id=${index}" class="btn btn-outline-dark"> Details </a>
        <button onclick='DeleteSite(${index})' class="btn btn-outline-danger"> Delete </button>
        <a href="./update.html?id=${index}" class="btn btn-outline-primary"> Update </a>
        </td>
       
    </tr>
    `
  );
  sitesData.innerHTML = result;
});
