import React from 'react';
import './index.css';
import Section1 from './components/Section1/Section1';
import Section2 from './components/Section2/Section2';

const App = () => {
  const users = [
    {
      img: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=688', 
      intro:'', 
      color: 'orange',
      tag:'Satisfied'
    },
    {
      img: 'https://images.unsplash.com/photo-1555421689-43cad7100750?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=687', 
      intro:'', 
      color: 'blue',
      tag:'Underserved'
    },
    {
      img: 'https://images.unsplash.com/photo-1635768229592-8c2532d33cb7?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1074', 
      intro:'', 
      color: 'green',
      tag:'Underbanked'
    }
  ];
    
  return (
    <div>
      <Section1 users={users}/>
      <Section2 />
    </div>
  );
}

export default App;
