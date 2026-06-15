import './style.css';
import { createContentHome } from './content-home.js';
import { createContentMenu } from './content-menu.js';
import { createContentContacts } from './content-contacts.js';

const content = document.querySelector('#content');
const tabs = document.querySelector('.tabs');

createContentHome();

const changeTab = (event) => {
    if (event.target.tagName != 'BUTTON') return;
    
    content.replaceChildren();
    
    switch (event.target.id) {
        case 'tab-home':
            createContentHome()
            break;
        case 'tab-menu':
            createContentMenu()
            break;
        case 'tab-contacts':
            createContentContacts()
            break;
    }
}

tabs.addEventListener('click', changeTab);