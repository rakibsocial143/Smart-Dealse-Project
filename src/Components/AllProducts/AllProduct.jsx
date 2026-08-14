import { useEffect,useState,use } from 'react'
import useAxiosSecure from '../../Hooks/useAxiosSecure'
import Product from '../LatestProduct/Product'
import { AuthContext } from '../../Contexts/AuthContext'

const AllProduct = () => {
    const [ por, setPro ] = useState([]);
    const axiosSecure = useAxiosSecure()
    const { loading } = use(AuthContext)


    useEffect(() => {
        axiosSecure.get('/products')
        .then(res => {
            if(loading) return;
            setPro(res.data)
        }) 
    } , [axiosSecure,loading,setPro])

    return(
        <div className="bg-gradient-to-r from-[#FCE7F3] via-[#F8FAFC] to-[#E0F2FE]">
            <div className="max-w-7xl mx-auto py-20">
                <div className="text-secondary text-[48px] text-center font-bold">All <span className='my-text'>Products</span></div>
                <div className="grid grid-cols-3 gap-5 mt-10">
                    {
                        por.map(products => <Product key={products._id} products = { products } /> )
                    }
                </div>

            </div>
        </div>
    )
}

export default AllProduct;