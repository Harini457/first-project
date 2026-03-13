import React from 'react'
import swiggy from "../images/swiggy.webp";
import zomato from "../images/zomato.webp";
import kfc from "../images/kfc_png.webp";
const Hero = () => {
    return (
<div className='hero'>
<div className='left'>
<span className='title'>Taste The Best KFC Chicken</span>
<p>Lorem ipsum dolor sit, amet consectetur adipisicing elit. Atque voluptatum ab laudantium enim culpa maxime esse vitae laboriosam ratione earum! Voluptas dolorem perspiciatis quia dolore repudiandae nobis eligendi ullam. Dolores?</p>
<div className='btns'>                    
<button className='btn1'>ORDER NOW</button>
<button className='btn2'>KFC CHICKEN</button>
</div>

<div className='social'>
<span className='social-1'>Also Avilable On</span>
<div className='social-icons'>
                    <img src={swiggy} alt=''  />
                    <img src={zomato} alt=''  />
                </div>
            </div>
</div>
            <div className='right'>
                <img src={kfc} alt=''/>
            </div>
        </div>
    )
}

export default Hero
