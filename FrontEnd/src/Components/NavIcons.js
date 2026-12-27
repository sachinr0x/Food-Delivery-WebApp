import {Link} from 'react-router-dom'
import {useSelector} from 'react-redux'

const cartIcon = new URL('../../Resources/icons_and_logos/cart-icon.svg', import.meta.url).href

const NavIcons = () =>{
   const cartItemCount = useSelector((store) => store.cart.items.length);

   return (<div className = "nav-icons">
    <ul className = "nav-list">
        <li><Link to="/">Home</Link></li>
        <li><Link to="/contact">Contact Us</Link></li>
        <li><Link to="/about">About Us</Link></li>
        <li><Link to="/cart"><img src={cartIcon} alt="Cart" /></Link><h2>({cartItemCount})</h2> </li>
        <li><Link to="/grocery">Grocery</Link></li>
    </ul>
    </div>)
}

export default NavIcons;
