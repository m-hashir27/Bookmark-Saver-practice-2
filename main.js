const addBookmarkBtn = document.getElementById("add-bookmark-btn");
const bookmarkList = document.getElementById("bookmark-list");
const inputName = document.getElementById("input-name");
const inputUrl = document.getElementById("input-url");

// localStorage.removeItem("bookmarks");


document.addEventListener("DOMContentLoaded", loadBookmarks);

addBookmarkBtn.addEventListener("click", function(){
    const name = inputName.value.trim();
    const url = inputUrl.value.trim();

    if(!name || !url){
        alert("Please enter both name and URL");
        return
    }

    else{
        if(!url.startsWith("http://") && !url.startsWith("https://")){
            alert("Please enter a valid url starting with http:// or https://");
            return
        }

        addBookmark(name, url);
        saveBookmark(name, url);
        inputName.value = "";
        inputUrl.value = "";
    }
})

function addBookmark(name, url){
    const li = document.createElement("li");
    const link = document.createElement("a");
    
    link.href = url;
    link.textContent = name;
    link.target = "_blank";
    // Creates a new li in JavaScript's memory

    const removeBtn = document.createElement("button");
    removeBtn.textContent = "Remove";
    // Creates a button in JS's memory

    removeBtn.addEventListener("click", function(){
        bookmarkList.removeChild(li);

        removeBookmarkFromStorage(name, url);
    })
    // Button ready to work 

    bookmarkList.appendChild(li);
    li.appendChild(link);
    li.appendChild(removeBtn);
    // Pushes the element in HTML, ready to be shown on the web 
}

function saveBookmark(name, url){
    const bookmarks = getBookmarkFromStorage(); // Takes already existing bookmarks and save in array, bookmarks
    bookmarks.push({name, url}); // adds the newly added name and url into the array, bookmarks

    localStorage.setItem("bookmarks", JSON.stringify(bookmarks)); // Saves a newly formed array into local storage so it remains even if the page is refreshed
}


function getBookmarkFromStorage(){
    const bookmarks = localStorage.getItem("bookmarks");
    return bookmarks ? JSON.parse(bookmarks) : [];
}

function loadBookmarks(){
    const bookmarks = getBookmarkFromStorage();
    
    bookmarks.forEach((bookmark) => addBookmark(bookmark.name , bookmark.url));
}

function removeBookmarkFromStorage(name, url){
    let bookmarks = getBookmarkFromStorage();

    bookmarks = bookmarks.filter((bookmark) => bookmark.name != name || bookmark.url != url);

    localStorage.setItem("bookmarks", JSON.stringify(bookmarks));
}