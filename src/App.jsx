import React,{ useState } from 'react';


const App = () => {

  const [title, settitle] = useState('');
  const [details, setDetails] = useState('');

  const [ task, setTask ]= useState([ ]);

  const submitHandler = (e) =>{
    e.preventDefault();

    const copyTask = [...task];
     copyTask.push({title,details});

     setTask(copyTask);
   

    settitle('');
    setDetails('');
    
  }


  const deleteNote = (idx) => {
    const copyTask = [...task];
    copyTask.splice(idx,1)
    
    setTask(copyTask)
  }

  return (
    <div className='h-screen lg:flex bg-black text-white '>
     
      <form onSubmit={(e)=>{
        submitHandler(e)
      }} className='flex gap-4 lg:w-1/2  flex-col  items-start p-10'>

        <h1 className='text-4xl font-bold'>Add Notes</h1>

          <input 
          type='text'
          placeholder ='Enter Notes Title'
          className='px-5 w-full font-medium py-2 border-2  outline-none rounded'
          value={title}
          onChange={(e)=>{
            settitle(e.target.value);
          }}

          />

          <textarea
            type='text'
           className='px-5 w-full font-medium  h-32 py-2 border-2 outline-none  rounded'
             placeholder='write Details'
             value={details}
             onChange={(e)=>{
                setDetails(e.target.value);
             }}
          />
          <button className='bg-white active:scale-95 w-full  font-medium text-black px-5 py-2 rounded'>Add Note</button>
       
       </form>

       <div className='lg:w-1/2 lg:border-l-2 p-10'>

        <h1 className='text-4xl font-bold'>Recent Notes</h1>
        <div className='flex flex-wrap items-start justify-start  gap-5 mt-5 h-[90%] overflow-auto'>
          {task.map(function(elem, idx){
            return (
              <div key={idx} className='flex justify-between flex-col items-start  relative h-52 w-60 rounded-xl pt-9 pb-4 px-4  bg-cover  bg-[url(https://png.pngtree.com/png-clipart/20230709/original/pngtree-pinned-note-paper-white-background-white-illustration-vector-png-image_9281541.png)]'>
              
              <div>
                <h3 className='text-black font-semibold mb-2'>{elem.title}</h3>
                <p className='text-gray-800 text-sm mb-2'>{elem.details}</p>
              </div>
              <button onClick={() => {
                 deleteNote(idx)
              }} className=' active:scale-95 w-full cursor-pointer bg-red-600 py-1 text-xs font-bold text-white rounded-[6px]'>Delete</button>
                
              </div>
            )
          })}
          
         </div>
       
       </div>
    </div>
  )
}

export default App