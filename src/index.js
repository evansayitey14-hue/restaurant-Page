import './styles.css';
import './style2.css';
import createHomePage from './home.js';
import createMenuPage from './menu.js';
import createContactPage from './contact.js';

// Wait for DOM to be fully loaded
document.addEventListener('DOMContentLoaded', () => {
    const contentDiv = document.getElementById('content');
    
    // Function to clear the content div
    function clearContent() {
        contentDiv.innerHTML = '';
    }
    
    // Function to switch tabs
    function switchTab(tabFunction) {
        clearContent();
        tabFunction();
        
       
    }
    
    // Add event listeners to buttons
    const homeBtn = document.getElementById('home');
    const menuBtn = document.getElementById('menu');
    const aboutBtn = document.getElementById('contact');
    
    homeBtn.addEventListener('click', () => switchTab(createHomePage));
    menuBtn.addEventListener('click', () => switchTab(createMenuPage));
    aboutBtn.addEventListener('click', () => switchTab(createContactPage));
    
    // Initial load - show home page
    createHomePage();
});