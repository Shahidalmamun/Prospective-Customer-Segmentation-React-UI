import React from 'react';
import RightCard from './RightCard';

const RightContent = (props) => {
  return (
    <div id='right' className='h-full overflow-x-auto shrink-0 flex flex-nowrap gap-10 p-6 w-2/3 rounded-4xl'>
      {props.users.map((elem, idx)=>{
        return <RightCard key={idx} id={idx} color={elem.color} img={elem.img} tag={elem.tag}/>;
      })}
    </div>
  );
}

export default RightContent;
