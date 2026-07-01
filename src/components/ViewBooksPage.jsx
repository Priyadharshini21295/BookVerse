import { useEffect, useState } from "react"
import axios from 'axios'
import { Link } from "react-router-dom"
import ShowBooks from "./ShowBooks"


export const ViewBooksPage=()=>{

    const [books, setBooks] = useState([]) // 10 
    const [keyword, setKeyword] = useState("")

    async function fetchBooks() {        
        try{
            const res = await axios.get('http://localhost:5000/books')
            // console.log(res.data); 
            setBooks(res.data)
        }catch(error){
            console.log(error);
        }        
    }

    // function handleChange(e){
    //     setKeyword()
    // }

    useEffect(()=>{
        fetchBooks()
    }, [])

    function filterByCategory(category){
        const filtered = books.filter(book => book.category === category)
        setBooks(filtered)        
    }

    function filterByGenre(genre){
        const filtered = books.filter(book => book.genre.includes(genre))  // drama
        setBooks(filtered)  
    }

    function searchBook(){
        const filtered = books.filter( book => book.bookName.toLowerCase().includes(keyword.toLowerCase()))
        setBooks(filtered)
    }   

  async function deleteBook(id){   
    
        try {
        const res = await axios.delete(`http://localhost:5000/books/${id}`);

        console.log(res.data);
        alert("Book deleted successfully");
        fetchBooks()

    } catch (error) {
        console.log(error);
    }
    }

    return <>
        <h3 className="text-center">All Books</h3>

        <ShowBooks 
        books={books}
        keyword={keyword}
        setKeyword={setKeyword}
        searchBook={searchBook}
        deleteBook={deleteBook}
        filterByCategory={filterByCategory}
        filterByGenre={filterByGenre}
        fetchBooks={fetchBooks}
      />

       
    </>
}