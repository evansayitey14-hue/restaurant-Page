export default function createHomePage() {
    const contentDiv = document.getElementById('content');
    console.log(contentDiv);

    contentDiv.innerHTML = '';
    //homePage Container

    const homeContainer = document.createElement('div');
    homeContainer.classList.add('homeContainer');

    const titleContainer = document.createElement('div');
    titleContainer.classList.add('titleContainer');

    //creating the title
    const title = document.createElement('h1');
    title.classList.add('title');
    title.textContent = 'Purple Breakfast Hideout';

    //creating two containers for image
    const imgContainer1 = document.createElement('div');
    imgContainer1.classList.add('imgContainer1');
    imgContainer1.style.backgroundSize = 'cover';
    imgContainer1.style.height = '100px';
    imgContainer1.style.width = '200px';

    

    const imgContainer2 = document.createElement('div');
    imgContainer2.classList.add('imgContainer2');
    imgContainer2.style.backgroundSize = 'cover';
    imgContainer2.style.height = '100px';
    imgContainer2.style.width = '200px';

    //creating imageBackgroundDiv
   



    //appending title to titleContainer
    titleContainer.appendChild(title);
    titleContainer.appendChild(imgContainer1);
    titleContainer.appendChild(imgContainer2);

    homeContainer.appendChild(titleContainer);

    contentDiv.appendChild(homeContainer);

    //creatind an advertisement section
    const adSection = document.createElement('div');
    adSection.classList.add('adSection');

    const adTextContainer = document.createElement('div');
    adTextContainer.classList.add('adTextContainer');

    const adText = document.createElement('p');
    adText.classList.add('adText');
    adText.textContent = 'Come and enjoy our special breakfast menu with a touch of purple! The atmosphere and customer service make you feel like you are sitting in the middle of the woods, eating like a bear! This is exactly the kind of place that I like to return to again and again.';

    const quoteAuthor = document.createElement('p');
    quoteAuthor.classList.add('quoteAuthor');
    quoteAuthor.textContent = '- Evans Ayitey';

    const imgContainer3 = document.createElement('div');
    imgContainer3.classList.add('imgContainer3');
    imgContainer3.style.backgroundSize = 'cover';
    imgContainer3.style.height = '100px';
    imgContainer3.style.width = '200px';

    adTextContainer.appendChild(adText);
    adTextContainer.appendChild(quoteAuthor);
    adSection.appendChild(imgContainer3);

    adSection.appendChild(adTextContainer);

    contentDiv.appendChild(adSection);
    

    //hours
    const hoursSection = document.createElement('div');
    hoursSection.classList.add('hoursSection');

    const hoursTitle = document.createElement('h2');
    hoursTitle.classList.add('hoursTitle');
    hoursTitle.textContent = 'Hours';

    const hoursList = document.createElement('p');
    hoursList.classList.add('hoursList');
    hoursList.innerHTML = 'Monday : 6am - 2pm <br>Tuesday: 6am - 2pm <br>Wednesday: 6am - 2pm<br>Thursday: 6am - 2pm<br>Friday: 6am - 2pm<br>saturday: 7am - 3pm<br>Sunday: 7am - 3pm';

    hoursSection.appendChild(hoursTitle);
    hoursSection.appendChild(hoursList);

    contentDiv.appendChild(hoursSection);

    //location
    const locationContainer = document.createElement('div');
    locationContainer.classList = 'locationContainer';

    const locationTitle = document.createElement('p');
    locationTitle.classList = 'locationTitle';
    locationTitle.textContent = "Location";

    const locationDetails = document.createElement('p');
    locationDetails.classList = 'locationDetails';
    locationDetails.textContent = 'Purple st 2478';
    
    locationContainer.appendChild(locationTitle)
    locationContainer.appendChild(locationDetails);
   
    contentDiv.appendChild(locationContainer);


}