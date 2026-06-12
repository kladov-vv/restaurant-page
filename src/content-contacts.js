const contacts = {
    phones: [
        '+1 (111) 111-11-11',
        '+2 (222) 222-22-22',
    ],
    emails: [
        'ourrestaurant@email.com',
    ],  
}

const createContentContacts = () => {
    const content = document.querySelector("#content");
    
    for (const [key, value] of Object.entries(contacts)) {
        const contactsGroupContainer = document.createElement('div');
        contactsGroupContainer.classList.add('contact-group-container');
        content.appendChild(contactsGroupContainer);

        const contactsGroupName = document.createElement('h3');
        contactsGroupName.textContent = (key === 'emails') ? 
            `${key.charAt(0).toUpperCase()}-${key.slice(1)}`:
            `${key.charAt(0).toUpperCase()}${key.slice(1)}`;
        contactsGroupContainer.appendChild(contactsGroupName);

        const contactsList = document.createElement('ul');
        contactsGroupContainer.appendChild(contactsList);

        value.forEach((contactInfo) => {
            const contact = document.createElement('li');
            contact.textContent = contactInfo;
            contactsList.appendChild(contact);
        });
    }
}

export { createContentContacts };
