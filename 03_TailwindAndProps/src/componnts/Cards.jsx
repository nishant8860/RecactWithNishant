import React from 'react'

function Cards({userName, Paragraph}) {
  return (
       <div class="max-w-xs mx-auto mt-10">
  <div class="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300">
 
    <div class="h-32 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500"></div>
    

    <div class="p-5 text-center">
      <div class="w-20 h-20 mx-auto -mt-14 mb-4 rounded-full border-4 border-white overflow-hidden">
        <img 
          src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400" 
          alt="profile" 
          class="w-full h-full object-cover"
        />
      </div>
      
      <h3 class="text-lg font-bold text-gray-800">{userName}</h3>
      <p class="text-sm text-gray-500 mt-1">Nishant@gmail.com</p>
      
      <p class="mt-4 text-gray-600 text-sm">
        Dil se dil tak signal full hai...par dimag ka toh{Paragraph} hamesha network nahi milta 😂
      </p>
      
      <div class="mt-5 flex justify-center gap-6 text-sm">
        <div>
          <span class="font-bold text-indigo-600">69</span>
          <span class="text-gray-500">Posts</span>
        </div>
        <div>
          <span class="font-bold text-indigo-600">420</span>
          <span class="text-gray-500">Following</span>
        </div>
        <div>
          <span class="font-bold text-indigo-600">9.9K</span>
          <span class="text-gray-500">Followers</span>
        </div>
      </div>
    </div>
  </div>
</div>
  )
}

export default Cards