import {Routes, Route, Navigate} from 'react-router-dom';
import HomePage from './pages/home/HomePage.jsx';
import LoginPage from '../src/pages/LoginPage.jsx'
import SignUpPage from '../src/pages/SignUpPage.jsx'
import WatchPage from "./pages/WatchPage.jsx";
import Footer from './components/Footer.jsx';
import SearchPage from './pages/SearchPage.jsx';
import SearchHistoryPage from './pages/SearchHistoryPage.jsx';
import NotFoundPage from "./pages/404";
import { Toaster } from 'react-hot-toast';
import { useAuthStore } from './store/authUser.js';
import { useEffect } from 'react';
import { Loader } from 'lucide-react';


function App(){
  const { user, isCheckingAuth ,authcheck } = useAuthStore()
  console.log("auth user  is here:",user);

  useEffect(()=> {
    authcheck();
  }, [authcheck]);

  if(isCheckingAuth) {
    return (
      <div className='h-screen'>
        <div className='flex justify-center items-center bg-black h-full'>
          <Loader className='animate-spin text-red-600 size-10' />
        </div>
      </div>
    )
  }
  return (
    <>
        <Routes>
          <Route path="/" element={<HomePage/>} />
          <Route path="/login" element={!user ?<LoginPage/> : <Navigate to={"/"} />}/>
          <Route path="/signup" element={!user ? <SignUpPage/> : <Navigate to={"/"} />} />
          <Route path="/watch/:movieid" element={user ?  <WatchPage/> : <Navigate to={"/login"} />} />
          <Route path="/search" element={user ?  <SearchPage/> : <Navigate to={"/login"} />} />
          <Route path="/history" element={user ?  <SearchHistoryPage/> : <Navigate to={"/login"} />} />
          <Route path="/*" element={<NotFoundPage />} />
        </Routes>
       
        <Footer/>
         <Toaster />
    </>
  );
}
export default App;