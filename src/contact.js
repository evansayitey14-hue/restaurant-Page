export default function createContactPage(){
    const contentDiv = document.getElementById('content');
    contentDiv.innerHTML = ''
    
   //contact us container creation

    const contactContainer = document.createElement('div');
    contactContainer.classList.add('contactContainer');

    const contactContainerTitle = document.createElement('div');
    contactContainerTitle.classList.add('contactContainerTitle');

    const contactTitle = document.createElement('h1');
    contactTitle.classList.add('contactTitle');
    contactTitle.textContent = 'Contact Us';

    const imgContainer6 = document.createElement('div');
    imgContainer6.classList.add('imgContainer6');
    imgContainer6.style.backgroundSize = 'cover';
    imgContainer6.style.height = '100px';
    imgContainer6.style.width = '200px';

    contactContainerTitle.appendChild(contactTitle);
    contactContainer.appendChild(contactContainerTitle);
    contactContainer.appendChild(imgContainer6);

    contentDiv.appendChild(contactContainer);


    //contactus info
    const infoContainer = document.createElement('div');
    infoContainer.classList.add('infoContainer');


    const emailInfo = document.createElement('h3');
    emailInfo.classList.add('emailInfo');
    emailInfo.textContent = 'Email: evansayitey14@gmail.com';

    const tel = document.createElement('h3');
    tel.classList.add('tel');
    tel.textContent = 'tel: +233 504985492';

   
    infoContainer.appendChild(emailInfo);
    infoContainer.appendChild(tel);

    contentDiv.appendChild(infoContainer);






    

}