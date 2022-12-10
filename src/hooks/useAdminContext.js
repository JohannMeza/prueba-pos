import { useContext, memo } from 'react';
import { AdminContext } from '../framework/context/AdminContext';

export default function useAdminContext () {
  return useContext(AdminContext)
}