import axios from "axios";
import { useState } from "react"
import { useNavigate } from "react-router-dom"

export const AddBook =()=>{
   const [book, setBook] = useState({
        bookId:0,
        bookName:'',
        author:'',
        imgUrl:'',
        category:'fiction',
        genre:'',
        price:'',
        stockCount:0
    })

    const myNavi = useNavigate();


    function handleChange(e){
        setBook({
            ...book, [e.target.name] : 
            e.target.name === 'bookId' ||e.target.name === 'price' || e.target.name === 'stockCount' ?
            Number(e.target.value) : e.target.value
        })
    }

    async function addNewBook(e){
        e.preventDefault();
        
        try{

            const res = await axios.get(`http://localhost:5000/books?bookId=${book.bookId}`)
            if(res.data.length === 0){
                
                const addedBook = await axios.post('http://localhost:5000/books', book)
                if (addedBook) {
                    alert('added successfully...')
                    setBook({
                        bookId: 0,
                        bookName: '',
                        author: '',
                        imgUrl: '',
                        category: 'fiction',
                        genre: '',
                        price: '',
                        stockCount: 0
                    })
                    myNavi("/admin")
                }              
                
            }
            else
                alert('Book already exists')
            
        }
        catch(error){console.log(error);}

    }
    return <>
        <h3 className="text-center">Add Book</h3>
        <div className="container w-50">
            <form action="" onSubmit={addNewBook}>
                <div className="form-group">
                    <input type="text" name="bookId" value={book.bookId} onChange={handleChange} placeholder="Book ID" className="form-control my-2" required/>
                </div>
                <div className="form-group">
                    <input type="text" name="bookName" value={book.bookName} onChange={handleChange} placeholder="Book Name" className="form-control my-2" required/>
                </div>
                <div className="form-group">
                    <input type="text" name="author" value={book.author} onChange={handleChange} placeholder="Book Author" className="form-control my-2" required/>
                </div>
                {/* <div className="form-group">
                    <input type="text" name="imgUrl" value={book.imgUrl} onChange={handleChange} placeholder="Book Image" className="form-control my-2" required/>
                </div> */}
                <div className="form-group">
                    <select name="category" value={book.category} className="form-select my-2">
                        <option value="fiction">Ficition</option>
                        <option value="non-fiction">Non-Ficition</option>
                    </select>
                </div>
                <div className="form-group">
                    <input type="text" name="genre" value={book.genre} onChange={handleChange} placeholder="Book Genre" className="form-control my-2" required/>
                </div>
                <div className="form-group">
                    <input type="text" name="price" value={book.price} onChange={handleChange} placeholder="Book price" className="form-control my-2" required/>
                </div>
                <div className="form-group">
                    <input type="number" name="stockCount" value={book.stockCount} onChange={handleChange} placeholder="Book count" className="form-control my-2" required/>
                </div>
                <input type="submit" value="Add Book" />
            </form>
        </div>
    </>
}