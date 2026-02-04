import React from 'react'
import { FolderIcon, DocumentIcon } from '@heroicons/react/24/outline';
import { TypePredicateKind } from 'typescript';

interface FileIemProps{
    id:string;
    name:string;
    type:'file' | 'folder';
    timestamp:string;
    onDownload?: (id:string)=>void; //only for files
}

const FileItem: React.FC<FileIemProps> = ({id,name,type,timestamp,onDownload}) => {
  return (
    <div className='bg-white p-4 rounded shadow flex items-center'>
      {type==='folder'? <FolderIcon className='w-8 h-8 mr-2 text-blue-500' /> : <DocumentIcon className='w-8 h-8 mr-2 text-gray-500'/>}
      <div>
        <p className='font-semibold'>{name}</p>
        <p className='text-sm text-grap-500'>{new Date(timestamp).toLocaleString()}</p>
        {type === 'file' && onDownload && (
            <button onClick={()=> onDownload(id)} className='text-blue-500 mt-1 hover:underline'>
                Download
            </button>
        )}
      </div>
    </div>
  )
}

export default FileItem
