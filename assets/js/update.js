const params = new URLSearchParams(location.search);
const id = params.get("id");
const sites = JSON.parse(localStorage.getItem("sites"));
const site = sites[id];
const inputs = document.querySelectorAll(".form-control");
const BookMarkFrom = document.querySelector(".BookMarkFrom");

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

BookMarkFrom.addEventListener("submit", function (e) {
  e.preventDefault();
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
  const updatedSite = {
    SiteName: inputs[0].value,
    SiteURL: inputs[1].value,
    email: inputs[2].value,
    password: inputs[3].value,
  };

  sites[id] = updatedSite;
  localStorage.setItem("sites", JSON.stringify(sites));
  Swal.fire({
    title: "Site Updated Successfully !",
    theme: "auto",
  });
});

document.querySelector(".Name").value = site.SiteName;
document.querySelector(".URL").value = site.SiteURL;
document.querySelector(".email").value = site.email;
document.querySelector(".password").value = site.password;
