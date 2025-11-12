
import React from 'react';
const profile = async ({params}:any) => {
      const {id} = await params;
  return (
    <div className="flex h-screen w-screen justify-center items-center">
        <h1 className="bg-yellow-800 p-3">{id}</h1>
    </div>
  )
}

export default profile;