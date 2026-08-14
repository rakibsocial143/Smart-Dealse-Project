import { AuthContext } from '../Contexts/AuthContext'
import { use } from 'react'
import { Navigate, useLocation } from 'react-router'

const PrivateRoute = ({children}) => {

    const { loading,user } = use(AuthContext)
    const location = useLocation();

    if(loading){
        return <div className="flex justify-center items-center">
            <span className="loading loading-bars loading-xl"></span>
        </div>
    }
    if(user){
        return children
    }
    

    return <Navigate state= {location?.pathname} to='/login' />
}

export default PrivateRoute;