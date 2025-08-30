import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import Store from './store.jsx'
import './App.css'

export const IconSwitch = ({icon, onSwitch}) => {
  return (
    <div onClick={onSwitch} className="material-icons">{icon}</div>
  )

}


export const CardsView = ({cards}) => {
  return (
    <div className="cards-list">
    
    {cards.map((card, index) => {
      return(
        <div className='ShopCard'>
        <div key={index}>
      <div className='card-title'>{card.name}</div>
      <div className='color-product'>{card.color}</div>
      <img src={card.img} className='image-card' alt={card.name}></img>
      <div className="btn-and-price">
      <div className='price-product'>${card.price}</div>
      <button className='add-card'>add to card</button>
      </div>
      </div>
      </div>
        )})}
    </div>
  )
}

export const ListView = ({items}) => {
  return (
    <div className="list-items">
    
    {items.map((item, index) => {
      return(
        <div key={index} className='ShopItem'>
        <img src={item.img} className='image-item' alt={item.name}></img>
      <div className='item-title'>{item.name}</div>
      <div className='color-item'>{item.color}</div>
      
      
      <div className='price-product-item'>${item.price}</div>
      <button className='add-card-item'>add to card</button>
      </div>
      
      
        )})}
    </div>
  )
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Store />
  </StrictMode>,
)
