import React, { useEffect, useState } from 'react'
import Dashboard from './Dashboard'
import DashboradLayout from '../layout/DashboradLayout'
import axios from 'axios'
import { Copy, Download, Eye, File, Globe, Grid, List, Lock, Trash2 } from 'lucide-react';
import { useAuth } from '@clerk/clerk-react';
import toast from 'react-hot-toast';
import { useNavigate } from 'react-router-dom';
import { Link } from 'react-router-dom';
import FileCard from '../components/FileCard';
import { apiEndPoints } from '../Util';
import ConfirmationDialog from '../components/ConfirmationDialog';
function MyFiles() {
  const navigate=useNavigate();
  const[files,setfiles]=useState([]);
  const[viewmode,setviewmode]=useState("list");
  const[deleteConfirmation,setDeleteConfirmation]=useState({isOpen:false,
    fileId:null
  })
  const{getToken}=useAuth();
  const fetchFiles=async()=>{
       try{
              const token=await getToken();
              console.log(apiEndPoints.FETCH_FILES)
             const response= await axios.get(apiEndPoints.FETCH_FILES,{headers:{Authorization:`Bearer ${token}`}})
             if(response.status === 200){
              
                setfiles(response.data);
             }
              

       }catch(err){
          console.log("Error fetching files",err);
          toast.error("Error fetching files");

       }
  }

    //Togger with pblic/private status of a file
     const togglepublic= async (fileToUpdate)=>{
    try{
      const token=await getToken();
      
      await axios.patch(apiEndPoints.TOGGLE_FILE(fileToUpdate.id),{},{headers:{Authorization:`Bearer ${token}`}})
      setfiles(files.map((file)=>file.id === fileToUpdate.id ? {...file,isPublic:!file.isPublic}:file))


    }catch(error)
    {
       console.error("Error toggling file status",error.message)
       toast.error("error tggling hte file:")
    }
     }

     //handle file download
   
      const handledownload= async(file)=>{
        try{
          const token=await getToken();
        const response= await axios.get(apiEndPoints.DOWNLOAD_FILE(file.id),{headers:{Authorization:`Bearer ${token}`},responseType:"blob"});

        const url=window.URL.createObjectURL(new Blob([response.data]));
        const link=document.createElement("a");
        link.href=url;
        link.setAttribute("download",file.name);
        document.body.appendChild(link);
        link.click();
        link.remove();
        window.URL.revokeObjectURL(url);

        }catch(e){
          console.log("download fail");
          toast.error("Eoor downloading file",e.message);


        }
      }

//close the delete confirmation model
      const closeDeleteConfirmation=()=>{
         setDeleteConfirmation({
           isOpen:false,
           fileId:null
         })
      }

      //Delete an file after confirmation

      //opens the delete Confirmation model

      const openDeleteConfirmation=(fileId)=>{
            setDeleteConfirmation({
              isOpen:true,
              fileId
            })
      }


      
// deleete a file after confirmation

 const hanldeDelete=async(file)=>{
  try{
    const token=await getToken();
    console.log(token);
    console.log(file);
    
   
    
    const response=await axios.delete(apiEndPoints.DELETE_FILE(file),{headers:{Authorization:`Bearer ${token}`}})
    if(response.status == 204){
        setfiles((prevFiles)=>prevFiles.filter((f)=>f.id != file))
    }

  }catch(e){

  }
    }

  useEffect(()=>{
    fetchFiles();
  },[getToken])
  return (
  <DashboradLayout activemenu="myfiles" >
      <div className="p-6">
         <div className="flex justify-between items-center mb-6">
             <h2 className="text-2xl font-bold">My Files{files.length}</h2>
             <div className="flex items-center gap-3">
                 <List
                 onClick={()=>setviewmode("list")}
                  size={24}
                 className={`cursor-pointer transition-colors ${viewmode === "list" ? "text-blue-600": "text-gray-400 hover:text-gray-600"}`} />

                 <Grid
                   size={24}
                   onClick={()=>setviewmode("grid")}
                   className={`cursor-pointer transition-colors ${viewmode === "grid" ? "text-blue-600": "text-gray-400 hover:text-gray-600"}`}
                 /> 
             </div>
         </div>
         {files.length === 0 ?(
            <div className="bg-white rounded-lg shadow p-12 flex flex-col items-center justify-center">

                <File className='text-purple-300 mb-4' size={60} />
                <h3 className='text-xl font-medium text-gray-700 mb-2'>No files uploaded yet</h3>
                <p className="text-gray-500 text-center max-w-md mb-6">
                    Start uploading ifles to see them listed here you can upload document image ans other fiels.
                </p>
                <button onClick={()=>navigate("/upload")} className='px-4 py-2 bg-purple-500 text-white rounded-md hover:bg-purple-600 transition-colors'>
                  go to upload
                </button>
            </div>
         ): viewmode === "grid" ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6"
          >

             {files.map((file)=>(
                <FileCard key={file.id} file={file} />
             ))}
          </div>
         ):
          (
            <div className="overflow-x-auto bg-white rounded-lg shadow">
              <table className="min-w-full">
                  <thead className="bg-gray-50 border-gray-200">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Name</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">size</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">upladed data</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">sharing</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">actions</th>
                    </tr>
                  </thead>
                  <tbody className='divide-y divide-gray-200'>
                      {files.map((file)=>(
                        <tr key={file.id} className='hover:bg-gray-50 transition-colors'>
                           <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-800">
                             <File size={20} className='text-blue-600' />
                             {file.name}
                           </td>
                           <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                              {(file.size / (1024)).toFixed(1)} KB
                           </td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                              {new Date(file.uploadedAt).toLocaleDateString()}
                           </td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                              <div className='flex items-center gap-4'>
                                <button
                                  onClick={()=>togglepublic(file)}
                                className="flex items-center gap-2 cursor-pointer group">{file.isPublic ? ( <><Globe  size={16} className='text-green-500'/> <span className='group-hover:underline'></span>public</> ):(<div><Lock className='text-gray-500' size={16}  />
                                  <span className="group-hover:underline">
                                    private
                                  </span>
                                </div>)}</button>
                                {file.isPublic && (
                                  <button className="flex items-center gap-2 cursor-pointer group text-blue-600">
                                     <Copy size={16} />
                                     <span className="group-hover:underline">share  Link</span>
                                  </button>
                                )}
                              </div>
                           </td>
                           <td className='px-6 py-4 whitespace-nowrap text-sm font-medium'>
                               <div className="grid grid-cols-3 gap-4">
                                 <div className="flex-justify-center">
                                  <button onClick={()=>handledownload(file)} className="text-gray-500 hover:text-green-600" title="Download" >
                                    <Download size={18} />
                                  </button>
                                 </div>
                                 <div className="flex justify-center">
                                  <button onClick={()=>hanldeDelete(file.id)} title="Delete" className='text-gray-500 hover:text-red-600'>
                                    <Trash2 size={18} />
                                     
                                  </button>
                                 </div>
                                 <div className="flex justify-center">
                                    {file.isPublic ? (
                                       <a href={`/file/${file.id}`}  title="view File" target="_blank"  rel="noreferrer" className="text-gray-500 hover-text-blue-600" >
                                          <Eye size={18} />
                                       </a>

                                    ):(
                                      <span className='w-[18px]'></span>
                                    )}
                                 </div>
                               </div>
                              
                           </td>
                        </tr>
                      ))}
                  </tbody>
              </table>
            </div>

          )
         }

         {/* Delete confirmation dialog */}
         <ConfirmationDialog isOpen={deleteConfirmation.isOpen} onClose={closeDeleteConfirmation} title='Delete  File' message='Are you sure want to delete this file this action is not be undone'  confirmText="cancel" 
          
         confirmButtonClass="bg-red-600 hover:bg-red-700"/>
      </div>
  </DashboradLayout>
  )
}

export default MyFiles