import React from "react";
import { Component } from "react";
import {IconSwitch,CardsView, ListView} from "./main";
import ShopProducts from './shopProducts'


class Store extends Component {
    constructor(props) {
        super(props)
        this.state = {
            cards: ShopProducts,
            icon: 'view_list'
        } 
    }
   
    onSwitch = () => {
        let iconSwith = this.state.icon === 'view_list' ? 'view_module' : 'view_list';
        this.setState ({
            icon: iconSwith
        })
        
    }
    render() {
        return (
            <div className="container">
                <IconSwitch icon={this.state.icon} onSwitch={this.onSwitch} />
                {this.state.icon === 'view_list' ? (
        <CardsView cards={this.state.cards} />
      ) : (
        <ListView items={this.state.cards} />
      )}
            </div>
        )

    }
}

export default Store;