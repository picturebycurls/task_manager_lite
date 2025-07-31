import {Route,Routes,Link}from 'react-router-dom'
import Home from './Pages/Home.jsx'
import AddEditTask from './Pages/AddEditTask.jsx'

const App=()=>{
  return(
    <div>
      <nav style={{padding:'10px',backgroundColor:'#f0f0f0'}}>
        <Link to='/' style={{marginRight:"item"}}>Home</Link>
        <Link to='/add'>  Add task </Link>
        </nav>
      <Routes>
        <Route path='/' element={<Home/>}/>
        <Route path='/add' element={<AddEditTask/>}/>
        <Route path='/edit/:id' element={<AddEditTask/>}/>
        </Routes>

    </div>
  );
};
export default App;