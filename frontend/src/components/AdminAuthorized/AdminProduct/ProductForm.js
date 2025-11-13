import axios from "axios"
import toast from "react-hot-toast"
import handleAxiosError from "../../../utils/ErrorHandler"

const ProductForm = ({update, close, product, setProduct}) => {


    const onChangeHandler = (e) => {
        setProduct({...product, [e.target.name]: e.target.value})
    }

    const addProduct = () => {
        axios.post('/api/product/create', {...product})
        .then(response => toast.success(response.data.message))
        .catch(handleAxiosError)
        close();
    }

    const updateProduct = () => {
        axios.patch(`/api/product/update/${product._id}`, {...product})
       .then(response => toast.success(response.data.message))
       .catch(handleAxiosError);
       close();
    }
    return (
        <>
        <div className="d-flex flex-column justify-content-center w-50" style={{padding: "20px"}}>
            <label className="form-label" htmlFor="nameInput">Product Name</label>
            <input id="nameInput" type="text" name="name" className="form-control" placeholder="Enter product name" value={product.name} onChange={onChangeHandler} />
            <label className="form-label" htmlFor="priceInput">Price</label>
            <input id="priceInput" type="text" name="price" className="form-control" placeholder="Enter price" value={product.price} onChange={onChangeHandler} />
            <label className="form-label" htmlFor="quantityInput">Quantity</label>
            <input id="quantityInput" type="number" name="quantity" className="form-control" placeholder="Enter quantity" value={product.quantity} onChange={onChangeHandler} />
            <label className="form-label" htmlFor="imageUrlInput">Image URL</label>
            <input id="imageUrlInput" type="text" name="imageUrl" className="form-control" placeholder="Enter image URL" value={product.imageUrl} onChange={onChangeHandler} />
            <div className="d-flex w-100 gap-2 mt-3">
                {!update && <button className="btn btn-primary w-50" onClick={addProduct}>Add Product</button>}
                {update && <button className="btn btn-success w-50" onClick={updateProduct}>Update Product</button>}
                <button className="btn btn-secondary w-50" onClick={close}>Cancel</button>
            </div>
        </div>
        </>
    )
}

export default ProductForm;