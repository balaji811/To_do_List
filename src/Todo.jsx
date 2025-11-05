import {useState} from "react";

function Todo(){

    const [list , setList] = useState([]);
    const [items,setItem] = useState();

    const changeValue = (event) => {
        setItem(event.target.value);
    }

    const Change= () => {
         const newitem = {ite : items};
         setList(l => [...l,newitem]);
          setItem("");

    }
    const removeItem = (index) => {
        setList(l => l.filter((_,i) => i != index));
    }
        
    return(
        <div className="main">
            <div className="listmain">
       <div><h1> To-Do-List</h1></div>
      <div> <input className="box" type="text" placeholder="Enter the items" value={items} onChange={changeValue} />
       <button className="button" onClick={Change}>Add</button></div>
       </div>
        <h2>Your List...</h2>
        
         {list.map((item,index) =>(
            <div className="item">
            <li className="listitem"  key={index} onClick={() => removeItem(index)}>{item.ite} <span className="special">🗑️</span> </li>
            </div>
         ))}
      </div>

    );
}

export default Todo;