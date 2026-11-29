const myLibrary = [];

function Book(title, author, pages, read) {
    this.title = title;
    this.author = author;
    this.pages = pages;
    this.read = read;
    this.id = crypto.randomUUID();

    this.info = function (){
        let read = this.read ? 'read.' : 'not read yet.';
        return `ID: ${this.id}. ${this.title} by ${this.author}, ${this.pages} pages, ${read}`;
    }
}

function addBookToLibrary(book) {
    myLibrary.push(book);
}

function addLibraryToTable(library, table){
    for (let book of library) {
        const line = document.createElement('tr');
        for (let data in book){
            if (typeof book[data] === 'function'){
                break;
            }

            const tableData = document.createElement('td');
            tableData.textContent = book[data];
            line.appendChild(tableData);
        }

        const td = document.createElement('td');
        const deleteButton = document.createElement('button');
        deleteButton.classList.add('delete');
        deleteButton.dataset.id = book.id;
        deleteButton.textContent = 'Delete';
        td.appendChild(deleteButton);
        line.appendChild(td);
        const isReadTd = document.createElement('td');
        const isReadButton = document.createElement('button');
        if(book.read === false){
            isReadButton.textContent = '✓';
        } else {
            isReadButton.textContent = '✕';
        }
        isReadButton.dataset.id = book.id;
        isReadTd.appendChild(isReadButton);
        line.appendChild(isReadTd);
        
        

        table.appendChild(line);
    }
}

function clearTable(table){
    const childs = table.querySelectorAll('tr');
    for (let child of childs){
        table.removeChild(child);
    }
}

const hobbit = new Book('The Hobbit', 'J.R.R. Tolkien', 295, true);

const table = document.querySelector('tbody');

addBookToLibrary(hobbit);

addLibraryToTable(myLibrary, table);

const dialog = document.querySelector('dialog');
const showButton = document.querySelector('dialog + button');
const cancelButton = document.querySelector('#cancel');
const addButton = document.querySelector('#addbutton');

showButton.addEventListener('click', () => {
    dialog.showModal();
})

cancelButton.addEventListener('click', () => {
    dialog.close();
})

addButton.addEventListener('click', () => {
    
    const title = document.querySelector('#title');
    const author = document.querySelector('#author');
    const pages = document.querySelector('#pages');
    const read = document.querySelector('#read');

    const newBook = new Book(title.value, author.value, pages.value, read.checked);
    addBookToLibrary(newBook);

    title.value = '';
    author.value = '';
    pages.value = '';
    read.checked = false;
    dialog.close();
    clearTable(table);
    addLibraryToTable(myLibrary, table);
})

function deleteBook(e){
    let i = 0;
    for (let book of myLibrary){
        if (book.id === e.target.dataset.id && e.target.textContent === 'Delete'){
            break;
        }
        i++;
    }
    myLibrary.splice(i, 1);
    clearTable(table);
    addLibraryToTable(myLibrary, table);
}

function switchStatus(e){
    let i = 0;
    for (let book of myLibrary){
        if (book.id === e.target.dataset.id && (e.target.textContent === '✓' 
                                             || e.target.textContent === '✕')){
            break;
        }
        i++;
    }
    myLibrary[i].switchRead();
    clearTable(table);
    addLibraryToTable(myLibrary, table);
}

table.addEventListener('click', deleteBook);

table.addEventListener('click', switchStatus);

Book.prototype.switchRead = function (){
    this.read = !this.read;
}



