import React from 'react';
import { Outlet, useNavigation } from 'react-router';
import Header from './Header';
import Footer from './Footer';
import SideBar from './SideBar';
import './Root.css'


const Root = () => {
  const navigation = useNavigation();
  const isNavigating = Boolean(navigation.location);
  return (
    <div>
      <Header></Header>
      <div className='root-main '>
        <aside>
<SideBar></SideBar>
        </aside>
       {isNavigating && <p>Loading....... </p>}
        <Outlet>

        </Outlet>
     </div>
      <Footer></Footer>
      
    </div>
  );
};

export default Root;