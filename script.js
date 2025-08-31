const images1 = [
    "./images/download (1).jfif",
    "./images/download (2).jfif",
    "./images/images.jfif",
    "./images/images (1).jfif"
];

let currentIndex = 0;

function changeImage() {

    currentIndex = (currentIndex + 1) % images1.length;

    document.getElementById("myImage").src = images1[currentIndex];
}
// 
const images2 = [
    "./images/download (4).jfif",
    "./images/download (5).jfif",
    "./images/download (6).jfif"
]

let currentIndex2 = 0;

function changeImage2() {

    currentIndex2 = (currentIndex2 + 1) % images2.length;

    document.getElementById("img2").src = images2[currentIndex2];
}
// 
const images3 = [
    "./images/download (7).jfif",
    "./images/download (8).jfif",
    "./images/download (9).jfif"
]

let currentIndex3 = 0;

function changeImage3() {

    currentIndex3 = (currentIndex3 + 1) % images3.length;

    document.getElementById("img3").src = images3[currentIndex3];
}
// 
const images4 = [
    "./images/download (10).jfif",
    "./images/download (11).jfif",
    "./images/images (2).jfif"
]

let currentIndex4 = 0;

function changeImage4() {

    currentIndex4 = (currentIndex4 + 1) % images4.length;

    document.getElementById("img4").src = images4[currentIndex4];
}
// 
const images5 = [
    "./images/download (12).jfif",
    "./images/download (13).jfif",
    "./images/download (14).jfif"
]

let currentIndex5 = 0;

function changeImage5() {

    currentIndex5 = (currentIndex5 + 1) % images5.length;

    document.getElementById("img5").src = images5[currentIndex5];
}
// 
const images6 = [
    "./images//download (15).jfif",
    "./images/download (16).jfif"
    // "./images/download (14).jfif"
]

let currentIndex6 = 0;

function changeImage6() {

    currentIndex6 = (currentIndex6 + 1) % images6.length;

    document.getElementById("img6").src = images6[currentIndex6];
}
// 
const images7 = [
    "./images/download (18).jfif",
    "./images/download (19).jfif"
]

let currentIndex7 = 0;

function changeImage7() {

    currentIndex7 = (currentIndex7 + 1) % images7.length;

    document.getElementById("img7").src = images7[currentIndex7];
}
// 
const images8 = [
    "./images/download (20).jfif",
    "./images/download (21).jfif"
]

let currentIndex8 = 0;

function changeImage8() {

    currentIndex8 = (currentIndex8 + 1) % images8.length;

    document.getElementById("img8").src = images8[currentIndex8];
}
// 
const images9 = [
    "./images/download (22).jfif",
    "./images/download (23).jfif"
]

let currentIndex9 = 0;

function changeImage9() {

    currentIndex9 = (currentIndex9 + 1) % images9.length;

    document.getElementById("img9").src = images9[currentIndex9];
}
// 
const images10 = [
    "./images/download (24).jfif",
    "./images/download (25).jfif"
]

let currentIndex10 = 0;

function changeImage10() {

    currentIndex10 = (currentIndex10 + 1) % images10.length;

    document.getElementById("img10").src = images10[currentIndex10];
}
// 
const images11 = [
    "./images/download (26).jfif",
    "./images/images (4).jfif"
]

let currentIndex11 = 0;

function changeImage11() {

    currentIndex11 = (currentIndex11 + 1) % images11.length;

    document.getElementById("img11").src = images11[currentIndex11];
}
// 
const images12 = [
    "./images/download (27).jfif",
    "./images/download (28).jfif"
]

let currentIndex12 = 0;

function changeImage12() {

    currentIndex12 = (currentIndex12 + 1) % images12.length;

    document.getElementById("img12").src = images12[currentIndex12];
}
// 
const images13 = [
    "./images/download (29).jfif",
    "./images/download (30).jfif",
    "./images/download (31).jfif"
]

let currentIndex13 = 0;

function changeImage13() {

    currentIndex13 = (currentIndex13 + 1) % images13.length;

    document.getElementById("img13").src = images13[currentIndex13];
}



// //////////////////////////////SEARCH//////////////////////////////

// Select the search input and button
const searchInput = document.querySelector('input[type="search"]');
const searchButton = document.querySelector('.search button');
const articles = document.querySelectorAll('article');


// Function to handle the search
function handleSearch() {
    const searchTerm = searchInput.value.trim().toLowerCase();

    // Remove previous highlights
    articles.forEach(article => {
        article.style.backgroundColor = ''; // Reset background
        article.style.border = ''; // Reset border
    });

    // If search term is empty, return early
    if (!searchTerm) {
        alert('Please enter a plant type to search.');
        return;
    }

    // Find matching article
    let found = false;
    articles.forEach(article => {
        const plantName = article.querySelector('p').textContent.toLowerCase();
        if (plantName.includes(searchTerm)) {
            found = true;
            // Scroll to the matching article
            article.scrollIntoView({ behavior: 'smooth', block: 'center' });
            // Highlight the matching article
            article.style.backgroundColor = '#afd48dff'; // Light green background
            article.style.border = '2px solid #4CAF50'; // Green border
        }
    });

    // Alert if no match is found
    if (!found) {
        alert('No plant found matching your search.');
    }
}

// Add event listener to the search button
searchButton.addEventListener('click', handleSearch);

// Optional: Allow pressing Enter key to trigger search
searchInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        handleSearch();
    }
})