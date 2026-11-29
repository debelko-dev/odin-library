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

        table.appendChild(line);
    }
}

const hobbit = new Book('The Hobbit', 'J.R.R. Tolkien', 295, false);

const table = document.querySelector('tbody');

addBookToLibrary(hobbit);



addLibraryToTable(myLibrary, table);



console.log(table);

console.log(hobbit.info());





console.log(myLibrary);