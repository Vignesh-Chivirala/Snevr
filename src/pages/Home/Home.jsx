import React from 'react'

import Navbar from './Navbar'
import Hero from './Hero'
import ShoeCard from './ShoeCard'
import LatestCollection from './LatestCollections'
import BestSelling from './BestSelling'
import Footer from './Footer'
import TopCollection from './TopCollection'
import Features from './Features'
import {assets} from '../../assets/assets.js'

const shoes = [
  { id: 1, name: 'Air Max Pro', price: 500, image: '/assets/s1.jpg' },
  { id: 2, name: 'Air Max Pro', price: 500, image: '/assets/s2.jpg' },
  { id: 3, name: 'Air Max Pro', price: 500, image: '/assets/s3.jpg' }
];

const bestSelling = [
  { id: 4, name: 'Air Max Pro', price: 500, image: '/shoes/best1.jpg' },
  { id: 5, name: 'Air Max Pro', price: 500, image: '/shoes/best2.jpg' }
];

function Home() {
  return (
    <>
   <div className="min-h-screen bg-gray-50">
    <Navbar/>
    <Hero/>
    <LatestCollection shoes={shoes}/>
    <BestSelling bestSelling={bestSelling}/>
    <Features/>
    <TopCollection/>
    <Footer/>
   </div>
    </>
  )
}

export default Home