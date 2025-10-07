const getStoredBooks = () => {
    const data = localStorage.getItem('books');
    if(data){
        const new_data = JSON.parse(data);
        return new_data;
    }
    else{
        return [];
    }
}




const storedBooks = (id) => {
    const books = getStoredBooks();
    if(books.includes(id)){
        alert('This book is already added to your list.');
    }
    else{
        books.push(id);
        localStorage.setItem('books', JSON.stringify(books));

    }
}

export {storedBooks, getStoredBooks};