import { Copy, Download, Eye, FileText, Globe, Image, Lock, LockIcon, Music, Trash } from 'lucide-react';
import React, { use, useState } from 'react'

function FileCard({file}) {
  const[showActions,setshowActions]=useState(false);
  const getFileIcon=()=>{
    const extension=file.name.split('.').pop().toLowerCase();
    if(['jpg','jpeg','png','gif','bmp','svg'].includes(extension)){
      return <Image className='text-purple-500' size={24} />
    }
    if(['mp4','avi','mov','wmv','flv','mkv'].includes(extension)){
      return <video className='w-12 h-12 bg-gray-200 rounded' />
    }
    if(['mp3','wav','flac','aac'].includes(extension)){
      return <Music size={24} className='text-green-500' />
    }
    if(['pdf','doc','docx','txt'].includes(extension)){
      return <FileText size={24} className='text-purple-500' />
    } }
    
    const formatFileSize=(bytes)=>{
        if(bytes < 1024) return  bytes + ' B';
        else if(bytes < 1048576) return (bytes / 1024).toFixed(1) + ' KB';
        else if(bytes < 1073741824) return (bytes / 1048576).toFixed(1) + ' MB';
        else return (bytes / 1073741824).toFixed(1) + ' GB';
    }

    const formatDate=(dateString)=>{
       const date=new Date(dateString);
       return date.toLocaleDateString(undefined,{ year:'numeric', month:'short', day:'numeric' });
    }
  return (
    <div onMouseEnter={()=>setshowActions(true)} 
    onMouseLeave={()=>setshowActions(false)}
    className="relative group overflow-hidden rounded-xl bg-white shadow hover:shadow-lg transition-all duration-200 border border-gray-200">
        {/*  file preview area */}
      <div className="h-32 bg-gradient-to-br from-purple-50 to-indigo-50 flex items-center justify-center p-4">
        {getFileIcon()}
      </div>
      {/* pblic/private badge */ }

        <div className="absolute top-2 right-2">
           <div className={`rounded-full p-1.5 ${file.isPublic ? "bg-green-100": "bg-gray-100"}` } title={file.isPublic ? "public" : "private"} >
              
               {file.isPublic ? (<Globe size={14}  className='text-green-600'/>):(<Lock size={14} className='text-gray-600'/>)}
           </div>
        </div>
 
         {/* file info */}
          <div className="p-4">
             <div className="flex-justify-between items-start">
               <div className="overflow-hidden">
                  <h3 className="font-medium text-gray-500 truncate" title={file.name}>{file.name}</h3>
                  <p className="text-xs text-gray-500 mt-1">
                     {formatFileSize(file.size)}.
                     {formatDate(file.uploadedAt)}
                  </p>
               </div>
             </div>
          </div>

          {/* action button */}
          <div className={`absolute inset-0 bg-gradient-to-t from-black/70 via-black/40 to-transparent flex items-end justify-center p-4 transition-opacity duration-300 ${showActions ? "backdrop-opacity-100" :"opacity-0"} `}>
             <div className="flex gap-3 w-full justify-center">
               {file.isPublic && (
                 <button className='p-2 bg-white/90 rounded-full hover:bg-white transition-colors text-purple-500 hover:text-shadow-purple-600' title="share Link">
                  <Copy   size={18}/>
                 </button>
               )}
               {file.isPublic && (
                 <a href={'/file/${file.id}'} title="view file" target="_blank" rel="noreferrer" className='p-2 bg-white/90 rounded-full hover:bg-white transition-colors text-gray-700 hover:text-gray-900'>
                  <Eye size={18} />
                 </a>
               )}
               <button title="download" className="p-2 bg-white/90 rounded-full hover:bg-white transition-colors text-green-600 hover:text-gray-700">
                <Download  size={18}/>
               </button>
                 <button title={file.isPublic ? "make private":"make public"} className="p-2 bg-white/90 rounded-full hover:bg-white transition-colors text-amber-600 hover:text-amber-700 p-2">
                 {file.isPublic ? <Lock size={18 }/> : <Globe size={18} /> }
               </button>
               <button className='p-2 bg-white/90 rounded-full hover:bg-white transition-colors text-red-600 hover:text-red-700'><Trash size={19} /></button>
             </div>
          </div>
        
    </div>
  )

}
export default FileCard;