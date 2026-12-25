const siteName = document.getElementById("siteName");
const siteUrl = document.getElementById("siteUrl");
const submitBtn = document.getElementById("submitBtn");
const tableBody = document.getElementById("tableBody");
const nameError = document.getElementById("nameError");
const urlError = document.getElementById("urlError");

let bookmarks = JSON.parse(localStorage.getItem("bookmarks")) || [];
displayBookMarks();

submitBtn.addEventListener("click", AddBookmarks);

const nameRegex = /^[\p{L}\p{N} _-]{3,30}$/u;
const urlRegex =
  /^(https?:\/\/)?(www\.)?[a-z0-9-]+(\.[a-z0-9-]+)*\.[a-z]{3,}(\/\S*)?$/i;

siteName.addEventListener("input", checkName);

function checkName() {
  const isValid = nameRegex.test(siteName.value.trim());
  siteName.classList.toggle("is-valid", isValid);
  siteName.classList.toggle("is-invalid", !isValid);
  nameError.hidden = isValid;
}

siteUrl.addEventListener("input", checkUrl);

function checkUrl() {
  const isValid = urlRegex.test(siteUrl.value.trim());
  siteUrl.classList.toggle("is-valid", isValid);
  siteUrl.classList.toggle("is-invalid", !isValid);
  urlError.hidden = isValid;
}

function AddBookmarks() {
  const name = siteName.value.trim();
  let url = siteUrl.value.trim();
  const isNameValid = nameRegex.test(name);
  const isUrlValid = urlRegex.test(url);
  nameError.hidden = isNameValid;
  urlError.hidden = isUrlValid;
  if (!isNameValid || !isUrlValid) {
    return;
  }

  if (!url.startsWith("http://") && !url.startsWith("https://")) {
    url = "https://" + url;
  }
  const bookmark = {
    name: name,
    url: url,
  };

  bookmarks.push(bookmark);
  localStorage.setItem("bookmarks", JSON.stringify(bookmarks));
  // console.log(bookmarks);
  displayBookMarks();
  siteName.classList.remove("is-valid");
  siteUrl.classList.remove("is-valid");
  siteName.value = "";
  siteUrl.value = "";
}

function displayBookMarks() {
  let row = "";
  for (var i = 0; i < bookmarks.length; i++) {
    row += `
     <tr>
        <td>${i + 1}</td>
        <td>${bookmarks[i].name}</td>
         <td>
        <button class="btn btn-visit" onclick="visitBookmark(${i})"> <i class="fa-solid fa-eye"></i>
        Visit</button>
       </td>
        <td>
        <button class="btn btn-delete" onclick="deleteBookmark(${i})"> <i class="fa-solid fa-trash-can"></i> Delete</button>
      </td>
      </tr>
    `;
  }
  tableBody.innerHTML = row;
}

function visitBookmark(index) {
  window.open(bookmarks[index].url, "_blank");
}

function deleteBookmark(index) {
  bookmarks.splice(index, 1);
  localStorage.setItem("bookmarks", JSON.stringify(bookmarks));
  displayBookMarks();
}
