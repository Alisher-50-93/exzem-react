import React from 'react'
import Navigation from './components/Navigation/Navigation'
// import Content from './components/Content/Content'
// import Header from './components/Header/Header'

import table from './assets/Frame.png'
import menus from './assets/Frame1.png'
import order from './assets/Frame2.png'
import promos from './assets/Frame3.png'
import report from './assets/Frame4.png'
import settings from './assets/Frame5.png'
import Menus from './components/main/Menus/Menus'
import Categories from './components/main/Categories/Categories'

const data = [
  {
    title: 'Table',
    icon: table,
    link: '/table',
  },
  {
    title: 'Menus',
    icon: menus,
    link: '/menus',
  },
  {
    title: 'Order',
    icon: order,
    link: '/order',
  },
  {
    title: 'Promos',
    icon: promos,
    link: '/promos',
  },
  {
    title: 'Report',
    icon: report,
    link: '/report',
  },
  
  {
    title: 'Settings',
    icon: settings,
    link: '/settings',
  },

];

const App = () => {
  return (
    <div className='flex bg-[#F6F5F5]'>
      <Navigation data={data} />
      <Menus />
      <Categories />
    </div>
  )
}

export default App
