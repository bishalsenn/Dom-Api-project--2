const categoryContainer = document.getElementById("CategoryContainer");
const newsContainer = document.getElementById("newsContainer");
const bookmarkContainer = document.getElementById("bookmarkContainer");
const bookmarkCount = document.getElementById("bookmarkCount");
const newsDetailsModal = document.getElementById("news-details-modal");
const modalContainer = document.getElementById("modalContainer");

let bookmarks = [];
const loadcategories = () => {
  fetch("https://news-api-fs.vercel.app/api/categories")
    .then((res) => res.json())
    .then((data) => {
      const categories = data.categories;

      ShowCategories(categories);
    })
    .catch((err) => console.log(err));
};
const ShowCategories = (categories) => {
  categories.forEach((cat) => {
    categoryContainer.innerHTML += `<li id="${cat.id}"    

        class="hover:border-b-4 hover:border-red-600 border-red-600 cursor-pointer"
      >
        ${cat.title}
      </li>
    `;
  }); // eikhane ${cat.id} diye id set kora hoyeche, jate click korle oi id ta pawa jai, ${cat.title} diye category name show kora hoyeche.
  categoryContainer.addEventListener("click", (e) => {
    const allList = document.querySelectorAll("li");
    allList.forEach((li) => {
      li.classList.remove("border-b-4");
    });
    if (e.target.localName === "li") {
      //   console.log(e.target.id);
      showLoading();

      e.target.classList.add("border-b-4");
      loadNewsByCategory(e.target.id);
    }
    // console.log(e); EIKHANE  e k console kore localName check kora hoyeche, jate click korle kon element e click kora hoyeche ta pawa jai.
  });
};
const loadNewsByCategory = (categoryId) => {
  //   console.log(categoryId);
  fetch(`https://news-api-fs.vercel.app/api/categories/${categoryId}`) // eikhane erorr aste pare variable er moddhe string use korar jonno backtick use kora hoyeche, jate variable er value pawa jai.
    .then((res) => res.json())
    .then((data) => {
      showNewsByCategory(data.articles);
    });

  // .catch((err) => {
  showError();
  // });
};
const showNewsByCategory = (articles) => {
  if (articles.length === 0) {
    showEmptyMessage();

    return;
  } // eikhna img er srcset er 5 number index er url use kora hoyeche, jate image show kora jai, karon srcset er moddhe onek size er image thake, tai 5 number index er url use kora hoyeche, jate image show kora jai.
  newsContainer.innerHTML = "";
  articles.forEach((article) => {
    newsContainer.innerHTML += `
        <div class="bg-white shadow-xl shadow-black/50 rounded-xl p-5">   
            <div class="h-48 overflow-hidden">
             <img src="${article.image.srcset[5].url}"/>             
            </div>
            <div id="${article.id}" class="p-2">
                <h1 class="font-extrabold">${article.title}</h1>
            <p class="text-sm text-red-700">${article.time}</p>
                 <button class="btn border-blue-400 shadow-lg ">bookmark</button>
                   <button class="btn border-orange-500 shadow-lg">View Details</button>
            </div>
        </div> 
        `;
  });
}; // eikhane article .id diye id set kora hoyeche, jate bookmark button click korle oi article er id pawa jai, article.title diye title show kora hoyeche, article.time diye time show kora hoyeche, jate news er title, time show kora jai.
newsContainer.addEventListener("click", (e) => {
  if (e.target.innerText === "bookmark") {
    handlebookmarks(e);
  }
  if (e.target.innerText === "View Details") {
    handleViewDetails(e);
  }
});
const handlebookmarks = (e) => {
  const title = e.target.parentNode.children[0].innerText;
  const id = e.target.parentNode.id;
  bookmarks.push({
    title: title,
    id: id,
  });
  showBookmarks(bookmarks);
};
const showBookmarks = (bookmarks) => {
  console.log(bookmarks);
  bookmarkContainer.innerHTML = "";
  bookmarks.forEach((bookmark) => {
    bookmarkContainer.innerHTML += `
        <div class="border my-2 p-1">
            <h1>${bookmark.title}</h1>
            <button onclick="handleDeleteBookmark('${bookmark.id}')" class="btn btn-xs">Delete</button>
        </div>
        `;
  });
  bookmarkCount.innerText = bookmarks.length;
};
const handleDeleteBookmark = (bookmarkId) => {
  const filteredBookmarks = bookmarks.filter(
    (bookmark) => bookmark.id !== bookmarkId,
  );
  bookmarks = filteredBookmarks;
  showBookmarks(bookmarks);
};
handleViewDetails = (e) => {
  const id = e.target.parentNode.id;

  fetch(`https://news-api-fs.vercel.app/api/news/${id}`)
    .then((res) => res.json())
    .then((data) => {
      console.log(data);
      showDetailsNews(data.article);
    })
    .catch((err) => {
      console.log(err);
    });
};

const showDetailsNews = (article) => {
  newsDetailsModal.showModal();
  modalContainer.innerHTML = `
            <h1 class="text-xl font-bold">${article.title}</h1>
            <img src="${article.images[0].url}" class="w-full h-auto"/>
            <p class="text-sm text-gray-600">${article.content.join("")}</p>
    `;
};
const showLoading = () => {
  newsContainer.innerHTML = `<div class="bg-red-500 p-3">loading...</div>`;
};
const showError = () => {
  newsContainer.innerHTML = `
     <div class="bg-red-500 p-3 ">Something went wrong</div>
    `;
};
const showEmptyMessage = () => {
  newsContainer.innerHTML = `
     <div class="bg-orange-500 p-3 ">No news found for this category</div>
    `;
};
loadcategories();
loadNewsByCategory("main");
1;
