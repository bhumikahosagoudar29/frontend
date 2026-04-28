import React from 'react'
import Body from './components/Body'
import Navbar from './components/Navbar'
import "./App.css"
import Footer from './components/Footer'
import Mid1 from './components/Mid1'
const App = () => {
  return (
    <div>
     <Navbar/>
     <Mid1/>
     <div className='home'>

        <Body img="https://img.freepik.com/free-photo/beautiful-elegance-luxury-fashion-green-handbag_1203-7655.jpg?semt=ais_hybrid&w=740&q=80" name="bag" price="₹299"/>
         <Body img="https://static.vecteezy.com/system/resources/thumbnails/026/680/634/small/pink-female-dress-mock-up-isolated-on-white-background-ai-generative-photo.jpg" name="pinkfrock" price="₹1550"/>
          <Body img="https://m.media-amazon.com/images/I/61npAbhkCuL._SY679_.jpg" name=" Men's Watch - 1513923" price="₹3000"/>
          <Body img="https://m.media-amazon.com/images/I/41IFkSpKscL._SY535_.jpg" name="Stylish Minimal Jewelry" price="₹499"/>
          <Body img="https://m.media-amazon.com/images/I/71Z0xzdc4UL._SX535_.jpg" name="Womens shoes" price="₹600"/>
          <Body img="https://m.media-amazon.com/images/I/717c5EdeRJL._SX679_.jpg" name="Lymio Polo T Shirt for Men" price="₹500"/>
          <Body img="https://m.media-amazon.com/images/I/51CRgxhywFL._SY300_SX300_QL70_FMwebp_.jpg" name="TEX-RO Kitchen Trolley" price="₹3,279"/>
          <Body img="https://m.media-amazon.com/images/I/71MXmswILHL._SX569_.jpg" name="Apple iPhone 17 Pro Max 2" price="₹2,80,000"/>
          <Body img="https://m.media-amazon.com/images/I/51vUMenoNkL._SX679_.jpg" name="Wired Gaming Headset" price="4,999"/>
          <Body img="https://m.media-amazon.com/images/I/61RL1Xu9ZeL._SX569_.jpg" name="Creative Beautiful Home Decor" price="₹1,079"/>
     </div>
     <Footer/>
      </div>
      
   
  );
}

export default App
