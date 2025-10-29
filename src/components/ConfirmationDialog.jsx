import React from 'react'
import Model from './Model'

function ConfirmationDialog({isOpen,onClose,title="Confirm Action",message="are you sure you want to proceed"},confirmText="Confirm",cancelText="Cancel",
  onConfirm,
  confirmationButtonClass="bg-red-600 hover:bg-red-700"
) {
  return (
    <>
       <Model isOpen={isOpen} onClose={onClose} title={title} confirmText={confirmText} cancelText={cancelText} onConfirm={onConfirm} confirmationButtonClass={confirmationButtonClass}
       size="sm" />

       <p className='text-gray-600'>{message}</p>
    </>
  )
}

export default ConfirmationDialog