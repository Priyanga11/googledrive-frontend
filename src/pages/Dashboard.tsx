import axios from 'axios';
import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import { FolderIcon, DocumentIcon, PlusIcon } from '@heroicons/react/24/outline';
import { useDropzone } from 'react-dropzone/.';
import FileItem from '../components/FileItem';

interface FileItem {
    _id: string;
    name: string;
    type: 'file' | 'folder';
    path: string;
    timestamp: string;
}
const Dashboard : React.FC = () => {
    const [files,setFiles] = useState<FileItem[]>([]);
    const [newFolderName,setNewFolderName] = useState('');
    const navigate = useNavigate();
    const token = localStorage.getItem('token');

    useEffect(()=>{
        if(!token) navigate('/login');
        fetchFiles();
    }, [token, navigate]);

    const fetchFiles = async()=>{
        try{
            const res = await axios.get('http://localhost:3000/api/files', {
                headers: { Authorization: `Bearer ${token}`}});
            setFiles(res.data);
        }catch(err:any) {
            toast.error('Failed to load files');
        }
    }

    const createFolder = async()=>{
        if(!newFolderName) return toast.error('Enter folder name');
        try{
            await axios.post('http://localhost:3000/api/files/folder', {name: newFolderName},{headers:{Authorization: `Bearer ${token}`}});
            toast.success('Folder created');
            setNewFolderName('');
            fetchFiles();
        }catch(err:any){
            toast.error('Failed to create folder');
        }
    };

    const onDrop = async(acceptedFiles: File[])=>{
        const formData = new FormData();
        acceptedFiles.forEach(file => formData.append('files', file));
        try{
            await axios.post('http://localhost:3000/api/files/upload', formData, {headers: {Authorization: `Bearer ${token}`, 'Content-Type': 'multipart/form-data'}});
            toast.success('Files uploaded');
            fetchFiles();
        } catch(err:any){
            toast.error('Upload failed');
        }
    };

    const downloadFile = async(id:string)=>{
        try{
            const res = await axios.get(`http://localhost:3000/api/files/download/${id}`, {headers: {Authorization: `Bearer ${token}`}});
            window.open(res.data.url, '_blank');
        } catch(err:any){
            toast.error('Download failed');
        }
    };

    const {getRootProps, getInputProps, isDragActive} = useDropzone({onDrop});

  return (
    <div className='p-6 bg-gray-100 min-h-screen'>
        <h1 className='text-3xl mb-6'>Dashboard</h1>
        <div className='mb-4 flex items-center'>
            <input className='p-2 border rounded mr-2' type='text' placeholder='New folder Name' value={newFolderName} onChange={e=>setNewFolderName(e.target.value)}/>
            <button onClick={createFolder} className='bg-blue-500 text-white p-2 rounded flex items-center'>
                <PlusIcon className='w-5 h-5 mr-1'/> Create Folder
            </button>
        </div>
        <div {...getRootProps()} className={`border-2 border-dashed p-8 text-center ${isDragActive ? 'border-blue-500' : 'border-gray-300'}`}>
            <input {...getInputProps()} />
            {isDragActive ? <p>Drop files here...</p> : <p>Drag&Drop files/folders here, or click to select</p>}
        </div>
        <div className='mt-6 grid grid-cols-1 md:grid-cols-3 gap-4'>
            {files.map(file =>(
                <FileItem 
                    key={file._id}
                    id={file._id}
                    name={file.name}
                    type={file.type}
                    timestamp={file.timestamp}
                    onDownload={file.type==='file' ? downloadFile:undefined}  //Only pass onDownload for files
                />
            ))}
        </div>
        <button onClick={()=>{localStorage.removeItem('token'); navigate('/login');}} className='mt-6 bg-red-500 text-white p-2 rounded'>
            Logout
        </button>
    </div>
  )
}

export default Dashboard
