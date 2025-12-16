export default function createMenuPage() {
    const contentDiv = document.getElementById('content');
    contentDiv.innerHTML = '';

    const menuContainer = document.createElement('div');
    menuContainer.classList.add('menuContainer');

 //creating the menu title container and the text
    const menuTiltleContainer = document.createElement('div');
    menuTiltleContainer.classList.add('menuTitleContainer');

    const menuHeading = document.createElement('div');
    menuHeading.classList.add('menuHeading');

    const menuTitle = document.createElement('h1');
    menuTitle.classList.add('menuTitle');
    menuTitle.textContent  = 'Menu';

    
    //creating two containers for image
    const imgContainer4 = document.createElement('div');
    imgContainer4.classList.add('imgContainer4');
    imgContainer4.style.backgroundSize = 'cover';
    imgContainer4.style.height = '100px';
    imgContainer4.style.width = '200px';

    


    menuHeading.appendChild(menuTitle);

    menuTiltleContainer.appendChild(menuHeading);
    menuTiltleContainer.appendChild(imgContainer4);
   

    menuContainer.appendChild(menuTiltleContainer);

    contentDiv.appendChild(menuContainer);



    //creating beverages container
    const beverageContainer  = document.createElement('div');
    beverageContainer.classList.add('beverageContainer');

    const beverageTitleContainer = document.createElement('div');
    beverageTitleContainer.classList.add('beverageTitleContainer');

    const beverageTitle = document.createElement('h2');
    beverageTitle.classList.add('beverageTile');
    beverageTitle.textContent = 'Beverages';

    const imgContainer5  = document.createElement('div');
    imgContainer5.classList.add('imgContainer5');
    imgContainer5.style.backgroundSize = 'cover';
    imgContainer5.style.height = '100px';
    imgContainer5.style.width = '200px';

    beverageTitleContainer.appendChild(beverageTitle);
    beverageContainer.appendChild(beverageTitleContainer);
    beverageContainer.appendChild(imgContainer5);

    contentDiv.appendChild(beverageContainer);

    //products container

    const productContainer1 = document.createElement('div');
    productContainer1.classList.add('productContainer1');


    //titleContainer1
    const productContainer1TitleContainer  = document.createElement('div');
    productContainer1TitleContainer.classList.add('productContainer1TitleContainer');

    const productContainer1Title = document.createElement('h3');
    productContainer1Title.classList.add('productContainer1Title');
    productContainer1Title.textContent = 'Cappuccino';

    //titleContainer1 description
    const productContainer1DescriptionContainer = document.createElement('div');
    productContainer1DescriptionContainer.classList.add('productContainer1DescriptionContainer');

    const productContainer1Description = document.createElement('p');
    productContainer1Description.classList.add('productContainer1Description');
    productContainer1Description.textContent = 'Small-batch beans. Expert brewing. Perfect finishes. Our coffee menu features locally roasted specialties, classic espresso drinks, and unique house creation';

    //product price
    const productPrice1 = document.createElement('p');
    productPrice1.classList.add('productPrice1');
    productPrice1.textContent = '$2';



    //product1imageContainer
    const product1ImageContainer = document.createElement('div');
    product1ImageContainer.classList.add('product1ImageContainer');
    product1ImageContainer.style.border = '1px solid black';
    product1ImageContainer.style.height = '230px';
    product1ImageContainer.style.width  ='230px';


    //appending
    productContainer1TitleContainer.appendChild(productContainer1Title);
    productContainer1DescriptionContainer.appendChild(productContainer1Description);
    productContainer1.appendChild(productContainer1Title);
    productContainer1.appendChild(productContainer1DescriptionContainer);
    productContainer1.appendChild(productPrice1);
    productContainer1.appendChild(product1ImageContainer);

    contentDiv.appendChild(productContainer1);



    
    const productContainer2 = document.createElement('div');
    productContainer2.classList.add('productContainer2');
    //titleContainer2
    const productContainer2TitleContainer  = document.createElement('div');
    productContainer2TitleContainer.classList.add('productContainer2TitleContainer');

    const productContainer2Title = document.createElement('h3');
    productContainer2Title.classList.add('productContainer2Title');
    productContainer2Title.textContent = 'Herbal Tea';

    //titleContainer1 description
    const productContainer2DescriptionContainer = document.createElement('div');
    productContainer2DescriptionContainer.classList.add('productContainer2DescriptionContainer');

    const productContainer2Description = document.createElement('p');
    productContainer2Description.classList.add('productContainer2Description');
    productContainer2Description.textContent = 'Unwind with our curated selection of herbal teas. Each caffeine-free blend is crafted from whole leaves, flowers, and spices—steeped to release gentle flavors and calming aromas. From soothing chamomile to vibrant hibiscus or spiced turmeric, find your moment of calm in a cup.'

    //product price
    const productPrice2 = document.createElement('p');
    productPrice2.classList.add('productPrice2');
    productPrice2.textContent = '$3';



    //product1imageContainer
    const product2ImageContainer = document.createElement('div');
    product2ImageContainer.classList.add('product2ImageContainer');
    product2ImageContainer.style.border = '1px solid black';
    product2ImageContainer.style.height = '230px';
    product2ImageContainer.style.width  ='230px';


    //appending
    productContainer2TitleContainer.appendChild(productContainer2Title);
    productContainer2DescriptionContainer.appendChild(productContainer2Description);
    productContainer2.appendChild(productContainer2Title);
    productContainer2.appendChild(productContainer2DescriptionContainer);
    productContainer2.appendChild(productPrice2);
    productContainer2.appendChild(product2ImageContainer);

    contentDiv.appendChild(productContainer2);

    
    //creating sides container
    const sidesContainer  = document.createElement('div');
    sidesContainer.classList.add('beverageContainer');

    const sidesTitleContainer = document.createElement('div');
    sidesTitleContainer.classList.add('sidesTitleContainer');

    const sidesTitle = document.createElement('h2');
    sidesTitle.classList.add('sidesTitle');
    sidesTitle.textContent = 'sides';

    const imgContainer7 = document.createElement('div');
    imgContainer7.classList.add('imgContainer7');
    imgContainer7.style.backgroundSize = 'cover';
    imgContainer7.style.height = '100px';
    imgContainer7.style.width = '200px';

    sidesTitleContainer.appendChild(sidesTitle);
    sidesContainer.appendChild(sidesTitleContainer);
    sidesContainer.appendChild(imgContainer7);

    contentDiv.appendChild(sidesContainer);



    //productContainer3

    const productContainer3 = document.createElement('div');
    productContainer3.classList.add('productContainer3');


    //titleContainer3
    const productContainer3TitleContainer  = document.createElement('div');
    productContainer3TitleContainer.classList.add('productContainer3TitleContainer');

    const productContainer3Title = document.createElement('h3');
    productContainer3Title.classList.add('productContainer3Title');
    productContainer3Title.textContent = 'Toast and Jam';

    //titleContainer3 description
    const productContainer3DescriptionContainer = document.createElement('div');
    productContainer3DescriptionContainer.classList.add('productContainer3DescriptionContainer');

    const productContainer3Description = document.createElement('p');
    productContainer3Description.classList.add('productContainer3Description');
    productContainer3Description.textContent = 'A slice of toast, your choice of bread, and our homemade blackberry or raspberry jam.';

    //product price3
    const productPrice3 = document.createElement('p');
    productPrice3.classList.add('productPrice3');
    productPrice3.textContent = '$1';



    //product3imageContainer
    const product3ImageContainer = document.createElement('div');
    product3ImageContainer.classList.add('product3ImageContainer');
    product3ImageContainer.style.border = '1px solid black';
    product3ImageContainer.style.height = '230px';
    product3ImageContainer.style.width  ='230px';


    //appending
    productContainer3TitleContainer.appendChild(productContainer3Title);
    productContainer3DescriptionContainer.appendChild(productContainer3Description);
    productContainer3.appendChild(productContainer3Title);
    productContainer3.appendChild(productContainer3DescriptionContainer);
    productContainer3.appendChild(productPrice3);
    productContainer3.appendChild(product3ImageContainer);

    contentDiv.appendChild(productContainer3);


    //productContainer4

    const productContainer4 = document.createElement('div');
    productContainer4.classList.add('productContainer4');


    //titleContainer4
    const productContainer4TitleContainer  = document.createElement('div');
    productContainer4TitleContainer.classList.add('productContainer4TitleContainer');

    const productContainer4Title = document.createElement('h3');
    productContainer4Title.classList.add('productContainer4Title');
    productContainer4Title.textContent = 'Fresh Fruit';

    //titleContainer4 description
    const productContainer4DescriptionContainer = document.createElement('div');
    productContainer4DescriptionContainer.classList.add('productContainer4DescriptionContainer');

    const productContainer4Description = document.createElement('p');
    productContainer4Description.classList.add('productContainer4Description');
    productContainer4Description.textContent = 'A small bowl of fresh fruit, whatever we find at the market for the day.';
    const productPrice4 = document.createElement('p');
    productPrice4.classList.add('productPrice4');
    productPrice4.textContent = '$3';



    //product4imageContainer
    const product4ImageContainer = document.createElement('div');
    product4ImageContainer.classList.add('product4ImageContainer');
    product4ImageContainer.style.border = '1px solid black';
    product4ImageContainer.style.height = '230px';
    product4ImageContainer.style.width  ='230px';


    //appending
    productContainer4TitleContainer.appendChild(productContainer4Title);
    productContainer4DescriptionContainer.appendChild(productContainer4Description);
    productContainer4.appendChild(productContainer4Title);
    productContainer4.appendChild(productContainer4DescriptionContainer);
    productContainer4.appendChild(productPrice4);
    productContainer4.appendChild(product4ImageContainer);

    contentDiv.appendChild(productContainer4);


}